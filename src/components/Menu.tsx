"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { getLenis } from "@/lib/scroll";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";

type Props = {
  open: boolean;
  active: string;
  onNavigate: (href: string, label?: string) => void;
  onOpenTerminal: () => void;
  onClose: () => void;
};

/** Full-height menu panel that slides in from the right with a soft curved edge. */
export function Menu({ open, active, onNavigate, onOpenTerminal, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLButtonElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  useGSAP(
    () => {
      const panel = panelRef.current;
      const backdrop = backdropRef.current;
      const path = pathRef.current;
      if (!panel || !backdrop || !path) return;

      const reduce = prefersReducedMotion();
      const h = window.innerHeight;
      const curved = `M100 0 L100 ${h} Q-100 ${h / 2} 100 0 Z`;
      const flat = `M100 0 L100 ${h} Q100 ${h / 2} 100 0 Z`;
      path.setAttribute("d", flat);
      path.parentElement?.setAttribute("viewBox", `0 0 100 ${h}`);
      gsap.set(panel, { x: 0, xPercent: open ? 100 : 100, visibility: "visible" });

      const links = panel.querySelectorAll<HTMLElement>("[data-menu-item]");
      const items = panel.querySelectorAll<HTMLElement>("[data-menu-meta]");

      if (open) {
        gsap.set(panel, { pointerEvents: "auto" });
        gsap.set(backdrop, { pointerEvents: "auto" });
        const tl = gsap.timeline();
        tl.to(backdrop, { autoAlpha: 1, duration: reduce ? 0 : 0.5 }, 0);
        tl.to(panel, { xPercent: 0, x: 0, duration: reduce ? 0 : 0.9, ease: "power4.inOut" }, 0);
        tl.fromTo(
          path,
          { attr: { d: curved } },
          { attr: { d: flat }, duration: reduce ? 0 : 0.9, ease: "power4.inOut" },
          0,
        );
        tl.fromTo(
          links,
          { xPercent: reduce ? 0 : 30, autoAlpha: 0 },
          { xPercent: 0, autoAlpha: 1, duration: reduce ? 0 : 0.8, stagger: reduce ? 0 : 0.06, ease: "expo.out" },
          reduce ? 0 : 0.35,
        );
        tl.fromTo(
          items,
          { autoAlpha: 0, y: reduce ? 0 : 10 },
          { autoAlpha: 1, y: 0, duration: reduce ? 0 : 0.6, stagger: 0.04, ease: "expo.out" },
          reduce ? 0 : 0.6,
        );
        getLenis()?.stop();
        document.documentElement.classList.add("menu-open");
      } else {
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(panel, { pointerEvents: "none" });
            gsap.set(backdrop, { pointerEvents: "none" });
          },
        });
        tl.to(backdrop, { autoAlpha: 0, duration: reduce ? 0 : 0.5 }, 0);
        tl.to(panel, { xPercent: 100, x: 0, duration: reduce ? 0 : 0.8, ease: "power4.inOut" }, 0);
        tl.to(path, { attr: { d: curved }, duration: reduce ? 0 : 0.8, ease: "power4.inOut" }, 0);
        tl.to(links, { autoAlpha: 0, duration: reduce ? 0 : 0.3 }, 0);
        tl.to(items, { autoAlpha: 0, duration: reduce ? 0 : 0.3 }, 0);
        getLenis()?.start();
        document.documentElement.classList.remove("menu-open");
      }
    },
    { dependencies: [open], scope: panelRef },
  );

  // Move focus into the menu when it opens; restore it when it closes.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const t = window.setTimeout(() => firstLinkRef.current?.focus(), 400);
      return () => window.clearTimeout(t);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      document.querySelector<HTMLElement>('[aria-controls="site-menu"]')?.focus();
    }
  }, [open]);

  return (
    <>
      <button
        ref={backdropRef}
        type="button"
        tabIndex={-1}
        aria-label="Close menu"
        onClick={onClose}
        className="pointer-events-none fixed inset-0 z-[80] bg-dark/25 opacity-0"
      />
      <div
        ref={panelRef}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!open}
        data-lenis-prevent=""
        className="pointer-events-none invisible fixed inset-y-0 right-0 z-[85] flex w-[min(100vw,30rem)] flex-col justify-between overflow-y-auto bg-dark px-[clamp(1.5rem,6vw,4rem)] pb-10 pt-28 text-light"
      >
        <svg
          aria-hidden="true"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-[-99px] top-0 hidden h-full w-[100px] md:block"
        >
          <path ref={pathRef} fill="var(--color-dark)" />
        </svg>

        <nav aria-label="Menu">
          <p data-menu-meta className="t-eyebrow border-b border-line-light pb-5 text-light/50">
            Navigation
          </p>
          <ul className="mt-8 flex flex-col gap-1">
            {navigation.map((item, i) => (
              <li key={item.href} data-menu-item className="opacity-0">
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.href, item.label);
                  }}
                  aria-current={active === item.href ? "page" : undefined}
                  data-cursor="link"
                  className="group flex items-center gap-5 py-3 t-menu"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full bg-blue transition-transform duration-500 ease-[var(--ease-expo)] ${
                      active === item.href ? "scale-100" : "scale-0 group-hover:scale-100"
                    }`}
                  />
                  <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
            <li data-menu-item className="mt-4 border-t border-line-light pt-6 opacity-0">
              <button
                type="button"
                onClick={onOpenTerminal}
                data-cursor="link"
                className="group flex items-center gap-5 py-2 font-mono fs-base text-light"
              >
                <span aria-hidden="true" className="text-blue">&gt;_</span>
                <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                  open the terminal
                </span>
              </button>
            </li>
          </ul>
        </nav>

        <div className="mt-16">
          <p data-menu-meta className="t-eyebrow text-light/50">
            Socials
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            {profile.socials.map((s) => (
              <li key={s.label} data-menu-meta>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="link-line t-ui"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li data-menu-meta>
              <a href={`mailto:${profile.email}`} data-cursor="link" className="link-line t-ui">
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
