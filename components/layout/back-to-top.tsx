"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";

/** Floating button that appears after the first viewport and scrolls back to the top. */
export function BackToTop() {
  const scroll = useScrollApi();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setVisible(y > 700);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => scroll.backToTop()}
      // z-30 keeps it above page content but behind the mobile sheet (z-40/50)
      // and the case-study modal (z-70).
      className="glass-strong hover:border-border-strong animate-pop fixed right-5 bottom-5 z-30 grid size-12 cursor-pointer place-items-center rounded-full shadow-xl sm:right-8 sm:bottom-8"
    >
      <svg viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="22" cy="22" r="20" fill="none" stroke="var(--border)" strokeWidth="2" />
        <circle
          cx="22"
          cy="22"
          r="20"
          fill="none"
          stroke="var(--brand)"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - progress}
        />
      </svg>
      <ArrowUp className="text-fg relative size-4" />
    </button>
  );
}
