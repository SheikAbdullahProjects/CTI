import { ArrowRight, Check, MessageSquare, Receipt } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora";
import { MagneticButton } from "@/components/ui/buttons";
import { company, siteFacts } from "@/lib/content";

// Counts come straight from real work, so the hero can never claim more than
// the page can back up.
const HERO_STATS = [
  { value: String(siteFacts.projectCount), label: "projects delivered" },
  { value: `${siteFacts.marketingClientCount}+`, label: "ad clients" },
  { value: String(siteFacts.serviceCount), label: "services" },
];

const HERO_PROMISES = ["Fixed price before we start", "Progress updates every week", "Support after launch"];

/** Above the fold: plain text rendered on the server, so it shows at once. */
export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-40 lg:pb-24">
      <AuroraBackground />
      <div className="bg-noise absolute inset-0" aria-hidden />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="flex flex-col items-start gap-7">
          <span className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2">
            <span className="relative grid size-6 place-items-center">
              <span className="absolute size-2 rounded-full bg-emerald-400" />
              <span className="absolute size-2 animate-ping rounded-full bg-emerald-400/70" />
            </span>
            <span className="text-muted text-xs font-medium tracking-wide sm:text-[0.8rem]">
              Open for new projects · Pudukkottai, Tamil Nadu & remote
            </span>
          </span>

          <h1 className="text-[2.35rem] leading-[1.05] font-semibold sm:text-5xl lg:text-[3.5rem] lg:leading-[1.03]">
            Websites, apps and <span className="text-gradient">ads</span> that grow your business.
          </h1>

          <p className="text-muted max-w-xl text-base leading-relaxed sm:text-lg">
            We build websites, online stores and billing software. We run Google and Meta ad campaigns that bring
            enquiries. And we set up AI automation to cut repeat work.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#contact" icon={<ArrowRight className="size-4" />}>
              Get a free quote
            </MagneticButton>
            <MagneticButton
              href={company.whatsappEnquiry}
              target="_blank"
              variant="outline"
              icon={<MessageSquare className="size-4" />}
            >
              WhatsApp us
            </MagneticButton>
          </div>

          <ul className="border-border/70 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6">
            {HERO_PROMISES.map((promise) => (
              <li key={promise} className="text-muted flex items-center gap-2 text-xs sm:text-sm">
                <span className="grid size-5 place-items-center rounded-full bg-emerald-400/15 text-emerald-400">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {promise}
              </li>
            ))}
          </ul>

          <dl className="grid w-full grid-cols-3 gap-4 pt-2">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="text-fg text-xl font-semibold sm:text-2xl">{stat.value}</dt>
                <dd className="text-muted text-[0.7rem] tracking-wide uppercase sm:text-xs">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <CounterPreview />
        </div>
      </div>
    </section>
  );
}

/**
 * A plain mock of the billing screen clients actually get: today's bills,
 * stock count and one printed bill. No abstract artwork to interpret.
 */
function CounterPreview() {
  return (
    <div className="glass-strong relative overflow-hidden rounded-[2rem] p-5 shadow-[0_40px_120px_-50px_var(--brand)] sm:p-6">
      <div className="bg-grid absolute inset-0 opacity-30" aria-hidden />
      <div className="relative flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="from-brand to-brand-2 grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white">
              <Receipt className="size-4" strokeWidth={1.9} />
            </span>
            <div className="leading-tight">
              <p className="text-fg text-sm font-semibold">Today at the counter</p>
              <p className="text-muted text-[0.65rem]">SRM Electronics · billing</p>
            </div>
          </div>
          <span className="text-muted flex items-center gap-1.5 text-[0.65rem]">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            Live
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="glass rounded-2xl p-3.5">
            <p className="text-muted text-[0.58rem] tracking-[0.16em] uppercase">Bills today</p>
            <p className="text-fg mt-1 text-lg font-semibold tabular-nums">₹42,680</p>
            <p className="text-[0.65rem] text-emerald-400">18 bills · 3 pending</p>
          </div>
          <div className="glass rounded-2xl p-3.5">
            <p className="text-muted text-[0.58rem] tracking-[0.16em] uppercase">In stock</p>
            <p className="text-fg mt-1 text-lg font-semibold tabular-nums">1,240</p>
            <p className="text-[0.65rem] text-amber-400">6 items low</p>
          </div>
        </div>

        <div className="glass rounded-2xl p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted text-[0.6rem] tracking-[0.16em] uppercase">Bill #1042</span>
            <span className="gradient-brand rounded-full px-2 py-0.5 text-[0.55rem] font-bold tracking-wider text-white">
              PAID
            </span>
          </div>
          <ul className="mt-2.5 flex flex-col gap-1.5 text-xs">
            <li className="flex items-center justify-between gap-3">
              <span className="text-muted">Ceiling fan × 2</span>
              <span className="text-fg tabular-nums">₹3,180</span>
            </li>
            <li className="flex items-center justify-between gap-3">
              <span className="text-muted">Copper wire · 90 m</span>
              <span className="text-fg tabular-nums">₹2,240</span>
            </li>
            <li className="border-border/70 flex items-center justify-between gap-3 border-t pt-2 text-[0.7rem] font-semibold">
              <span className="text-fg">Total incl. GST</span>
              <span className="text-brand-3 tabular-nums">₹6,396</span>
            </li>
          </ul>
        </div>

        <p className="text-muted text-center text-[0.65rem]">Print · WhatsApp · stock updated automatically</p>
      </div>
    </div>
  );
}
