import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Glass card with a soft CSS hover lift and border highlight.
 * No pointer tracking, so it renders on the server.
 */
export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  lift?: boolean;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        "group glass card-hover hover:border-border-strong relative overflow-hidden rounded-3xl transition-transform duration-300 hover:-translate-y-1",
        className,
      )}
    >
      <span
        aria-hidden
        className="gradient-border absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
      {children}
    </Tag>
  );
}
