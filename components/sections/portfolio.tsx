"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { SectionHeading } from "@/components/ui/reveal";
import { ProjectVisual } from "@/components/visuals/project-visual";
import { projects, type Project, type ServiceKind } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";

type Filter = "all" | ServiceKind;

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "web", label: "Web & App" },
  { id: "marketing", label: "Digital Marketing" },
  { id: "ai", label: "AI Automation" },
];

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const scroll = useScrollApi();

  // Only offer filters with work behind them; with a single category there is
  // nothing to filter, so the whole row is hidden rather than showing zeros.
  const availableFilters = useMemo(
    () => filters.filter((item) => item.id === "all" || projects.some((project) => project.category === item.id)),
    [],
  );
  const showFilterRow = availableFilters.length > 2;

  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  );

  // Lock scrolling + wire Escape while the case-study modal is open.
  useEffect(() => {
    if (!selected) return;
    scroll.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      scroll.start();
      document.documentElement.style.overflow = "";
    };
  }, [selected, scroll]);

  return (
    <section id="work" className="section-pad relative scroll-mt-24">
      <div className="container-x flex flex-col gap-12">
        <SectionHeading
          eyebrow="Selected work"
          title="Recent builds,"
          highlight="shipped end to end"
          description="Billing, job card and operations platforms we have designed, built and handed over. Open any card for what it does under the hood."
        />

        {/* filter pills */}
        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-2.5",
            !showFilterRow && "hidden",
          )}
        >
          {availableFilters.map((item) => {
            const isActive = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={isActive}
                className={cn(
                  "relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                  isActive ? "text-white" : "text-muted hover:text-fg glass",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="gradient-brand absolute inset-0 rounded-full shadow-[0_10px_30px_-12px_var(--brand)]"
                  />
                )}
                <span className="relative z-10">
                  {item.label}
                  <span className={cn("ml-2 text-xs", isActive ? "text-white/70" : "text-muted")}>
                    {item.id === "all" ? projects.length : projects.filter((p) => p.category === item.id).length}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* grid */}
        {/* Two columns from tablet up: with four case studies a 2×2 grid reads
            as deliberate, where a 3-column grid would orphan the last card. */}
        <motion.div layout className="grid gap-6 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                transition={{ duration: 0.5, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="group glass card-hover hover:border-border-strong relative overflow-hidden rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="block w-full cursor-pointer text-left"
                  aria-label={`Open case study: ${project.title}`}
                >
                  <div className="relative aspect-16/11 overflow-hidden">
                    <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]">
                      <ProjectVisual kind={project.visual} accent={project.accent} />
                    </div>
                    {/* Top-right: the artwork already owns a label in its own
                        title bar, so the chip must not sit on top of it. */}
                    <span className="glass-strong text-fg absolute top-4 right-4 rounded-full px-3 py-1 text-[0.68rem] font-medium tracking-wide">
                      {project.categoryLabel}
                    </span>
                    <span className="absolute right-4 bottom-4 flex size-10 translate-y-3 items-center justify-center rounded-full bg-white/12 opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="size-4 text-white" />
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-muted text-xs font-medium tracking-[0.18em] uppercase">
                        {project.client ?? project.metaLabel}
                      </span>
                      {project.year && <span className="text-muted text-xs">{project.year}</span>}
                    </div>
                    <h3 className="text-lg leading-snug font-semibold">{project.title}</h3>

                    {/* Agreed outcome metrics when we have them, otherwise the
                        feature highlights — never invented percentages. */}
                    {project.metrics ? (
                      <div className="border-border/70 mt-1 flex items-center gap-5 border-t pt-4">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="text-gradient text-base font-semibold">{metric.value}</p>
                            <p className="text-muted text-[0.68rem] tracking-wide uppercase">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <ul className="border-border/70 mt-1 flex flex-wrap gap-1.5 border-t pt-4">
                        {project.features.slice(0, 3).map((feature) => (
                          <li
                            key={feature}
                            className="text-muted border-border/80 rounded-full border px-2.5 py-1 text-[0.68rem]"
                          >
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* case-study modal */}
      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const scroll = useScrollApi();

  return (
    <div className="fixed inset-0 z-70 grid place-items-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ opacity: 0, scale: 0.94, y: 26 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className="glass-strong relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-4xl shadow-2xl"
        data-lenis-prevent
      >
        <button
          type="button"
          onClick={onClose}
          autoFocus
          aria-label="Close case study"
          className="glass-strong text-fg hover:text-brand absolute top-4 right-4 z-20 grid size-10 cursor-pointer place-items-center rounded-full"
        >
          <X className="size-4" />
        </button>

        <div className="relative aspect-2/1 max-h-72 overflow-hidden rounded-t-4xl">
          <ProjectVisual kind={project.visual} accent={project.accent} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <span className="text-white/80 text-xs font-medium tracking-[0.2em] uppercase">
              {project.categoryLabel} · {project.client ?? project.metaLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-7 p-7 sm:p-9">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-semibold sm:text-3xl">{project.title}</h3>
            <p className="text-muted leading-relaxed">{project.summary}</p>
          </div>

          {project.metrics && (
            <div className="grid gap-4 sm:grid-cols-2">
              {project.metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.08 }}
                  className="glass rounded-2xl p-5"
                >
                  <p className="text-gradient text-2xl font-semibold">{metric.value}</p>
                  <p className="text-muted text-xs tracking-wide uppercase">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold tracking-[0.18em] uppercase">What it does</h4>
            <ul className="grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="text-muted flex items-start gap-2.5 text-sm">
                  <span className="from-brand/25 to-brand-2/25 text-brand-3 mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gradient-to-br">
                    <Check className="size-3" strokeWidth={2.6} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="text-sm font-semibold tracking-[0.18em] uppercase">Stack</h4>
            <ul className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li key={tech} className="glass rounded-full px-3 py-1.5 text-xs font-medium">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-border/70 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
            <p className="text-muted max-w-sm text-sm">
              Want the same outcome for your product? We&apos;ll walk you through the exact playbook on a 20-minute call.
            </p>
            <a
              href="#contact"
              onClick={(event) => {
                // scrollApi waits for the modal's scroll lock to clear.
                event.preventDefault();
                onClose();
                scroll.scrollToHash("#contact");
              }}
              className="gradient-brand inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white"
            >
              Discuss a project
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
