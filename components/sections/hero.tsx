"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Play } from "lucide-react";
import { AiOrb } from "@/components/visuals/ai-orb";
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
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <AiOrb />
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
