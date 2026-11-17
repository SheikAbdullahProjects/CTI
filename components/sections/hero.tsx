"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Play, Receipt } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora";
import { MagneticButton } from "@/components/ui/buttons";
import { SplitText } from "@/components/ui/text";
import { siteFacts } from "@/lib/content";

// Counts come straight from the shipped work, so the hero can never claim
// more than the case studies can back up.
const HERO_STATS = [
  { value: String(siteFacts.projectCount), label: "projects delivered" },
  { value: String(siteFacts.clientCount), label: "client businesses" },
  { value: String(siteFacts.serviceCount), label: "services" },
];

const HERO_PROMISES = ["GST-ready bills", "Staff training included", "Support after launch"];

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:pt-40 lg:pb-24">
      <AuroraBackground />
      <div className="bg-noise absolute inset-0" aria-hidden />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="flex flex-col items-start gap-7">
          {/* availability badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2"
          >
            <span className="relative grid size-6 place-items-center">
              <span className="absolute size-2 rounded-full bg-emerald-400" />
              <span className="absolute size-2 animate-ping rounded-full bg-emerald-400/70" />
            </span>
            <span className="text-muted text-xs font-medium tracking-wide sm:text-[0.8rem]">
              Open for new projects · Pudukkottai, Tamil Nadu & remote
            </span>
          </motion.div>

          <SplitText
            as="h1"
            text="Simple software for billing, stock and online selling."
            highlight={["billing", "online"]}
            className="text-[2.35rem] leading-[1.05] font-semibold sm:text-5xl lg:text-[3.6rem] lg:leading-[1.03]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-muted max-w-xl text-base leading-relaxed sm:text-lg"
          >
            We build billing, inventory and online store software for shops and small businesses — built
            around how your shop already works, then taught to your staff and supported after launch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <MagneticButton href="#work" icon={<ArrowRight className="size-4" />}>
              See our work
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline" icon={<Play className="size-3.5" />}>
              Talk to us
            </MagneticButton>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.85 }}
            className="border-border/70 flex flex-wrap items-center gap-x-6 gap-y-3 border-t pt-6"
          >
            {HERO_PROMISES.map((promise) => (
              <li key={promise} className="text-muted flex items-center gap-2 text-xs sm:text-sm">
                <span className="grid size-5 place-items-center rounded-full bg-emerald-400/15 text-emerald-400">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                {promise}
              </li>
            ))}
          </motion.ul>

          <dl className="grid w-full grid-cols-3 gap-4 pt-2">
            {HERO_STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.95 + index * 0.1 }}
                className="flex flex-col"
              >
                <dt className="text-fg text-xl font-semibold sm:text-2xl">{stat.value}</dt>
                <dd className="text-muted text-[0.7rem] tracking-wide uppercase sm:text-xs">{stat.label}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <CounterPreview />
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="text-muted mt-14 hidden items-center justify-center gap-2 lg:flex"
      >
        <span className="text-[0.7rem] tracking-[0.28em] uppercase">Scroll to explore</span>
        <span className="bg-border relative h-8 w-px overflow-hidden">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="gradient-brand absolute inset-x-0 h-4"
          />
        </span>
      </motion.div>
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
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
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
