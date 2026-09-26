"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollApi, setLenisInstance, type ScrollApi } from "@/lib/scroll";

const ScrollContext = createContext<ScrollApi>(scrollApi);

/** Stable imperative scroll API — always non-null, never triggers a re-render. */
export function useScrollApi() {
  return useContext(ScrollContext);
}

/**
 * Site-wide inertia scrolling.
 *
 * Lenis drives native window scroll, so GSAP ScrollTrigger keeps working with
 * `pin` and `scrub`. We hand the raf loop to gsap.ticker so both libraries
 * share a single frame callback and never fight over rAF ordering.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Respect reduced-motion: keep plain, instant native scrolling.
    if (reduced) {
      setLenisInstance(null);
      ScrollTrigger.refresh();
      return;
    }

    const instance = new Lenis({
      duration: 1.05,
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
    });

    const syncScrollTrigger = () => ScrollTrigger.update();
    const raf = (time: number) => instance.raf(time * 1000);

    instance.on("scroll", syncScrollTrigger);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    setLenisInstance(instance);

    // ScrollTrigger measurements drift once fonts and images settle in.
    const refresh = () => ScrollTrigger.refresh();
    const refreshTimer = window.setTimeout(refresh, 250);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      instance.off("scroll", syncScrollTrigger);
      gsap.ticker.remove(raf);
      instance.destroy();
      setLenisInstance(null);
    };
  }, []);

  return <ScrollContext.Provider value={scrollApi}>{children}</ScrollContext.Provider>;
}
