"use client";

import { CalendarClock, LifeBuoy, PenTool, ShieldCheck, type LucideIcon } from "lucide-react";
import { Counter } from "@/components/ui/counter";
import { SectionHeading, StaggerGroup, StaggerItem, Reveal } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { stats } from "@/lib/content";

const reasons: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: ShieldCheck,
    title: "One page, plain words",
    copy: "What the software will do, how long it takes and the price — written so you can decide without a technical person in the room.",
  },
  {
    icon: CalendarClock,
    title: "A demo every week",
    copy: "You see the software working while it is still being built, so you can correct anything before handover.",
  },
  {
    icon: PenTool,
    title: "Your staff are trained",
    copy: "We enter your items, set up logins for your team and sit with them until they can bill without help.",
  },
  {
    icon: LifeBuoy,
    title: "Help after launch",
    copy: "Something breaks or needs a small change? Message us on WhatsApp and we fix it — no ticket system to fight with.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="Why work with us"
          title="You deal with the person"
          highlight="who builds it"
          description="No account managers, no call centres. The same small team talks to you, builds the software and answers when you call."
        />

        <Reveal>
          <dl className="glass grid gap-6 rounded-4xl p-7 sm:grid-cols-2 sm:divide-x sm:divide-[var(--border)]">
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

        <StaggerGroup className="grid gap-5 sm:grid-cols-2">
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
