"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

/**
 * Dark/light switch.
 *
 * Both glyphs are always mounted and the swap is driven by the `.dark` class
 * on <html>, so there is no post-hydration state flip, no layout shift and no
 * flash of the wrong icon. The click handler reads the live DOM class instead
 * of React state for the same reason.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const { setTheme } = useTheme();

  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between dark and light theme"
      className={cn(
        "glass hover:border-border-strong relative grid size-10 cursor-pointer place-items-center overflow-hidden rounded-full transition-colors duration-300",
        className,
      )}
    >
      <Sun
        strokeWidth={1.8}
        className="absolute size-[18px] text-amber-500 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:scale-0 dark:rotate-90 dark:opacity-0"
      />
      <Moon
        strokeWidth={1.8}
        className="text-brand-3 absolute size-[18px] scale-0 -rotate-90 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
      <span className="sr-only">Toggle color theme</span>
    </button>
  );
}
