"use client";

import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BrainCircuit,
  Inbox,
  LineChart,
  ShieldCheck,
  Sparkles,
  Timer,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MagneticButton } from "@/components/ui/buttons";
import { Reveal, SectionHeading } from "@/components/ui/reveal";
import { automationFlow, type AutomationNode } from "@/lib/content";
import { cn } from "@/lib/utils";

const icons: Record<AutomationNode["icon"], LucideIcon> = {
  inbox: Inbox,
  sparkles: Sparkles,
  brain: BrainCircuit,
  shield: ShieldCheck,
  zap: Zap,
  chart: LineChart,
};

const comparisons = [
  { before: "Ticket triaged by hand", after: "Classified in 400ms" },
  { before: "4-day document turnaround", after: "Reconciled overnight" },
  { before: "Reporting built in spreadsheets", after: "Live dashboards, every morning" },
];

/**
 * AI Automation spotlight.
 *
 * The pipeline is a vertical rail: GSAP ScrollTrigger scrubs both the
 * "conductive" progress line and the pulse dot down the rail, lighting each
 * stage in sequence — scroll position literally drives the story. A second
 * scrubbed tween parallaxes the ambient glow behind the copy.
 *
 * A vertical rail (rather than a wrapped grid) keeps the flow order
 * unambiguous, never crosses a label, and stays correct at any width.
 */
export function AiSpotlight() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [activeNode, setActiveNode] = useState(-1);

  useEffect(() => {
    const section = sectionRef.current;
    const rail = railRef.current;
    const dot = dotRef.current;
    if (!section || !rail || !dot) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const draw = gsap.fromTo(
        rail,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 62%",
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const index = Math.min(
                automationFlow.length - 1,
                Math.floor(self.progress * automationFlow.length),
              );
              setActiveNode((prev) => (prev === index ? prev : index));

              dot.style.top = `${(self.progress * 100).toFixed(2)}%`;
              dot.style.opacity = self.progress > 0.02 && self.progress < 0.98 ? "1" : "0";
            },
          },
        },
      );

      const parallax = gsap.to(glowRef.current, {
        yPercent: -14,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      });

      return () => {
        draw.scrollTrigger?.kill();
        draw.kill();
        parallax.scrollTrigger?.kill();
        parallax.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="ai-automation" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="AI automation spotlight"
          title="Your operations, running"
          highlight="while you sleep"
          description="We start with the process that annoys your team the most, then wire it into a pipeline that captures, decides, acts and improves itself."
        />

        <div ref={sectionRef} className="relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div
            ref={glowRef}
            aria-hidden
            className="from-brand/25 via-brand-2/15 pointer-events-none absolute top-1/4 -left-24 h-72 w-72 rounded-full bg-gradient-to-br to-transparent blur-3xl"
          />

          {/* copy column */}
          <div className="relative flex flex-col gap-7">
            <Reveal>
              <h3 className="text-2xl font-semibold sm:text-3xl">
                From manual queue to self-driving pipeline in under six weeks.
              </h3>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="flex flex-col gap-4">
                {comparisons.map((item) => (
                  <li
                    key={item.before}
                    className="flex flex-col gap-1 border-l-2 border-[var(--border-strong)] pl-4"
                  >
                    <span className="text-muted text-sm line-through decoration-rose-400/60">{item.before}</span>
                    <span className="text-fg flex items-center gap-2 text-sm font-medium">
                      <ArrowRight className="text-brand size-3.5" />
                      {item.after}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="glass flex items-center gap-4 rounded-2xl p-4">
                <span className="from-brand/25 to-brand-2/25 text-brand-3 grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br">
                  <Timer className="size-5" strokeWidth={1.7} />
                </span>
                <p className="text-muted text-sm">
                  Average automation audit pays for itself in{" "}
                  <span className="text-fg font-semibold">9 weeks</span> of recovered capacity.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.28}>
              <MagneticButton href="#contact" icon={<ArrowRight className="size-4" />}>
                Get an automation audit
              </MagneticButton>
            </Reveal>
          </div>

          {/* pipeline column */}
          <Reveal delay={0.15} y={34}>
            <div className="glass-strong relative overflow-hidden rounded-4xl p-6 sm:p-8">
              <div className="bg-grid absolute inset-0 opacity-40" aria-hidden />
              <div className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-muted text-[0.7rem] font-semibold tracking-[0.24em] uppercase">
                    Automation pipeline
                  </span>
                  <span className="text-muted flex items-center gap-2 text-xs">
                    <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                    live
                  </span>
                </div>

                <div className="relative flex flex-col gap-5">
                  {/* rail */}
                  <span
                    aria-hidden
                    className="absolute top-[1.375rem] bottom-[1.375rem] left-[1.375rem] w-px bg-[var(--border-strong)]"
                  />
                  <span
                    ref={railRef}
                    aria-hidden
                    className="absolute top-[1.375rem] bottom-[1.375rem] left-[1.375rem] w-px origin-top scale-y-0 bg-gradient-to-b from-[var(--brand-3)] via-[var(--brand)] to-[var(--brand-2)]"
                  />
                  {/* travelling pulse */}
                  <span
                    ref={dotRef}
                    aria-hidden
                    style={{ opacity: 0 }}
                    className="bg-brand absolute left-[1.375rem] z-10 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_16px_4px_var(--brand)] transition-opacity duration-300"
                  />

                  {automationFlow.map((node, index) => {
                    const Icon = icons[node.icon];
                    const isActive = activeNode >= index;
                    const isCurrent = activeNode === index;
                    return (
                      <motion.div
                        key={node.id}
                        animate={{ opacity: isActive ? 1 : 0.5, x: isCurrent ? 6 : 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="relative flex items-center gap-4"
                      >
                        <span
                          className={cn(
                            "relative z-10 grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl border transition-all duration-500",
                            isActive
                              ? "border-transparent shadow-[0_0_26px_-8px_var(--brand)]"
                              : "border-[var(--border)] bg-[var(--bg-elevated)]",
                          )}
                        >
                          {isActive && (
                            <span className="from-brand/60 to-brand-2/60 absolute inset-0 bg-gradient-to-br" />
                          )}
                          <Icon
                            className={cn("relative size-5", isActive ? "text-white" : "text-muted")}
                            strokeWidth={1.7}
                          />
                        </span>

                        <p className="min-w-0 text-sm leading-snug">
                          <span
                            className={cn(
                              "font-semibold transition-colors duration-500",
                              isCurrent ? "text-brand-3" : "text-fg",
                            )}
                          >
                            {node.label}
                          </span>
                          <span className="text-muted">{` — ${node.detail}`}</span>
                        </p>
                      </motion.div>
                    );
                  })}
                </div>

                <div className="border-border/70 mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                  <span className="text-muted text-xs">
                    Human-in-the-loop on anything below{" "}
                    <span className="text-fg font-semibold">92% confidence</span>
                  </span>
                  <span className="text-muted flex items-center gap-1.5 text-xs">
                    <ShieldCheck className="text-brand-3 size-3.5" />
                    SOC 2 aligned
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
