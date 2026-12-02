"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { INTRO_STORAGE_KEY, prefersReducedMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import { greetings } from "@/data/greetings";
import { useIntro } from "@/components/providers/IntroProvider";

/**
 * Greeting sequence shown once per session before the hero.
 * A warm light curtain that lifts with a soft curved edge to reveal the dark site.
 */
export function Preloader() {
  const { finish } = useIntro();
  const rootRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      const root = rootRef.current;
      const word = wordRef.current;
      const svg = svgRef.current;
      const path = pathRef.current;

      const release = () => {
        try {
          sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
        } catch {
          /* storage unavailable: the intro simply plays again next time */
        }
        html.classList.remove("intro-locked");
        getLenis()?.start();
        finish();
      };

      if (html.dataset.intro === "seen" || !root || !word || !svg || !path) {
        release();
        return;
      }

      if (prefersReducedMotion()) {
        word.textContent = greetings[greetings.length - 1];
        gsap.set(word, { autoAlpha: 1 });
        gsap.to(root, {
          autoAlpha: 0,
          duration: 0.4,
          delay: 0.5,
          onComplete: () => {
            root.style.display = "none";
            release();
          },
        });
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const curve = Math.min(320, h * 0.35);
      svg.setAttribute("viewBox", `0 0 ${w} ${h + curve}`);
      const bulged = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + curve} 0 ${h} Z`;
      const flat = `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} Z`;
      path.setAttribute("d", bulged);

      const tl = gsap.timeline({
        onComplete: () => {
          root.style.display = "none";
        },
      });

      tl.fromTo(word, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" });

      greetings.slice(1).forEach((g, i) => {
        tl.call(
          () => {
            word.textContent = g;
          },
          undefined,
          i === 0 ? "+=0.7" : "+=0.2",
        );
      });

      tl.to(word, { autoAlpha: 0, y: -12, duration: 0.4, ease: "power2.in" }, "+=0.7");
      tl.call(release);
      tl.to(root, { yPercent: -100, duration: 1, ease: "power4.inOut" }, "<");
      tl.to(path, { attr: { d: flat }, duration: 1, ease: "power4.inOut" }, "<0.08");
    },
    { scope: rootRef },
  );

  return (
    <div
      id="preloader"
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] grid place-items-center text-light"
    >
      <svg
        ref={svgRef}
        preserveAspectRatio="none"
        className="absolute left-0 top-0 h-[calc(100%+320px)] w-full"
        aria-hidden="true"
      >
        <path ref={pathRef} fill="var(--color-dark-2)" />
      </svg>
      <p className="relative z-10 flex items-center gap-4 t-loader">
        <span aria-hidden="true" className="h-[0.22em] w-[0.22em] rounded-full bg-blue" />
        <span
          ref={wordRef}
          className="opacity-0"
          style={{ fontFamily: "var(--font-libre), var(--font-palanquin), system-ui, sans-serif" }}
        >
          {greetings[0]}
        </span>
      </p>
    </div>
  );
}
