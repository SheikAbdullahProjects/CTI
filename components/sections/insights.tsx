"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { Reveal, SectionHeading, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { posts } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Insights() {
  return (
    <section id="insights" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            align="left"
            eyebrow="Insights"
            title="Field notes from"
            highlight="real engagements"
            description="What we learn shipping products and automations — written for practitioners, not for the algorithm."
          />
          <Reveal>
            <a
              href="#insights"
              className="group text-fg glass hover:border-border-strong inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors"
            >
              Browse the journal
              <ArrowUpRight className="size-4 transition-transform duration-400 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <StaggerItem key={post.title} className="h-full">
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="group glass card-hover hover:border-border-strong relative flex h-full flex-col overflow-hidden rounded-3xl hover:shadow-[0_30px_70px_-40px_var(--brand)]"
              >
                <div className={cn("relative h-1.5 w-full bg-gradient-to-r", post.accent)} />
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-brand-3 text-[0.68rem] font-semibold tracking-[0.16em] uppercase">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-base leading-snug font-semibold transition-colors duration-400 group-hover:text-brand">
                    {post.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed">{post.excerpt}</p>
                  <div className="border-border/70 mt-auto flex items-center justify-between border-t pt-4 text-xs">
                    <span className="text-muted">{post.date}</span>
                    <span className="text-muted flex items-center gap-1.5">
                      <Clock className="size-3.5" />
                      {post.readingTime}
                    </span>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
