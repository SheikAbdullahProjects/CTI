"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/layout/logo";
import { MagneticButton } from "@/components/ui/buttons";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { company, navLinks } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useScrollApi } from "@/components/providers/smooth-scroll-provider";

// The hero is tracked too, so no nav item stays highlighted at the top of the page.
const SECTION_IDS = [...navLinks.map((link) => link.href.replace("#", "")), "top"];

export function Navbar() {
  const scroll = useScrollApi();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 24));

  /** Smoothly scroll to a section (Lenis when active, native otherwise). */
  const goTo = useCallback(
    (href: string) => {
      setOpen(false);
      scroll.scrollToHash(href);
    },
    [scroll],
  );

  // Highlight the section currently filling the middle of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setActive(entry.target.id === "top" ? "" : `#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Lock the page while the mobile sheet is open.
  useEffect(() => {
    if (open) {
      scroll.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      scroll.start();
      document.documentElement.style.overflow = "";
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      scroll.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, scroll]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={cn(
            "transition-all duration-500 ease-out",
            scrolled
              ? "nav-glass shadow-[0_10px_40px_-24px_rgba(0,0,0,0.6)]"
              : "border-transparent bg-transparent",
          )}
        >
          <nav className="container-x flex h-16 items-center justify-between gap-4 sm:h-18">
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault();
                scroll.backToTop();
              }}
              aria-label="Cloudive Tech Innovation — back to top"
              className="shrink-0"
            >
              <Logo />
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-active={active === link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(link.href);
                    }}
                    className="nav-underline text-muted hover:text-fg relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-300 data-[active=true]:text-fg"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 sm:gap-3">
              <ThemeToggle />
              <MagneticButton
                href="#contact"
                onClick={() => setOpen(false)}
                variant="primary"
                strength={0.18}
                className="hidden px-5 py-2.5 text-sm sm:inline-flex"
                icon={<ArrowUpRight className="size-4" />}
              >
                Start a project
              </MagneticButton>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                onClick={() => setOpen((value) => !value)}
                className="glass grid size-10 cursor-pointer place-items-center rounded-full lg:hidden"
              >
                {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
              </button>
            </div>
          </nav>
        </div>

        {/* scroll progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="gradient-brand h-px origin-left"
          aria-hidden
        />
      </motion.header>

      {/* mobile slide-in sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
              className="panel-glass fixed top-0 right-0 z-50 flex h-dvh w-[82vw] max-w-sm flex-col gap-6 p-6 pt-20 lg:hidden"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a
                      href={link.href}
                      onClick={(event) => {
                        event.preventDefault();
                        goTo(link.href);
                      }}
                      className="text-fg hover:text-brand flex items-center justify-between rounded-xl px-3 py-3.5 text-lg font-medium transition-colors"
                    >
                      {link.label}
                      <ArrowUpRight className="text-muted size-4" />
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="border-border mt-auto flex flex-col gap-4 border-t pt-6">
                <MagneticButton
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="w-full"
                  icon={<ArrowUpRight className="size-4" />}
                >
                  Start a project
                </MagneticButton>
                <div className="text-muted flex items-center justify-between text-sm">
                  <a
                    href={`mailto:${company.email}`}
                    className="hover:text-fg min-w-0 text-[0.7rem] break-all transition-colors"
                  >
                    {company.email}
                  </a>
                  <ThemeToggle />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
