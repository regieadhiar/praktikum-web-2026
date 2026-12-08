"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AVATAR_URL, CHECKPOINTS, EDUCATION, SKILLS } from "@/lib/portfolio-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Preloader } from "@/components/portfolio/preloader";
import { CheckpointRail } from "@/components/portfolio/checkpoint-rail";
import { FloatingDock } from "@/components/portfolio/floating-dock";
import { WorkAccordion } from "@/components/portfolio/work-accordion";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { SmoothCursor } from "@/components/portfolio/smooth-cursor";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_EVENT = "portfolio-theme-change";
const SECTION_TOP_OFFSET = 64;

function subscribeTheme(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === THEME_STORAGE_KEY) {
      const root = document.documentElement;
      if (e.newValue === "dark") {
        root.classList.add("dark");
        root.classList.remove("light");
      } else if (e.newValue === "light") {
        root.classList.add("light");
        root.classList.remove("dark");
      }
      callback();
    }
  };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getThemeSnapshot(): "light" | "dark" {
  return document.documentElement.classList.contains("dark")
    ? "dark"
    : "light";
}

function getServerThemeSnapshot(): "light" | "dark" {
  return "light";
}

/**
 * Absolute document Y of an element's layout box. Uses the offsetParent chain
 * because offsetTop ignores paint-time transforms: sections hidden by the
 * scroll-reveal are translated 18px, which would otherwise skew the rail's
 * jump targets (and the active-checkpoint comparison) by that amount.
 */
function getLayoutTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function computeSectionScrollTargets(): {
  targets: number[];
  maxScroll: number;
} {
  const maxScroll = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const count = CHECKPOINTS.length;

  const rawTargets = CHECKPOINTS.map((cp, idx) => {
    if (idx === 0) return 0;
    const el = document.getElementById(cp.id);
    if (!el) return maxScroll;
    const docTop = getLayoutTop(el);
    return Math.min(maxScroll, Math.max(0, docTop - SECTION_TOP_OFFSET));
  });

  // Ensure the final checkpoint always aligns with maxScroll and targets remain strictly monotonic
  if (maxScroll > 0 && count > 1) {
    rawTargets[count - 1] = maxScroll;
    for (let i = count - 2; i >= 1; i--) {
      if (rawTargets[i] >= rawTargets[i + 1] - 4) {
        rawTargets[i] = Math.max(
          0,
          rawTargets[i + 1] - Math.max(4, maxScroll * 0.04)
        );
      }
    }
  }

  return { targets: rawTargets, maxScroll };
}

export function PortfolioShell() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const mainRef = useRef<HTMLElement | null>(null);
  const [isPreloading, setIsPreloading] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeCheckpointIdx, setActiveCheckpointIdx] = useState(0);

  useScrollReveal(mainRef);

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloading(false);
  }, []);

  const toggleTheme = useCallback(() => {
    const current = getThemeSnapshot();
    const next = current === "light" ? "dark" : "light";
    const root = document.documentElement;

    if (next === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }

    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const handleSelectSection = useCallback((sectionId: string, index: number) => {
    const { targets } = computeSectionScrollTargets();
    const targetY = targets[index] ?? 0;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    window.history.replaceState(null, "", `#${sectionId}`);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const { targets, maxScroll } = computeSectionScrollTargets();
      const y = window.scrollY;
      const count = targets.length;

      if (maxScroll <= 0 || count <= 1) {
        setScrollPct(0);
        setActiveCheckpointIdx(0);
        return;
      }

      if (y <= 4) {
        setScrollPct(0);
        setActiveCheckpointIdx(0);
        return;
      }

      if (y >= maxScroll - 4) {
        setScrollPct(100);
        setActiveCheckpointIdx(count - 1);
        return;
      }

      // Find the current segment [segIdx, segIdx + 1] containing y
      let segIdx = 0;
      for (let i = 0; i < count - 1; i++) {
        if (y >= targets[i]) {
          segIdx = i;
        }
      }

      const startY = targets[segIdx];
      const endY = targets[segIdx + 1];
      const span = Math.max(1, endY - startY);
      const localProgress = Math.min(1, Math.max(0, (y - startY) / span));

      // Map segment progress directly onto the evenly-spaced checkpoint rail stars
      const railPct = ((segIdx + localProgress) / (count - 1)) * 100;
      setScrollPct(railPct);

      // Active checkpoint snaps to the section once within 32px of its target scroll position
      let activeIdx = 0;
      for (let i = 0; i < count; i++) {
        if (y >= targets[i] - 32) {
          activeIdx = i;
        }
      }
      setActiveCheckpointIdx(activeIdx);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (mainRef.current && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updateScroll();
      });
      resizeObserver.observe(mainRef.current);
    }

    updateScroll();

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Preloader visible={isPreloading} onComplete={handlePreloaderComplete} />

      <SmoothCursor />

      <CheckpointRail
        activeIndex={activeCheckpointIdx}
        scrollProgress={scrollPct}
        onSelectSection={handleSelectSection}
      />

      <main
        ref={mainRef}
        className="max-w-2xl mx-auto px-6 pt-16 pb-28 flex flex-col gap-12"
      >
        {/* Hero Section */}
        <section
          id="hero"
          className="scroll-mt-16 flex items-start justify-between gap-6"
        >
          <div className="flex flex-col gap-2 flex-1">
            <h1 className="text-[32px] sm:text-5xl font-bold leading-[36px] sm:leading-[48px] tracking-[-0.75px] sm:tracking-[-1.5px] text-foreground text-balance">
              Hi, I&apos;m Regie
            </h1>
            <p className="text-base leading-6 text-muted-foreground max-w-prose text-pretty">
              Informatics engineering student and web developer at EgyAdya
              Studio. I build web apps with PHP, MySQL and Tailwind, then spend
              the rest of my time on data and creative coding.
            </p>
          </div>

          <Avatar
            className="size-24 sm:size-28 bg-muted"
            data-cursor="Profile"
          >
            <AvatarImage src={AVATAR_URL} alt="Regie Adhia R" />
            <AvatarFallback className="text-lg font-medium">RA</AvatarFallback>
          </Avatar>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-16 flex flex-col gap-2">
          <h2 className="text-xl font-bold tracking-[-0.25px] text-foreground">
            About
          </h2>
          <p className="text-sm leading-[22px] text-muted-foreground text-pretty">
            I&apos;m studying{" "}
            <a
              href="#education"
              data-cursor="Jump"
              className="underline underline-offset-4 text-foreground hover:opacity-80"
            >
              informatics engineering at ITG
            </a>
            , and I run{" "}
            <a
              href="#work"
              data-cursor="Jump"
              className="underline underline-offset-4 text-foreground hover:opacity-80"
            >
              EgyAdya Studio
            </a>
            , where I take web apps from database schema to deployment. So far
            that means{" "}
            <a
              href="#projects"
              data-cursor="Jump"
              className="underline underline-offset-4 text-foreground hover:opacity-80"
            >
              a restaurant ordering system running in production
            </a>{" "}
            and{" "}
            <a
              href="#projects"
              data-cursor="Jump"
              className="underline underline-offset-4 text-foreground hover:opacity-80"
            >
              a surplus-food rescue platform with live maps and QR pickup
              tickets
            </a>
            . Between coursework I explore data and machine learning — from
            predicting e-commerce purchase intent to classifying patient care —
            and creative coding in C++ and OpenGL.
          </p>
        </section>

        {/* Work Experience Section */}
        <WorkAccordion />

        {/* Education Section */}
        <section id="education" className="scroll-mt-16 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-[-0.25px] text-foreground">
            Education
          </h2>
          <div className="flex flex-col gap-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar className="size-11 bg-background">
                    <AvatarFallback className="bg-transparent text-xs font-medium text-foreground">
                      {edu.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col min-w-0">
                    <span className="text-base font-semibold tracking-[-0.15px] text-foreground truncate">
                      {edu.institution}
                    </span>
                    <span className="text-xs text-muted-foreground truncate">
                      {edu.degree}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums shrink-0">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="scroll-mt-16 flex flex-col gap-3">
          <h2 className="text-xl font-bold tracking-[-0.25px] text-foreground">
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {SKILLS.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="h-6 rounded border-border bg-muted px-2.5 text-xs font-medium text-foreground"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <ProjectsSection />

        {/* Contact Section */}
        <ContactSection />
      </main>

      <FloatingDock
        visible={!isPreloading}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </div>
  );
}
