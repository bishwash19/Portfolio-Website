import type Lenis from "lenis";
import { prefersReducedMotion } from "./motion";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

/** Scroll to an in-page hash, using Lenis when it is active and native scrolling otherwise. */
export function scrollToHash(hash: string, offset = 0) {
  if (typeof document === "undefined") return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;

  if (lenisInstance) {
    // force: the menu may still have Lenis stopped when a menu link is clicked.
    lenisInstance.scrollTo(target, { offset, duration: 1.4, force: true });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  // Keep the URL and keyboard focus in sync with where the user landed.
  window.history.replaceState(null, "", hash);
  target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}
