"use client";

import { useCallback, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";

type Variant = "primary" | "outline" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "gradient-brand text-white shadow-[0_10px_40px_-12px_var(--brand)] hover:shadow-[0_18px_60px_-14px_var(--brand)]",
  outline: "glass text-fg hover:border-border-strong",
  ghost: "text-fg hover:text-brand",
};

/**
 * Button / link with a light CSS hover lift and sheen sweep.
 * In-page anchors scroll through the shared scroll helper.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "primary",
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
  /** Kept for call-site compatibility; motion is CSS-only now. */
  strength?: number;
  icon?: ReactNode;
  ariaLabel?: string;
  target?: string;
  download?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const scroll = useScrollApi();

  const handleAnchor = useCallback(
    (link?: string) => {
      if (!link?.startsWith("#")) return false;
      if (!document.querySelector(link)) return false;
      scroll.scrollToHash(link);
      return true;
    },
    [scroll],
  );

  const classes = cn(
    "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 select-none active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:text-[0.95rem]",
    variantClasses[variant],
    className,
  );

  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={target === "_blank" ? "noreferrer noopener" : undefined}
        download={download}
        aria-label={ariaLabel}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          if (handleAnchor(href)) event.preventDefault();
          onClick?.();
        }}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      className={classes}
    >
      {inner}
    </button>
  );
}

/** Convenience alias kept for older imports. */
export const RippleButton = MagneticButton;
