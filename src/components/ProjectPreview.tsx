"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { projects } from "@/data/projects";

type Props = { active: number | null };

/**
 * Typographic preview panel that trails the cursor while a project row is hovered.
 * There are no project screenshots in the CV, so each slide is set in type only.
 * Desktop-only: it never mounts its listeners on touch devices.
 */
export function ProjectPreview({ active }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !hasFinePointer() || prefersReducedMotion()) return;
    enabled.current = true;
    gsap.set(panel, { xPercent: -50, yPercent: -50, scale: 0 });
    const xTo = gsap.quickTo(panel, "left", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(panel, "top", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    const track = trackRef.current;
    if (!panel || !track || !enabled.current) return;
    if (active === null) {
      gsap.to(panel, { scale: 0, duration: 0.45, ease: "power3.in", overwrite: true });
      return;
    }
    gsap.to(panel, { scale: 1, duration: 0.5, ease: "expo.out", overwrite: true });
    gsap.to(track, { yPercent: -100 * active, duration: 0.6, ease: "expo.out" });
  }, [active]);

  return (
    <div ref={panelRef} aria-hidden="true" className="preview-panel">
      <div ref={trackRef} className="h-full w-full">
        {projects.map((p) => (
          <div
            key={p.slug}
            className="flex h-full w-full flex-col justify-between border border-line bg-light p-6 text-dark"
            style={{ aspectRatio: "4 / 3" }}
          >
            <div className="flex items-start justify-between">
              <span className="t-eyebrow opacity-60">{p.index}</span>
              <span className="t-eyebrow opacity-60">{p.status}</span>
            </div>
            <span className="t-serif-lg block leading-none text-blue">{p.monogram}</span>
            <div className="flex flex-col gap-1">
              <span className="t-ui">{p.shortTitle}</span>
              <span className="t-meta opacity-60">{p.technologies.slice(0, 4).join(" · ")}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
