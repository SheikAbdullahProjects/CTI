/**
 * Imperative scroll API — uses the browser's own smooth scrolling.
 *
 * No scroll library runs on this site: native scrolling is the fastest and
 * cheapest option, and it works the same on low-end phones.
 */
export type ScrollTarget = number | HTMLElement | string;

export type ScrollOptions = { offset?: number; duration?: number };

function prefersReducedMotion() {
  return typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** True while an overlay (mobile sheet, case-study modal) holds the scroll lock. */
function isScrollLocked() {
  return document.documentElement.style.overflow === "hidden";
}

/** Absolute document-space Y for a target, accounting for the current scroll. */
function resolveTop(target: ScrollTarget, offset: number): number | null {
  if (typeof target === "number") return Math.max(0, target + offset);

  const element = target instanceof HTMLElement ? target : document.querySelector<HTMLElement>(target);
  if (!element) return null;

  return Math.max(0, element.getBoundingClientRect().top + window.scrollY + offset);
}

const LOCK_RETRY_MS = 80;
const LOCK_MAX_ATTEMPTS = 8;

function performScroll(target: ScrollTarget, options: ScrollOptions | undefined, attempt: number) {
  if (typeof document === "undefined") return;

  // Overlays lock the page with `overflow: hidden`; wait for the lock to clear
  // (e.g. when a click closes the mobile sheet and goes to a section).
  if (isScrollLocked() && attempt < LOCK_MAX_ATTEMPTS) {
    window.setTimeout(() => performScroll(target, options, attempt + 1), LOCK_RETRY_MS);
    return;
  }

  const top = resolveTop(target, options?.offset ?? 0);
  if (top === null) return;

  window.scrollTo({
    top,
    behavior: options?.duration === 0 || prefersReducedMotion() ? "auto" : "smooth",
  });
}

export const scrollApi = {
  scrollTo(target: ScrollTarget, options?: ScrollOptions) {
    performScroll(target, options, 0);
  },

  scrollToHash(hash: string, offset = -84) {
    scrollApi.scrollTo(hash, { offset });
  },

  backToTop() {
    scrollApi.scrollTo(0);
  },

  /** Kept for overlays that pause page scroll. Native scroll needs no pause. */
  stop() {},

  /** Kept for overlays that resume page scroll. */
  start() {},
};

export type ScrollApi = typeof scrollApi;
