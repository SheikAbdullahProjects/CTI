"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * `reducedMotion="user"` makes every Framer Motion animation honour the OS
 * setting automatically — transform/layout animations are skipped while
 * opacity fades still communicate state changes.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.6 }}>
      {children}
    </MotionConfig>
  );
}
