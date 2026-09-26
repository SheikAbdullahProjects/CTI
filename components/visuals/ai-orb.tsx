"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { Activity, Bot, Cpu, Sparkles, Workflow } from "lucide-react";
import { useRef, type MouseEvent } from "react";

const chips = [
  { label: "AI agents", value: "12 live", icon: Bot, position: "-left-4 top-[16%]", delay: 0.5 },
  { label: "Automation", value: "38h saved / mo", icon: Workflow, position: "-right-2 top-[8%]", delay: 0.7 },
  { label: "Model health", value: "99.4% uptime", icon: Activity, position: "-right-6 bottom-[18%]", delay: 0.9 },
];

/**
 * Hero illustration.
 *
 * Hand-built with SVG + CSS rather than a Lottie asset: it inherits the theme
 * tokens, stays crisp at any size, and adds zero KB of animation payload.
 * Layers: pointer-tilt shell → pulsing core → orbiting rings → neural mesh.
 */
export function AiOrb() {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-16, 16]), { stiffness: 90, damping: 18 });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [14, -14]), { stiffness: 90, damping: 18 });

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduced || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto aspect-square w-full max-w-[34rem] [perspective:1400px]"
    >
      {/* ambient glow */}
      <div className="from-brand/35 to-brand-2/25 absolute inset-[12%] rounded-full bg-gradient-to-br blur-3xl" />

      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="absolute inset-0 grid place-items-center"
      >
        {/* orbiting rings */}
        <div className="border-border/70 animate-spin-slow absolute inset-[6%] rounded-full border [transform:translateZ(20px)]">
          <span className="gradient-brand absolute -top-1 left-1/2 size-2.5 -translate-x-1/2 rounded-full shadow-[0_0_18px_4px_var(--brand)]" />
        </div>
        <div className="border-border/60 animate-spin-slower absolute inset-[18%] rounded-full border [transform:translateZ(40px)]">
          <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-(--brand-2) shadow-[0_0_14px_3px_var(--brand-2)]" />
        </div>
        <div className="border-border/50 absolute inset-[30%] rounded-full border [transform:translateZ(60px)]">
          <span className="absolute top-1/2 -right-1 size-1.5 -translate-y-1/2 rounded-full bg-(--brand-3) shadow-[0_0_12px_3px_var(--brand-3)]" />
        </div>

        {/* neural mesh */}
        <svg
          viewBox="0 0 320 320"
          className="absolute inset-0 h-full w-full [transform:translateZ(10px)]"
          aria-hidden
        >
          <defs>
            <linearGradient id="orb-link" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--brand-3)" stopOpacity="0.85" />
              <stop offset="100%" stopColor="var(--brand-2)" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          {[
            "M40 96 L160 160",
            "M40 96 L96 250",
            "M280 84 L160 160",
            "M280 84 L236 248",
            "M96 250 L236 248",
            "M160 160 L236 248",
            "M160 160 L96 250",
            "M40 96 L280 84",
          ].map((d, index) => (
            <g key={d}>
              <path d={d} stroke="url(#orb-link)" strokeWidth="1" opacity="0.35" />
              <motion.path
                d={d}
                stroke="url(#orb-link)"
                strokeWidth="1.6"
                strokeDasharray="6 10"
                fill="none"
                animate={reduced ? undefined : { strokeDashoffset: [0, -32] }}
                transition={{ duration: 1.6 + index * 0.12, repeat: Infinity, ease: "linear" }}
              />
            </g>
          ))}
          {[
            [40, 96],
            [280, 84],
            [96, 250],
            [236, 248],
          ].map(([cx, cy], index) => (
            <motion.circle
              key={`${cx}-${cy}`}
              cx={cx}
              cy={cy}
              r="4.5"
              fill="var(--bg)"
              stroke="var(--brand)"
              strokeWidth="1.6"
              animate={reduced ? undefined : { opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.4 }}
            />
          ))}
        </svg>

        {/* core */}
        <div className="relative grid size-[42%] place-items-center [transform:translateZ(80px)]">
          <span className="bg-brand/25 animate-pulse-ring absolute inset-0 rounded-full" />
          <span className="border-brand/40 absolute inset-[-14%] rounded-full border" />
          <div className="glass-strong relative grid size-full place-items-center overflow-hidden rounded-full shadow-[0_30px_90px_-30px_var(--brand)]">
            <div className="from-brand/70 via-brand-2/45 to-brand-3/60 animate-gradient absolute inset-0 bg-[length:200%_200%] bg-gradient-to-br opacity-70" />
            <div className="bg-noise absolute inset-0" />
            <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
              <Cpu className="text-fg size-7 drop-shadow" strokeWidth={1.6} />
              <span className="text-fg text-[0.62rem] font-semibold tracking-[0.28em] uppercase">Cloudive</span>
              <span className="text-fg/80 inline-flex items-center gap-1 text-[0.6rem] font-medium">
                <Sparkles className="size-3" /> AI core online
              </span>
            </div>
          </div>
        </div>

        {/* floating stat chips */}
        {chips.map((chip, index) => (
          <motion.div
            key={chip.label}
            initial={{ opacity: 0, y: 22, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: chip.delay, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute ${chip.position} [transform:translateZ(110px)]`}
          >
            {/* separate layer so the CSS float animation owns transform */}
            <div
              className="glass-strong animate-float rounded-2xl px-3.5 py-2.5 shadow-xl"
              style={{ animationDelay: `${index * 0.9}s` }}
            >
              <div className="flex items-center gap-2.5">
                <span className="from-brand/25 to-brand-2/25 text-brand-3 grid size-8 place-items-center rounded-xl bg-gradient-to-br">
                  <chip.icon className="size-4" strokeWidth={1.7} />
                </span>
                <div className="leading-tight">
                  <p className="text-muted text-[0.6rem] tracking-wider uppercase">{chip.label}</p>
                  <p className="text-fg text-xs font-semibold">{chip.value}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* base reflection */}
        <div className="from-brand/40 absolute bottom-[2%] h-px w-1/2 bg-gradient-to-r via-transparent to-transparent [transform:translateZ(0)]" />
      </motion.div>
    </div>
  );
}
