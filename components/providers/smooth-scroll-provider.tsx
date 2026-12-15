"use client";

import { createContext, useContext, type ReactNode } from "react";
import { scrollApi, type ScrollApi } from "@/lib/scroll";

const ScrollContext = createContext<ScrollApi>(scrollApi);

/** Stable imperative scroll API — always non-null, never triggers a re-render. */
export function useScrollApi() {
  return useContext(ScrollContext);
}

/**
 * Provides the native scroll helper to every section.
 *
 * This site used to run Lenis + GSAP for inertia scrolling. Native scrolling
 * is much lighter (no scroll library in the bundle) and feels faster on phones,
 * so the provider is now a plain context.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return <ScrollContext.Provider value={scrollApi}>{children}</ScrollContext.Provider>;
}
