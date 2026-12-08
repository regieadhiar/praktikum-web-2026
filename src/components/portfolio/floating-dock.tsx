"use client";

import { GithubLogo, Globe, House, Moon, Sun } from "@phosphor-icons/react";
import { motion } from "motion/react";
import { cn } from "cn";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface FloatingDockProps {
  visible: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

const ICON_BUTTON = "size-10 rounded-full text-foreground hover:bg-accent";
const LINK_BUTTON = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  ICON_BUTTON
);

export function FloatingDock({
  visible,
  theme,
  onToggleTheme,
}: FloatingDockProps) {
  if (!visible) return null;

  return (
    <motion.nav
      aria-label="Primary dock"
      initial={{ y: 110, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 rounded-full border border-border bg-background/85 px-2 py-1 shadow-lg backdrop-blur-md dark:bg-card/85"
    >
      <a
        href="#hero"
        aria-label="Home"
        data-cursor="Top"
        className={LINK_BUTTON}
      >
        <House className="size-5" aria-hidden="true" />
      </a>

      <Separator orientation="vertical" className="mx-1 h-5" />

      <a
        href="https://github.com/regieadhiar"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className={LINK_BUTTON}
      >
        <GithubLogo className="size-5" aria-hidden="true" />
      </a>

      <a
        href="https://egyadya.my.id"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Website"
        className={LINK_BUTTON}
      >
        <Globe className="size-5" aria-hidden="true" />
      </a>

      <Separator orientation="vertical" className="mx-1 h-5" />

      <Button
        variant="ghost"
        size="icon"
        type="button"
        onClick={onToggleTheme}
        aria-label="Toggle color theme"
        className={ICON_BUTTON}
      >
        {theme === "dark" ? (
          <Moon className="size-5" aria-hidden="true" />
        ) : (
          <Sun className="size-5" aria-hidden="true" />
        )}
      </Button>
    </motion.nav>
  );
}
