import { ArrowRight, MessageSquare } from "lucide-react";
import { MagneticButton } from "@/components/ui/buttons";
import { company } from "@/lib/content";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] px-6 py-14 sm:px-14 sm:py-20">
          <div
            aria-hidden
            className="gradient-brand animate-gradient absolute inset-0 bg-[length:220%_220%] opacity-95"
          />
          <div aria-hidden className="bg-grid absolute inset-0 opacity-25 mix-blend-overlay" />
          <div aria-hidden className="bg-noise absolute inset-0" />

          <div className="relative flex flex-col items-center gap-7 text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-[0.7rem] font-medium tracking-[0.2em] text-white/90 uppercase backdrop-blur-md">
              Start small, or start now
            </span>

            <h2 className="max-w-3xl text-3xl font-semibold text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.05]">
              Not sure where to start? <span className="italic">Just ask.</span>
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
              Tell us about your business and where you lose time, leads or sales. We will say what software, ads or
              automation can fix, what it costs and how long it takes.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <MagneticButton
                href="#contact"
                className="bg-white text-[color:var(--fg)] shadow-[0_18px_50px_-18px_rgba(0,0,0,0.5)]"
                icon={<ArrowRight className="size-4" />}
              >
                Get a free quote
              </MagneticButton>
              <MagneticButton
                href={company.whatsappEnquiry}
                target="_blank"
                variant="outline"
                className="border-white/40 bg-white/10 text-white backdrop-blur-md hover:border-white/70"
                icon={<MessageSquare className="size-4" />}
              >
                Chat on WhatsApp
              </MagneticButton>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 text-white/80">
              <span className="text-xs font-medium">Call or WhatsApp {company.phoneDisplay}</span>
              <span className="hidden h-4 w-px bg-white/30 sm:block" />
              <span className="text-xs font-medium">Replies within one working day</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
