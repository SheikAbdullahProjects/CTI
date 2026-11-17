"use client";

import { Check } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { processSteps } from "@/lib/content";

/**
 * How we work.
 *
 * Four short steps shown as plain cards: what happens, when, and what you get.
 * No pinned scroll or horizontal track — the whole process is readable at once.
 */
export function Process() {
  return (
    <section id="process" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          eyebrow="How it works"
          title="Four simple steps,"
          highlight="no surprises"
          description="You approve the price before we start, you see demos while we build, and your staff are trained before we hand over."
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <StaggerItem key={step.step} className="h-full">
              <article className="glass card-hover flex h-full flex-col gap-3 rounded-3xl p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-gradient text-3xl leading-none font-semibold">{step.step}</span>
                  <span className="text-muted border-border/80 rounded-full border px-2.5 py-1 text-[0.62rem] font-medium tracking-[0.14em] uppercase">
                    {step.duration}
                  </span>
                </div>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{step.description}</p>
                <ul className="border-border/70 mt-auto flex flex-col gap-2 border-t pt-4">
                  {step.deliverables.map((deliverable) => (
                    <li key={deliverable} className="text-muted flex items-start gap-2 text-xs">
                      <span className="bg-brand/15 text-brand mt-px grid size-4 shrink-0 place-items-center rounded-full">
                        <Check className="size-2.5" strokeWidth={3} />
                      </span>
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <Reveal delay={0.1}>
          <p className="text-muted text-center text-sm">
            Most billing and inventory projects are ready in{" "}
            <span className="text-fg font-medium">2–6 weeks</span>, depending on how much you want in the first version.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
