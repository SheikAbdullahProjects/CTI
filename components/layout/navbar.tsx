"use client";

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
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // One passive scroll listener updates the bar background and progress line.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  /** Close the sheet and drop focus from any link inside it (avoids hidden-focus). */
  const closeMenu = useCallback(() => {
    const focused = document.activeElement;
    if (focused instanceof HTMLElement && focused.closest("aside")) focused.blur();
    setOpen(false);
  }, []);

  /** Smoothly scroll to a section. */
  const goTo = useCallback(
    (href: string) => {
      closeMenu();
      scroll.scrollToHash(href);
    },
    [closeMenu, scroll],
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
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          className={cn(
            "transition-all duration-300 ease-out",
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
                    className="nav-underline text-muted hover:text-fg relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 data-[active=true]:text-fg"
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
                className="hidden px-5 py-2.5 text-sm sm:inline-flex"
                icon={<ArrowUpRight className="size-4" />}
              >
                Talk to us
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
        <div
          aria-hidden
          className="gradient-brand h-px origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* mobile slide-in sheet */}
      <div
        onClick={closeMenu}
        aria-hidden
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        aria-label="Mobile navigation"
        inert={!open}
        className={cn(
          "panel-glass fixed top-0 right-0 z-50 flex h-dvh w-[82vw] max-w-sm flex-col gap-6 p-6 pt-20 transition-transform duration-300 ease-out lg:hidden",
          open ? "translate-x-0" : "invisible translate-x-full",
        )}
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={(event) => {
                  event.preventDefault();
                  goTo(link.href);
                }}
                className="text-fg hover:text-brand flex items-center justify-between rounded-xl px-3 py-3.5 text-lg font-medium transition-colors"
              >
                {link.label}
                <ArrowUpRight className="text-muted size-4" />
              </a>
            </li>
          ))}
        </ul>

        <div className="border-border mt-auto flex flex-col gap-4 border-t pt-6">
          <MagneticButton
            href="#contact"
            onClick={() => setOpen(false)}
            className="w-full"
            icon={<ArrowUpRight className="size-4" />}
          >
            Talk to us
          </MagneticButton>
          <div className="text-muted flex items-center justify-between text-sm">
            <a
              href={`mailto:${company.email}`}
              tabIndex={open ? 0 : -1}
              className="hover:text-fg min-w-0 text-[0.7rem] break-all transition-colors"
            >
              {company.email}
            </a>
            <ThemeToggle />
          </div>
        </div>
      </aside>
    </>
  );
}
