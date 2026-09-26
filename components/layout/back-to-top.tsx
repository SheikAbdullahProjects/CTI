"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";

/** Floating action button that appears after the first viewport and rides Lenis back to the top. */
export function BackToTop() {
  const scroll = useScrollApi();
  const [visible, setVisible] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 26, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (latest) => setVisible(latest > 700));

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          whileHover={{ y: -4 }}
          onClick={() => scroll.backToTop()}
          // z-30 keeps it above page content but *behind* the mobile sheet (z-40/50)
          // and the case-study modal (z-70), so it never floats over an open overlay.
          className="glass-strong hover:border-border-strong fixed right-5 bottom-5 z-30 grid size-12 cursor-pointer place-items-center rounded-full shadow-xl sm:right-8 sm:bottom-8"
        >
          <svg viewBox="0 0 44 44" className="absolute inset-0 size-full -rotate-90" aria-hidden>
            <circle cx="22" cy="22" r="20" fill="none" stroke="var(--border)" strokeWidth="2" />
            <motion.circle
              cx="22"
              cy="22"
              r="20"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2"
              strokeLinecap="round"
              pathLength={1}
              style={{ pathLength: progress }}
            />
          </svg>
          <ArrowUp className="text-fg relative size-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
