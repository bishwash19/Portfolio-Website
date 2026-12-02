"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

type Mode = "default" | "link" | "view" | "hidden";

/**
 * A small dot that follows the pointer on desktop, grows over interactive
 * elements, and turns into a labelled disc over project rows.
 * Only mounts for fine pointers without a reduced-motion preference.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasFinePointer() || prefersReducedMotion()) return;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!dot || !label) return;

    const html = document.documentElement;
    html.classList.add("has-cursor");

    const xTo = gsap.quickTo(dot, "x", { duration: 0.18, ease: "power3.out" });
    const yTo = gsap.quickTo(dot, "y", { duration: 0.18, ease: "power3.out" });
    const lxTo = gsap.quickTo(label, "x", { duration: 0.35, ease: "power3.out" });
    const lyTo = gsap.quickTo(label, "y", { duration: 0.35, ease: "power3.out" });

    let mode: Mode = "default";
    let shown = false;

    const apply = (next: Mode, text?: string) => {
      if (next === mode && next !== "view") return;
      mode = next;
      if (next === "view") {
        label.textContent = text ?? "View";
        gsap.to(dot, { scale: 0, duration: 0.3, ease: "power3.out" });
        gsap.to(label, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "expo.out" });
        return;
      }
      gsap.to(label, { scale: 0.4, autoAlpha: 0, duration: 0.35, ease: "power3.out" });
      gsap.to(dot, {
        scale: next === "link" ? 3 : next === "hidden" ? 0 : 1,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      lxTo(e.clientX);
      lyTo(e.clientY);
      if (!shown) {
        shown = true;
        gsap.to(dot, { autoAlpha: 1, duration: 0.3 });
      }
    };

    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const el = target.closest<HTMLElement>("[data-cursor], a, button, input, textarea, select, label");
      if (!el) {
        apply("default");
        return;
      }
      const kind = el.dataset.cursor;
      if (kind === "view") apply("view", el.dataset.cursorLabel);
      else if (kind === "hidden" || el.matches("input, textarea, select")) apply("hidden");
      else apply("link");
    };

    const leaveWindow = () => {
      shown = false;
      gsap.to([dot, label], { autoAlpha: 0, duration: 0.3 });
    };
    const enterWindow = () => {
      if (mode !== "hidden") gsap.to(dot, { autoAlpha: 1, duration: 0.3 });
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("mouseleave", leaveWindow);
    document.documentElement.addEventListener("mouseenter", enterWindow);

    return () => {
      html.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("mouseleave", leaveWindow);
      document.documentElement.removeEventListener("mouseenter", enterWindow);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 mix-blend-difference"
      />
      <div
        ref={labelRef}
        aria-hidden="true"
        className="t-ui pointer-events-none fixed left-0 top-0 z-[120] grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 scale-[0.4] place-items-center rounded-full bg-blue text-light opacity-0"
      />
    </>
  );
}
