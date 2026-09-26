"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/** Five stars that pop in one by one when the parent scrolls into view. */
export function Stars({
  rating,
  className,
  showValue = true,
  size = 16,
}: {
  rating: number;
  className?: string;
  showValue?: boolean;
  size?: number;
}) {
  const filled = Math.round(rating);

  return (
    <div className={cn("flex items-center gap-2", className)} aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, scale: 0.4, rotate: -35 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 * index, type: "spring", stiffness: 320, damping: 18 }}
            className="inline-flex"
          >
            <Star
              width={size}
              height={size}
              className={cn(
                index < filled ? "fill-amber-400 text-amber-400" : "text-muted/40 fill-transparent",
              )}
              strokeWidth={1.6}
            />
          </motion.span>
        ))}
      </div>
      {showValue && <span className="text-muted text-xs font-medium tabular-nums">{rating.toFixed(1)}</span>}
    </div>
  );
}
