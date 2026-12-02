"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { profile } from "@/data/profile";
import { useIntro } from "@/components/providers/IntroProvider";

// Two identical halves so the -50% marquee loop is seamless.
const nameTrack = Array.from({ length: 6 }, () => `${profile.name} —`);

export function Hero() {
  const { done } = useIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Entrance after the preloader: photo settles, pill slides in, copy and name rise.
  useGSAP(
    () => {
      if (!done || !sectionRef.current) return;
      const reduce = prefersReducedMotion();
      const q = gsap.utils.selector(sectionRef);
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.fromTo(q("[data-hero-photo]"), { scale: reduce ? 1 : 1.08 }, { scale: 1, duration: 1.8 }, 0);
      tl.fromTo(
        q("[data-hero-pill]"),
        { xPercent: reduce ? 0 : -100, autoAlpha: reduce ? 0 : 1 },
        { xPercent: 0, autoAlpha: 1, duration: 1.2 },
        0.4,
      );
      tl.fromTo(
        q("[data-hero-arrow]"),
        { autoAlpha: 0, x: reduce ? 0 : -16, y: reduce ? 0 : -16 },
        { autoAlpha: 1, x: 0, y: 0, duration: 1.1 },
        0.6,
      );
      tl.fromTo(
        q("[data-hero-copy] > *"),
        { autoAlpha: 0, y: reduce ? 0 : 20 },
        { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 },
        0.5,
      );
      tl.fromTo(
        q("[data-hero-marquee]"),
        { autoAlpha: 0, y: reduce ? 0 : 40 },
        { autoAlpha: 1, y: 0, duration: 1.3 },
        0.3,
      );
    },
    { dependencies: [done], scope: sectionRef },
  );

  // Name loop: constant drift that reverses with scroll direction, plus a
  // scroll-linked horizontal shift and a slower-moving photo (parallax).
  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!done || !section || !track || prefersReducedMotion()) return;

      // The loop lives on the inner track; the scroll shift is folded into the same
      // transform so the strip never leaves a gap at the edge of the viewport.
      let xPercent = 0;
      let direction = -1;
      const scroll = { shift: 0 };
      const tick = (_t: number, deltaMs: number) => {
        if (xPercent <= -50) xPercent = 0;
        else if (xPercent > 0) xPercent = -50;
        gsap.set(track, { xPercent, x: scroll.shift });
        xPercent += (2.4 * direction * Math.min(deltaMs, 50)) / 1000;
      };
      gsap.ticker.add(tick);

      const shift = gsap.to(scroll, {
        shift: -160,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.4,
          onUpdate: (self) => {
            direction = self.direction === 1 ? -1 : 1;
          },
        },
      });
      const photo = gsap.to(section.querySelector("[data-hero-photo]"), {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
      const copy = gsap.to(section.querySelectorAll("[data-hero-copy], [data-hero-arrow]"), {
        y: -80,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
      });
      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tick);
        [shift, photo, copy].forEach((tw) => {
          tw.scrollTrigger?.kill();
          tw.kill();
        });
      };
    },
    { dependencies: [done], scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Introduction"
      data-header-theme="light"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-lightgray text-light"
    >
      <h1 className="sr-only">{profile.name}</h1>

      {/* Portrait placeholder: flat gray backdrop until the final photo is supplied. */}
      <div data-hero-photo className="absolute inset-0 bg-mid will-change-transform" />

      <DownRightArrow
        data-hero-arrow
        data-reveal=""
        className="absolute left-[46%] top-[44%] z-10 hidden h-9 w-9 md:block lg:left-[47%]"
      />

      <div className="container-x relative flex flex-1 flex-col justify-end pt-32">
        <div className="grid items-end gap-10 md:grid-cols-12 md:gap-8">
          <div className="-ml-[clamp(1.25rem,5vw,5.5rem)] md:col-span-5">
            <div
              data-hero-pill
              data-reveal=""
              className="inline-flex items-center gap-6 rounded-r-full bg-dark py-3 pl-[clamp(1.25rem,5vw,5.5rem)] pr-3 text-light"
            >
              <p className="t-ui leading-snug">
                <span className="mb-1 block fs-xs uppercase tracking-[0.18em] text-light/55">Based in</span>
                {profile.location}
              </p>
              <span aria-hidden="true" className="digital-ball relative block h-14 w-14 shrink-0 rounded-full bg-dark-2">
                <span className="globe">
                  <span className="globe-wrap">
                    <span className="circle" />
                    <span className="circle" />
                    <span className="circle" />
                    <span className="circle-hor" />
                    <span className="circle-hor-middle" />
                  </span>
                </span>
              </span>
            </div>
          </div>

          <div data-hero-copy className="md:col-span-5 md:col-start-8">
            {/* On phones the arrow sits above the text; on wider screens it floats beside the face. */}
            <DownRightArrow data-reveal="" className="mb-6 h-7 w-7 md:hidden" />
            <p data-reveal="" className="t-item max-w-lg font-medium">
              {profile.role}
            </p>
          </div>
        </div>
      </div>

      <div
        data-hero-marquee
        data-reveal=""
        aria-hidden="true"
        className="relative mt-10 overflow-hidden border-t border-line-light pb-4 pt-2 md:mt-16"
      >
        <div ref={trackRef} className="t-hero flex w-max whitespace-nowrap normal-case will-change-transform">
          {nameTrack.map((t, i) => (
            <span key={i} className="pr-[0.3em]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function DownRightArrow({ className, ...rest }: { className?: string; [key: `data-${string}`]: string }) {
  return (
    <svg
      {...rest}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 6l12 12" />
      <path d="M18 8v10H8" />
    </svg>
  );
}
