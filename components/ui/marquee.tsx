"use client";

import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Infinite auto-scrolling strip.
 *
 * The track holds two identical halves; the keyframe translates by
 * `-50% - gap/2` so the second half lands exactly where the first began,
 * producing a seamless loop with no JS per frame.
 */
export function Marquee({
  children,
  className,
  itemClassName,
  duration = 42,
  gap = "3rem",
  reverse = false,
  pauseOnHover = true,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  itemClassName?: string;
  duration?: number;
  gap?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  ariaLabel?: string;
}) {
  return (
    <div
      className={cn("mask-fade-x relative flex w-full overflow-hidden", className)}
      role="marquee"
      aria-label={ariaLabel}
      style={{ "--marquee-gap": gap } as React.CSSProperties}
    >
      <div
        className={cn(
          "animate-marquee flex w-max shrink-0 items-center",
          pauseOnHover && "hover:[animation-play-state:paused]",
        )}
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
            gap,
          } as React.CSSProperties
        }
      >
        <div className={cn("flex shrink-0 items-center", itemClassName)} style={{ gap }}>
          {children}
        </div>
        <div aria-hidden className={cn("flex shrink-0 items-center", itemClassName)} style={{ gap }}>
          {children}
        </div>
      </div>
    </div>
  );
}
