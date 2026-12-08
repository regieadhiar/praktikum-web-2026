"use client";

import { useEffect, type RefObject } from "react";

/**
 * Section scroll-reveal from the original design: each direct <section> child of
 * the container starts hidden once the user scrolls, then fades in when it enters
 * the viewport (IntersectionObserver, threshold 0.08).
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let observer: IntersectionObserver | null = null;

    const startReveal = () => {
      if (observer) return;

      const sections = Array.from(
        container.querySelectorAll<HTMLElement>(":scope > section")
      );

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-reveal", "visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08 }
      );

      for (const section of sections) {
        if (section.getBoundingClientRect().top > window.innerHeight) {
          section.setAttribute("data-reveal", "hidden");
          observer.observe(section);
        }
      }
    };

    window.addEventListener("scroll", startReveal, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", startReveal);
      observer?.disconnect();
    };
  }, [containerRef]);
}
