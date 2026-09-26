"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";

type Variant = "primary" | "outline" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "gradient-brand text-white shadow-[0_10px_40px_-12px_var(--brand)] hover:shadow-[0_18px_60px_-14px_var(--brand)]",
  outline: "glass text-fg hover:border-border-strong",
  ghost: "text-fg hover:text-brand",
};

type Ripple = { id: number; x: number; y: number; size: number };

/**
 * Button/anchor with two premium micro-interactions:
 *  - magnetic pointer tracking (the surface leans toward the cursor)
 *  - material-style ripple emitted from the click point
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "primary",
  strength = 0.32,
  icon,
  ariaLabel,
  target,
  download,
  type = "button",
  disabled,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: Variant;
  /** 0 disables magnetism, 0.5 is a strong pull. */
  strength?: number;
  icon?: ReactNode;
  ariaLabel?: string;
  target?: string;
  download?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const reduced = useReducedMotion();
  const scroll = useScrollApi();

  /** In-page anchors keep native hash semantics but scroll through Lenis. */
  const handleAnchor = useCallback(
    (href?: string) => {
      if (!href?.startsWith("#")) return false;
      if (!document.querySelector(href)) return false;
      scroll.scrollToHash(href);
      return true;
    },
    [scroll],
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const handleMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (reduced || strength === 0 || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
      y.set((event.clientY - (rect.top + rect.height / 2)) * strength * 1.2);
    },
    [reduced, strength, x, y],
  );

  const reset = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const emitRipple = useCallback((event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2.1;
    const id = Date.now() + Math.random();
    setRipples((prev) => [
      ...prev.slice(-3),
      { id, x: event.clientX - rect.left - size / 2, y: event.clientY - rect.top - size / 2, size },
    ]);
  }, []);

  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      href={href}
      type={href ? undefined : type}
      disabled={disabled}
      target={target}
      rel={target === "_blank" ? "noreferrer noopener" : undefined}
      download={download}
      aria-label={ariaLabel}
      onClick={(event: MouseEvent<HTMLElement>) => {
        emitRipple(event);
        if (handleAnchor(href)) event.preventDefault();
        onClick?.();
      }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: reduced ? 1 : 1.035 }}
      whileTap={{ scale: 0.97 }}
      className={cn(
        "group relative inline-flex cursor-pointer select-none items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60 sm:text-[0.95rem]",
        variantClasses[variant],
        className,
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>

      {/* sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] group-hover:translate-x-full" />

      {/* click ripples */}
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          initial={{ opacity: 0.45, scale: 0 }}
          animate={{ opacity: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          onAnimationComplete={() => setRipples((prev) => prev.filter((r) => r.id !== ripple.id))}
          style={{ left: ripple.x, top: ripple.y, width: ripple.size, height: ripple.size }}
          className="pointer-events-none absolute rounded-full bg-white/40"
        />
      ))}
    </Tag>
  );
}

/** Convenience alias — same component, used where the ripple is the hero interaction. */
export const RippleButton = MagneticButton;
