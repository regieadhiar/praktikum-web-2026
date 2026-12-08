"use client";

import { Sparkle } from "lucide-react";
import { CHECKPOINTS } from "@/lib/portfolio-data";

interface CheckpointRailProps {
  activeIndex: number;
  scrollProgress: number;
  onSelectSection: (sectionId: string, index: number) => void;
}

export function CheckpointRail({
  activeIndex,
  scrollProgress,
  onSelectSection,
}: CheckpointRailProps) {
  const clampedProgress = Math.min(100, Math.max(0, scrollProgress));

  return (
    <nav
      aria-label="Section progress checkpoints"
      className="fixed left-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col"
    >
      <div className="relative flex flex-col gap-3 pl-8">
        {/* Vertical spine track & active fill anchored to first and last star centers */}
        <div
          aria-hidden="true"
          className="absolute left-3 -translate-x-1/2 top-3 bottom-3 w-px bg-border"
        >
          <div
            className="w-full bg-foreground transition-[height] duration-150 ease-out"
            style={{ height: `${clampedProgress}%` }}
          />
        </div>

        {CHECKPOINTS.map((item, idx) => {
          const passed = idx <= activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectSection(item.id, idx);
              }}
              aria-current={isCurrent ? "location" : undefined}
              data-cursor={item.cursor}
              className={`group relative flex items-center gap-2 rounded-full px-2.5 py-1 transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isCurrent ? "bg-muted" : ""
              } ${
                passed
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span
                className={`absolute -left-5 -translate-x-1/2 top-1/2 -translate-y-1/2 size-4 bg-background flex items-center justify-center transition-transform duration-150 group-hover:scale-125 ${
                  passed ? "text-foreground" : "text-border"
                }`}
              >
                <Sparkle
                  className={`size-3.5 ${passed ? "fill-current" : "fill-none"}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <span className="font-mono text-xs tabular-nums">{item.num}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
