"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: (stagger: number = 0.045) => ({ transition: { staggerChildren: stagger, delayChildren: 0.1 } }),
};

const word: Variants = {
  hidden: { opacity: 0, y: "0.55em", rotateX: -55, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.85, ease: EASE } },
};

/**
 * Word-by-word masked reveal with a subtle 3D rotateX.
 * Words listed in `highlight` receive the electric gradient treatment.
 * Screen readers get the clean sentence via aria-label.
 */
export function SplitText({
  text,
  highlight = [],
  className,
  as: Tag = "h1",
  stagger = 0.045,
  delay = 0.1,
  once = true,
}: {
  text: string;
  highlight?: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  stagger?: number;
  delay?: number;
  once?: boolean;
}) {
  const reduced = useReducedMotion();
  const normalised = highlight.map((w) => w.toLowerCase().replace(/[^a-z0-9]/g, ""));
  const words = text.split(" ").filter(Boolean);
  const MotionTag = motion[Tag] as typeof motion.h1;

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <MotionTag
      className={cn("[perspective:1000px]", className)}
      aria-label={text}
      variants={container}
      custom={stagger}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-12% 0px" }}
      transition={{ delayChildren: delay }}
    >
      {words.map((value, index) => {
        const isHighlighted = normalised.includes(value.toLowerCase().replace(/[^a-z0-9]/g, ""));
        return (
          <span key={`${value}-${index}`} aria-hidden className="inline-block overflow-hidden pb-[0.06em]">
            <motion.span
              variants={word}
              className={cn("mr-[0.26em] inline-block", isHighlighted && "text-gradient")}
            >
              {value}
            </motion.span>
          </span>
        );
      })}
    </MotionTag>
  );
}

/**
 * Rotating typewriter used in the hero subheadline.
 * Renders a single static phrase when reduced motion is requested.
 */
export function Typewriter({
  phrases,
  className,
  typingSpeed = 62,
  deletingSpeed = 32,
  pause = 1500,
}: {
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pause?: number;
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const current = phrases[index % phrases.length];

    if (!deleting && text === current) {
      const timer = window.setTimeout(() => setDeleting(true), pause);
      return () => window.clearTimeout(timer);
    }

    // Advance to the next phrase on a timer (never synchronously in the effect).
    if (deleting && text === "") {
      const handoff = window.setTimeout(() => {
        setDeleting(false);
        setIndex((value) => (value + 1) % phrases.length);
      }, 120);
      return () => window.clearTimeout(handoff);
    }

    const timer = window.setTimeout(
      () => setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
      deleting ? deletingSpeed : typingSpeed,
    );
    return () => window.clearTimeout(timer);
  }, [text, deleting, index, phrases, typingSpeed, deletingSpeed, pause, reduced]);

  if (reduced) {
    return <span className={className}>{phrases[0]}</span>;
  }

  return (
    <span className={cn("inline-flex items-baseline", className)}>
      <span className="text-gradient font-semibold">{text}</span>
      <motion.span
        aria-hidden
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{ duration: 1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: "linear" }}
        className="bg-brand ml-1 inline-block h-[1.05em] w-[2px] translate-y-[0.12em] rounded-full"
      />
    </span>
  );
}
