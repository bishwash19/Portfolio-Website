"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";

type Ctx = {
  /** Navigate to another page behind a curtain that carries the page name. */
  go: (href: string, label?: string) => void;
};

const TransitionContext = createContext<Ctx>({ go: () => {} });

const CURVE = 240;

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const pending = useRef<string | null>(null);
  const busy = useRef(false);
  const [label, setLabel] = useState("");
  // Control-point offsets for the top and bottom edges; 0 = flat, CURVE = full bulge.
  const edges = useRef({ top: 0, bottom: 0 });

  const draw = useCallback(() => {
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!path || !svg) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    svg.setAttribute("viewBox", `0 0 ${w} ${h + 2 * CURVE}`);
    const { top, bottom } = edges.current;
    path.setAttribute(
      "d",
      `M0 ${CURVE} Q${w / 2} ${CURVE - top} ${w} ${CURVE} L${w} ${h + CURVE} Q${w / 2} ${h + CURVE + bottom} 0 ${h + CURVE} Z`,
    );
  }, []);

  const go = useCallback(
    (href: string, lbl = "") => {
      if (busy.current) return;
      if (href === pathname) {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0, { duration: 1.2, force: true });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const overlay = overlayRef.current;
      const labelEl = labelRef.current;
      if (!overlay || !labelEl || prefersReducedMotion()) {
        router.push(href);
        return;
      }
      busy.current = true;
      pending.current = href;
      setLabel(lbl);
      getLenis()?.stop();

      edges.current = { top: CURVE, bottom: 0 };
      draw();
      gsap.set(overlay, { yPercent: 100, display: "block", pointerEvents: "auto" });
      gsap.set(labelEl, { autoAlpha: 0, y: 24 });

      const tl = gsap.timeline({ onComplete: () => router.push(href) });
      tl.to(overlay, { yPercent: 0, duration: 1, ease: "power3.inOut" }, 0);
      tl.to(edges.current, { top: 0, duration: 1, ease: "power3.inOut", onUpdate: draw }, 0.08);
      tl.to(labelEl, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" }, 0.5);
    },
    [draw, pathname, router],
  );

  // The new page has mounted: lift the curtain.
  useEffect(() => {
    if (pending.current !== pathname) return;
    pending.current = null;
    const overlay = overlayRef.current;
    const labelEl = labelRef.current;
    if (!overlay || !labelEl) return;

    window.scrollTo(0, 0);
    getLenis()?.scrollTo(0, { immediate: true, force: true });

    edges.current = { top: 0, bottom: CURVE };
    draw();
    const main = document.querySelector("main");
    if (main) gsap.set(main, { autoAlpha: 0 });
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlay, { display: "none", pointerEvents: "none" });
        getLenis()?.start();
        busy.current = false;
      },
    });
    tl.to(labelEl, { autoAlpha: 0, y: -16, duration: 0.4, ease: "power2.in" }, 0.3);
    if (main) tl.to(main, { autoAlpha: 1, duration: 0.8, ease: "power2.out" }, 0.45);
    tl.to(overlay, { yPercent: -100, duration: 1.05, ease: "power3.inOut" }, 0.4);
    tl.to(edges.current, { bottom: 0, duration: 1.05, ease: "power3.inOut", onUpdate: draw }, 0.5);
  }, [pathname, draw]);

  useEffect(() => {
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [draw]);

  const value = useMemo(() => ({ go }), [go]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[105] hidden text-light"
      >
        <svg
          ref={svgRef}
          preserveAspectRatio="none"
          className="absolute left-0 w-full"
          style={{ top: -CURVE, height: `calc(100% + ${2 * CURVE}px)` }}
        >
          <path ref={pathRef} fill="var(--color-dark-2)" />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <p ref={labelRef} className="t-loader flex items-center gap-4 whitespace-nowrap text-center opacity-0">
            <span aria-hidden="true" className="h-[0.22em] w-[0.22em] rounded-full bg-blue" />
            <span>{label}</span>
          </p>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageNav() {
  return useContext(TransitionContext);
}
