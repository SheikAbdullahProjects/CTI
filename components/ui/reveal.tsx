import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Section building blocks.
 *
 * Content renders visible on the server — no scroll observers, no animation
 * library — so every section is readable at the first paint.
 */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  as?: ElementType;
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

export function StaggerGroup({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

/** Consistent eyebrow + headline + supporting copy used by every section. */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.18em] text-muted uppercase">
        <span className="bg-gradient-brand size-1.5 rounded-full" />
        {eyebrow}
      </span>
      <h2 className="max-w-3xl text-3xl font-semibold sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </h2>
      {description && <p className="text-muted max-w-2xl text-base leading-relaxed sm:text-lg">{description}</p>}
    </div>
  );
}
