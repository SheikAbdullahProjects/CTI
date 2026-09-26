"use client";

import { Bot, CalendarClock, Gauge, LifeBuoy, PenTool, ShieldCheck, type LucideIcon } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { SectionHeading, StaggerGroup, StaggerItem, Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { stats } from "@/lib/content";

const reasons: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: ShieldCheck,
    title: "Senior-only pods",
    copy: "The people in your kickoff call are the people writing the code. No junior hand-offs, no account managers relaying messages.",
  },
  {
    icon: CalendarClock,
    title: "Two-week rhythm",
    copy: "Every sprint ends with a working demo and a written update — so you always know what shipped and what is next.",
  },
  {
    icon: PenTool,
    title: "Design and code, one room",
    copy: "Designers and engineers share the same design tokens, so what gets approved in Figma is what lands in production.",
  },
  {
    icon: Bot,
    title: "AI-first leverage",
    copy: "We default to automation: internal tooling, QA, content and ops all get an AI assist before we add headcount.",
  },
  {
    icon: Gauge,
    title: "Performance in the contract",
    copy: "Core Web Vitals, accessibility and test coverage targets are agreed up front and enforced in the CI pipeline.",
  },
  {
    icon: LifeBuoy,
    title: "Post-launch partnership",
    copy: "Launch is the midpoint. We stay on with observability, experimentation and a prioritised automation backlog.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="Why Cloudive"
          title="An engineering partner,"
          highlight="not another vendor"
          description="We measure success the way you do: shipped software, compounding growth and hours handed back to your team."
        />

        <Reveal>
          <dl className="glass grid gap-6 rounded-4xl p-7 sm:grid-cols-3 lg:divide-x lg:divide-[var(--border)]">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center gap-1.5 px-2 text-center lg:px-6">
                <dt className="text-gradient text-3xl font-semibold sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} decimals={stat.decimals ?? 0} />
                </dt>
                <dd className="text-fg text-sm font-medium">{stat.label}</dd>
                <dd className="text-muted text-xs">{stat.hint}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title} className="h-full">
              <SpotlightCard className="flex h-full flex-col gap-4 p-6">
                <span className="from-brand/20 to-brand-2/20 text-brand-3 relative grid size-12 place-items-center rounded-2xl bg-gradient-to-br">
                  <reason.icon className="size-5" strokeWidth={1.7} />
                  <span className="border-brand/30 absolute inset-0 rounded-2xl border opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </span>
                <h3 className="text-base font-semibold sm:text-lg">{reason.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{reason.copy}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
