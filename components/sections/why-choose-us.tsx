import { CalendarClock, Handshake, LifeBuoy, ShieldCheck, type LucideIcon } from "lucide-react";
import { SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { stats } from "@/lib/content";

const reasons: { icon: LucideIcon; title: string; copy: string }[] = [
  {
    icon: ShieldCheck,
    title: "Plain words, fixed price",
    copy: "What we will do, how long it takes and the price — on one page, written so you can decide without a technical person in the room.",
  },
  {
    icon: CalendarClock,
    title: "Progress you can see each week",
    copy: "Software demos or ad reports every week while we work, so you can correct anything while it is still easy to change.",
  },
  {
    icon: Handshake,
    title: "Everything stays in your name",
    copy: "Your team is trained on the software. Your ad accounts, tracking and automations stay with you — full control, no lock-in.",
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
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          eyebrow="Why work with us"
          title="You deal with the person"
          highlight="who builds it"
          description="No account managers, no call centres. The same small team talks to you, builds your software, runs your ads and answers when you call."
        />

        <dl className="glass grid gap-6 rounded-4xl p-7 sm:grid-cols-2 sm:divide-x sm:divide-[var(--border)]">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1.5 px-2 text-center lg:px-6">
              <dt className="text-gradient text-3xl font-semibold tabular-nums sm:text-4xl">
                {stat.value}
                {stat.suffix}
              </dt>
              <dd className="text-fg text-sm font-medium">{stat.label}</dd>
              <dd className="text-muted text-xs">{stat.hint}</dd>
            </div>
          ))}
        </dl>

        <StaggerGroup className="grid gap-5 sm:grid-cols-2">
          {reasons.map((reason) => (
            <StaggerItem key={reason.title} className="h-full">
              <SpotlightCard className="flex h-full flex-col gap-4 p-6">
                <span className="from-brand/20 to-brand-2/20 text-brand-3 grid size-12 place-items-center rounded-2xl bg-gradient-to-br">
                  <reason.icon className="size-5" strokeWidth={1.8} />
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
