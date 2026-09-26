"use client";

import { motion } from "framer-motion";
import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Glass card with a pointer-following spotlight and an optional hover lift.
 * Pointer position is written straight to CSS custom properties so the
 * highlight updates without triggering a React re-render.
 */
export function SpotlightCard({
  children,
  className,
  lift = true,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  lift?: boolean;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((event: MouseEvent<HTMLElement>) => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);

  const MotionTag = as === "article" ? motion.article : as === "li" ? motion.li : motion.div;

  return (
    <MotionTag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      onMouseMove={handleMove}
      whileHover={lift ? { y: -8 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={cn(
        "group glass card-hover hover:border-border-strong relative overflow-hidden rounded-3xl",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), color-mix(in oklab, var(--brand) 24%, transparent), transparent 68%)",
        }}
      />
      <span aria-hidden className="gradient-border absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      {children}
    </MotionTag>
  );
}
