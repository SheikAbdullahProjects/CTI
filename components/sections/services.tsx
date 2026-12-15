import { ArrowRight, Bot, Check, Globe, Megaphone, type LucideIcon } from "lucide-react";
import { SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { services, type Service } from "@/lib/content";

const icons: Record<Service["icon"], LucideIcon> = {
  web: Globe,
  ads: Megaphone,
  ai: Bot,
};

export function Services() {
  return (
    <section id="services" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          eyebrow="What we do"
          title="Three services,"
          highlight="one team"
          description="Build your software, bring in customers with ads, and cut repeat work with automation. Start with one, or combine them."
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.icon];
            return (
              <StaggerItem key={service.id} as="div" className="h-full">
                <SpotlightCard className="flex h-full flex-col gap-6 p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`relative grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${service.accent} shadow-[0_14px_40px_-18px_var(--brand)]`}
                    >
                      <Icon className="size-6 text-white" strokeWidth={1.8} />
                    </span>
                    <span className="text-muted border-border/80 rounded-full border px-2.5 py-1 text-[0.65rem] font-medium tracking-[0.16em] uppercase">
                      {service.tagline}
                    </span>
                  </div>

                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-semibold sm:text-[1.35rem]">{service.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{service.description}</p>
                  </div>

                  <ul className="flex flex-col gap-2.5">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="text-muted flex items-start gap-2.5 text-sm">
                        <span className="from-brand/25 to-brand-2/25 text-brand-3 mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br">
                          <Check className="size-3" strokeWidth={2.6} />
                        </span>
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="border-border/70 mt-auto flex items-center justify-between border-t pt-5">
                    <span className="text-muted text-xs">Clear price before we start</span>
                    <a
                      href="#contact"
                      className="text-fg group/link inline-flex items-center gap-1.5 text-sm font-medium"
                    >
                      <span className="relative">
                        Ask about this
                        <span className="bg-brand absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover/link:scale-x-100" />
                      </span>
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </a>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
