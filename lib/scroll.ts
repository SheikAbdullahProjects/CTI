import type Lenis from "lenis";

/**
 * Imperative scroll API.
 *
 * Lenis is created inside an effect, so exposing the raw instance through React
 * state would mean a cascading render on every mount. Instead the instance is
 * registered here and every call site talks to this stable facade, which also
 * carries a native fallback for reduced-motion, SSR and Lenis-less renders.
 */
export type ScrollTarget = number | HTMLElement | string;

export type ScrollOptions = { offset?: number; duration?: number };

let instance: Lenis | null = null;

export function setLenisInstance(next: Lenis | null) {
  instance = next;
}

export const isSmoothScrollActive = () => instance !== null;

/** True while an overlay (mobile sheet, case-study modal) holds the scroll lock. */
function isScrollLocked() {
  return document.documentElement.style.overflow === "hidden";
}

/** Absolute document-space Y for a target, accounting for the current scroll. */
function resolveTop(target: ScrollTarget, offset: number): number | null {
  if (typeof target === "number") return target + offset;

  const element = target instanceof HTMLElement ? target : document.querySelector<HTMLElement>(target);
  if (!element) return null;

  return element.getBoundingClientRect().top + window.scrollY + offset;
}

const LOCK_RETRY_MS = 120;
const LOCK_MAX_ATTEMPTS = 8;

/**
 * Scroll to a target, retrying briefly while an overlay still holds the lock.
 *
 * Two details matter here:
 *  - Overlays stop Lenis while open, and Lenis ignores `scrollTo` unless
 *    `force` is set — otherwise closing the mobile sheet would swallow the
 *    navigation click that closed it.
 *  - The page is also scroll-locked at the browser level (`overflow: hidden`),
 *    which clamps scrolling, so we wait for the lock to clear before starting.
 *
 * Lenis receives an absolute pixel offset rather than an element: its element
 * path reads the instance's own scroll value, which drifts from the browser's
 * while a lock is active and lands the page past the intended section.
 */
function performScroll(target: ScrollTarget, options: ScrollOptions | undefined, attempt: number) {
  if (isScrollLocked() && attempt < LOCK_MAX_ATTEMPTS) {
    window.setTimeout(() => performScroll(target, options, attempt + 1), LOCK_RETRY_MS);
    return;
  }

  const top = resolveTop(target, options?.offset ?? 0);
  if (top === null) return;

  if (instance) {
    instance.scrollTo(top, { duration: options?.duration ?? 1.2, force: true });
    return;
  }

  window.scrollTo({ top, behavior: options?.duration === 0 ? "auto" : "smooth" });
}

export const scrollApi = {
  /** Scroll to a pixel offset, element or selector — through Lenis when available. */
  scrollTo(target: ScrollTarget, options?: ScrollOptions) {
    performScroll(target, options, 0);
  },

  scrollToHash(hash: string, offset = -84) {
    scrollApi.scrollTo(hash, { offset, duration: 1.25 });
  },

  backToTop() {
    scrollApi.scrollTo(0, { duration: 1.4 });
  },

  /** Pause scrolling (while a modal or the mobile sheet is open). */
  stop() {
    instance?.stop();
  },

  /** Resume scrolling. */
  start() {
    instance?.start();
  },
};

export type ScrollApi = typeof scrollApi;
