"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";

type Props = {
  children: ReactNode;
  /** How far the element follows the pointer, as a fraction of the pointer offset. */
  strength?: number;
  className?: string;
};

/** Wraps a single element and lets it lean toward the pointer while hovered. */
export function Magnetic({ children, strength = 0.35, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = ref.current;
      if (!wrapper || !hasFinePointer() || prefersReducedMotion()) return;
      const target = wrapper.firstElementChild as HTMLElement | null;
      if (!target) return;

      const xTo = gsap.quickTo(target, "x", { duration: 0.8, ease: "elastic.out(1, 0.45)" });
      const yTo = gsap.quickTo(target, "y", { duration: 0.8, ease: "elastic.out(1, 0.45)" });

      const move = (e: PointerEvent) => {
        const r = wrapper.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };

      wrapper.addEventListener("pointermove", move);
      wrapper.addEventListener("pointerleave", leave);
      return () => {
        wrapper.removeEventListener("pointermove", move);
        wrapper.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className ?? "inline-block"}>
      {children}
    </div>
  );
}
