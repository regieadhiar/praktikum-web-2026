"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Progress } from "@/components/ui/progress";

interface PreloaderProps {
  visible: boolean;
  onComplete: () => void;
}

export function Preloader({ visible, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId: number | null = null;
    let finishTimer: ReturnType<typeof setTimeout> | null = null;
    const durationMs = prefersReduced ? 150 : 1600;

    let start: number | null = null;

    const frame = (now: number) => {
      if (start === null) start = now;
      const t = Math.min(1, (now - start) / durationMs);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const val = Math.round(eased * 100);
      setProgress(val);

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        rafId = null;
        setProgress(100);
        finishTimer = setTimeout(() => {
          onComplete();
        }, prefersReduced ? 40 : 200);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (finishTimer !== null) clearTimeout(finishTimer);
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          aria-live="polite"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background text-foreground"
        >
          <div className="w-full max-w-xs px-6 flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium tracking-wider text-muted-foreground">
                REGIE ADHIA R
              </span>
              <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-foreground">
                {progress}%
              </span>
            </div>

            <Progress value={progress} />

            <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
              <span>Loading portfolio</span>
              <span className="tabular-nums">
                {String(progress).padStart(2, "0")} / 100
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
