"use client";

import { motion } from "framer-motion";
import { ArrowUp, Check, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/layout/logo";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";
import { socialLinks } from "@/components/ui/social-icons";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";

const columns = [
  {
    title: "Services",
    links: services.map((service) => ({ label: service.title, href: "#services" })),
  },
  {
    title: "Company",
    links: [
      { label: "Why Cloudive", href: "#why-us" },
      { label: "Process", href: "#process" },
      { label: "Selected work", href: "#work" },
      { label: "Insights", href: "#insights" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "Next.js & React", href: "#services" },
      { label: "React Native apps", href: "#services" },
      { label: "Technical SEO", href: "#services" },
      { label: "LLM agents & RAG", href: "#ai-automation" },
      { label: "Workflow automation", href: "#ai-automation" },
    ],
  },
];

export function Footer() {
  const scroll = useScrollApi();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] pt-16">
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <div className="container-x relative flex flex-col gap-14">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr_1fr_1fr]">
          {/* brand + newsletter */}
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="text-muted max-w-xs text-sm leading-relaxed">
              Cloudive Tech Innovation builds web platforms, mobile apps, growth engines and AI automation for teams
              that need outcomes, not decks.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <label htmlFor="newsletter" className="text-fg text-sm font-medium">
                Monthly field notes — no fluff
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    id="newsletter"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    className="focus:border-brand/70 w-full rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm outline-none transition-all duration-300 placeholder:text-[var(--fg-muted)]"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05, rotate: subscribed ? 0 : -8 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Subscribe to the newsletter"
                  className={cn(
                    "grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-white transition-colors duration-400",
                    subscribed ? "bg-emerald-500" : "gradient-brand shadow-[0_10px_30px_-12px_var(--brand)]",
                  )}
                >
                  {subscribed ? <Check className="size-4" strokeWidth={3} /> : <Send className="size-4" />}
                </motion.button>
              </div>
              <motion.span
                animate={{ opacity: subscribed ? 1 : 0.75 }}
                className={cn("text-xs", subscribed ? "text-emerald-400" : "text-muted")}
                role="status"
              >
                {subscribed ? "You're on the list — first issue lands next month." : "One email a month. Unsubscribe anytime."}
              </motion.span>
            </form>

            <div className="flex items-center gap-2.5">
              {socialLinks.map(({ label, href, Icon, external }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  aria-label={label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.06, duration: 0.45 }}
                  whileHover={{ y: -4, scale: 1.08 }}
                  className="glass hover:border-border-strong hover:text-brand grid size-10 place-items-center rounded-xl transition-colors duration-300"
                >
                  <Icon className="size-4" strokeWidth={1.8} />
                </motion.a>
              ))}
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
              <h3 className="text-[0.68rem] font-semibold tracking-[0.2em] uppercase">{column.title}</h3>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted hover:text-fg group inline-flex items-center gap-1.5 text-sm transition-colors duration-300"
                    >
                      <span className="bg-brand h-px w-0 transition-all duration-400 group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-[var(--border)] py-8 sm:flex-row">
          <p className="text-muted text-xs">
            © {new Date().getFullYear()} Cloudive Tech Innovation. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {["Privacy", "Terms", "Security", "Accessibility"].map((item) => (
              <a key={item} href="#top" className="text-muted hover:text-fg text-xs transition-colors">
                {item}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scroll.backToTop()}
              className="glass hover:border-border-strong text-fg group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors"
            >
              Back to top
              <ArrowUp className="size-3.5 transition-transform duration-400 group-hover:-translate-y-1" />
            </button>
          </div>
        </div>

        {/* oversized wordmark */}
        <div aria-hidden className="relative -mb-6 select-none overflow-hidden">
          <span className="from-brand/25 to-brand-2/10 block bg-gradient-to-b bg-clip-text text-center text-[18vw] leading-[0.8] font-semibold tracking-tighter text-transparent">
            CLOUDIVE
          </span>
        </div>
      </div>
    </footer>
  );
}
