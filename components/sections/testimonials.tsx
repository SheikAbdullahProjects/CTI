"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SectionHeading } from "@/components/ui/reveal";
import { Stars } from "@/components/ui/stars";
import { testimonials } from "@/lib/content";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6500;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const go = useCallback((next: number) => {
    setDirection(next > index ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  }, [index]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => go(index + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused, go]);

  const current = testimonials[index];

  return (
    <section
      id="testimonials"
      className="section-pad relative scroll-mt-24 overflow-hidden"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
    >
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          eyebrow="Client stories"
          title="Teams that stayed,"
          highlight="and shipped again"
          description="What the businesses we build for say, in their own words — the same clients you can see in the work below."
        />

        <div
          className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          {/* sliding quote */}
          <div className="relative min-h-[22rem] sm:min-h-[19rem]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={current.name}
                custom={direction}
                initial={{ opacity: 0, x: direction * 48, filter: "blur(8px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: direction * -48, filter: "blur(8px)" }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="glass relative flex h-full flex-col gap-6 rounded-4xl p-7 sm:p-10"
              >
                <Quote className="text-brand/40 size-8" strokeWidth={1.6} />
                <p className="text-fg text-lg leading-relaxed sm:text-xl sm:leading-relaxed">“{current.quote}”</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-5">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        "grid size-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-sm font-semibold text-white",
                        current.accent,
                      )}
                    >
                      {current.initials}
                    </span>
                    <div className="leading-tight">
                      <p className="text-fg text-sm font-semibold">{current.name}</p>
                      <p className="text-muted text-xs">
                        {[current.role, current.company].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                  </div>
                  <Stars rating={current.rating} />
                </div>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {/* selectors */}
          <div className="flex flex-col gap-6 lg:w-64">
            <ul className="flex gap-3 lg:flex-col">
              {testimonials.map((testimonial, itemIndex) => {
                const isActive = itemIndex === index;
                return (
                  <li key={testimonial.name}>
                    <button
                      type="button"
                      onClick={() => go(itemIndex)}
                      aria-label={`Show testimonial from ${testimonial.name}`}
                      aria-current={isActive}
                      className={cn(
                        "relative flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left transition-colors duration-400",
                        isActive ? "glass border-border-strong" : "hover:bg-surface",
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-[0.7rem] font-semibold text-white transition-opacity duration-400",
                          testimonial.accent,
                          isActive ? "opacity-100" : "opacity-55",
                        )}
                      >
                        {testimonial.initials}
                      </span>
                      <span className="hidden min-w-0 flex-col lg:flex">
                        <span className="text-fg truncate text-xs font-semibold">{testimonial.name}</span>
                        <span className="text-muted truncate text-[0.68rem]">
                          {testimonial.company || testimonial.role}
                        </span>
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="testimonial-active"
                          className="bg-brand absolute -left-px top-1/2 hidden h-8 w-0.5 -translate-y-1/2 rounded-full lg:block"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous testimonial"
                  className="glass hover:border-border-strong grid size-10 cursor-pointer place-items-center rounded-full transition-colors"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next testimonial"
                  className="glass hover:border-border-strong grid size-10 cursor-pointer place-items-center rounded-full transition-colors"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>

              {/* autoplay progress — resets each slide, freezes (dimmed) on hover */}
              <span className="relative h-1 w-24 overflow-hidden rounded-full bg-[var(--border)]">
                <motion.span
                  key={paused ? "paused" : `playing-${index}`}
                  initial={{ width: paused ? "100%" : 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: paused ? 0 : AUTOPLAY_MS / 1000, ease: "linear" }}
                  className={cn(
                    "absolute inset-y-0 left-0",
                    paused ? "bg-[var(--border-strong)]" : "gradient-brand",
                  )}
                />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
