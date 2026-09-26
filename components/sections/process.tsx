"use client";

import { motion, useScroll } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading, Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Process / how we work.
 *
 * Desktop → GSAP ScrollTrigger pins the viewport and scrubs the step track
 * horizontally (the "storytelling" beat of the page).  Mobile and reduced
 * motion → a vertical timeline whose connector line is drawn by scroll
 * progress, which is far friendlier on a phone than a pinned track.
 */
export function Process() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 96);

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${distance() + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              processSteps.length - 1,
              Math.round(self.progress * (processSteps.length - 1)),
            );
            setActive((prev) => (prev === next ? prev : next));
            if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
            if (counterRef.current) counterRef.current.textContent = `${next + 1}`.padStart(2, "0");
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="process" className="relative scroll-mt-24">
      {/* Mobile: full heading above the vertical timeline */}
      <div className="container-x section-pad pb-10 lg:hidden">
        <SectionHeading
          eyebrow="How we work"
          title="A delivery rhythm built to"
          highlight="remove surprises"
          description="Five phases, each with named deliverables and a demo you can click. Scroll through the timeline to see how a Cloudive engagement actually runs."
        />
      </div>

      {/* ── Desktop: pinned horizontal track (heading lives inside the pin so
             the whole screen stays coherent while it is held) ───────────── */}
      <div
        ref={pinRef}
        className="relative hidden h-svh flex-col justify-center gap-8 overflow-hidden pt-16 lg:flex xl:gap-10"
      >
        <div className="container-x flex flex-col gap-3">
          <SectionHeading
            align="left"
            eyebrow="How we work"
            title="A delivery rhythm built to"
            highlight="remove surprises"
          />
        </div>

        <div className="container-x flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-muted text-xs font-medium tracking-[0.28em] uppercase">Phase</span>
            <span className="text-fg flex items-baseline gap-1 text-2xl font-semibold tabular-nums">
              <span ref={counterRef}>01</span>
              <span className="text-muted text-sm">/ {String(processSteps.length).padStart(2, "0")}</span>
            </span>
          </div>
          <div className="relative h-px flex-1 overflow-hidden bg-[var(--border)]">
            <span ref={progressRef} className="gradient-brand absolute inset-0 origin-left scale-x-0" />
          </div>
          <span className="text-muted hidden text-xs xl:block">Keep scrolling →</span>
        </div>

        <div className="flex items-center">
          <div
            ref={trackRef}
            className="flex w-max shrink-0 gap-6 pr-[12vw] pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
          >
            {processSteps.map((step, index) => {
              const isActive = index === active;
              return (
                <motion.article
                  key={step.step}
                  animate={{
                    opacity: isActive ? 1 : 0.4,
                    scale: isActive ? 1 : 0.95,
                    filter: isActive ? "blur(0px)" : "blur(2px)",
                  }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "glass card-hover relative w-[24rem] shrink-0 rounded-4xl p-8",
                    isActive && "border-border-strong shadow-[0_30px_80px_-40px_var(--brand)]",
                  )}
                >
                  <span className="text-gradient absolute top-5 right-7 text-6xl leading-none font-semibold opacity-25">
                    {step.step}
                  </span>
                  <span className="text-brand-3/90 text-[0.7rem] font-semibold tracking-[0.24em] uppercase">
                    {step.duration}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
                  <p className="text-muted mt-3 text-sm leading-relaxed">{step.description}</p>
                  <ul className="mt-6 flex flex-col gap-2">
                    {step.deliverables.map((deliverable) => (
                      <li key={deliverable} className="text-muted flex items-center gap-2.5 text-sm">
                        <span className="bg-brand/15 text-brand grid size-5 place-items-center rounded-full">
                          <Check className="size-3" strokeWidth={2.6} />
                        </span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Mobile / reduced-motion: vertical timeline ───────────────────── */}
      <MobileTimeline />
    </section>
  );
}

function MobileTimeline() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 75%", "end 60%"],
  });

  return (
    <div className="container-x pb-4 lg:hidden">
      <ol ref={listRef} className="relative flex flex-col gap-8 pt-2">
        <span aria-hidden className="absolute top-2 bottom-2 left-[0.55rem] w-px bg-[var(--border)]" />
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="gradient-brand absolute top-2 bottom-2 left-[0.55rem] w-px origin-top"
        />
        {processSteps.map((step) => (
          <li key={step.step} className="relative pl-9">
            <span className="border-brand/40 bg-bg absolute top-3 left-0 grid size-[1.15rem] place-items-center rounded-full border">
              <span className="gradient-brand size-1.5 rounded-full" />
            </span>
            <Reveal y={22}>
              <article className="glass rounded-3xl p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-gradient text-2xl font-semibold">{step.step}</span>
                  <span className="text-muted border-border/80 rounded-full border px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.14em] uppercase">
                    {step.duration}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="text-muted mt-2 text-sm leading-relaxed">{step.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {step.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="text-muted border-border/80 rounded-full border px-2.5 py-1 text-xs"
                    >
                      {deliverable}
                    </li>
                  ))}
                </ul>
                <span className="text-brand/70 mt-4 hidden items-center gap-1.5 text-xs font-medium sm:flex">
                  Deliverable signed off <ArrowRight className="size-3.5" />
                </span>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
