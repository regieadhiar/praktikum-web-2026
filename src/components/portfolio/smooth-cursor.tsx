"use client";

import { useEffect, useRef } from "react";

const FOLLOW_EASE = 0.2;

/**
 * Smooth cursor follower from the original design: a lagging ring that reads
 * `data-cursor` from whatever element sits under the pointer, plus a label pill
 * to its right. While it is active the native OS cursor is hidden.
 */
export function SmoothCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = rootRef.current;
    const label = labelRef.current;
    if (!cursor || !label) return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let shown = false;
    let frameId = 0;

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;

      if (!shown) {
        shown = true;
        cursor.style.opacity = "1";
        // Only hide the native cursor once the follower is actually tracking.
        root.classList.add("custom-cursor");
      }

      const target = event.target as Element | null;
      const labelHost =
        target && typeof target.closest === "function"
          ? target.closest("[data-cursor]")
          : null;
      const text = labelHost?.getAttribute("data-cursor");

      if (text) {
        label.textContent = text;
        label.style.display = "inline-block";
      } else {
        label.style.display = "none";
      }
    };

    const handleLeave = () => {
      shown = false;
      cursor.style.opacity = "0";
      label.style.display = "none";
      root.classList.remove("custom-cursor");
    };

    const loop = () => {
      currentX += (targetX - currentX) * FOLLOW_EASE;
      currentY += (targetY - currentY) * FOLLOW_EASE;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frameId = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);
    frameId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      cancelAnimationFrame(frameId);
      root.classList.remove("custom-cursor");
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden opacity-0 transition-opacity duration-300 md:block"
    >
      <div className="flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-background/40 backdrop-blur-sm">
        <span className="size-1.5 rounded-full bg-primary" />
      </div>
      <span
        ref={labelRef}
        style={{ display: "none" }}
        className="absolute left-4 top-0 -translate-y-1/2 whitespace-nowrap rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground"
      />
    </div>
  );
}
