"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";
import { socialLinks } from "@/components/ui/social-icons";
import { company, services } from "@/lib/content";

const columns = [
  {
    title: "What we do",
    links: services.map((service) => ({ label: service.title, href: "#services" })),
  },
  {
    title: "Company",
    links: [
      { label: "Our work", href: "#work" },
      { label: "How it works", href: "#process" },
      { label: "Why us", href: "#why-us" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export function Footer() {
  const scroll = useScrollApi();

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] pt-16">
      <div className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-40" aria-hidden />

      <div className="container-x relative flex flex-col gap-14">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div className="flex flex-col gap-6">
            <Logo />
            <p className="text-muted max-w-xs text-sm leading-relaxed">
              Cloudive Tech Innovation builds billing, inventory and online store software for shops and small
              businesses — with staff training and support after launch.
            </p>

            <div className="text-muted flex flex-col gap-1.5 text-sm">
              <a href={`mailto:${company.email}`} className="hover:text-fg break-all transition-colors">
                {company.email}
              </a>
              <a href={company.phoneHref} className="hover:text-fg transition-colors">
                {company.phoneDisplay}
              </a>
              <span>{company.location}</span>
            </div>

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
          <p className="text-muted text-center text-xs sm:text-left">
            © {new Date().getFullYear()} Cloudive Tech Innovation. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => scroll.backToTop()}
            className="glass hover:border-border-strong text-fg group inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform duration-400 group-hover:-translate-y-1" />
          </button>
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
