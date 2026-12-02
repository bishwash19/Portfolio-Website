"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { useIntro } from "@/components/providers/IntroProvider";
import { usePageNav } from "@/components/providers/TransitionProvider";
import { Magnetic } from "./Magnetic";
import { Menu } from "./Menu";
import { TerminalOverlay } from "./Terminal";

type Theme = "dark" | "light";

export function Header() {
  const { done } = useIntro();
  const { go } = usePageNav();
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  // Text colour follows the surface underneath: light on the photo and dark sections, dark elsewhere.
  const [theme, setTheme] = useState<Theme>("dark");

  useGSAP(
    () => {
      if (!done || !headerRef.current) return;
      gsap.fromTo(
        headerRef.current,
        { autoAlpha: 0, y: prefersReducedMotion() ? 0 : -12 },
        { autoAlpha: 1, y: 0, duration: 1, delay: 0.4, ease: "expo.out" },
      );
    },
    { dependencies: [done] },
  );

  // The header scrolls away with the page; past the first screen the round menu button takes over.
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: () => `${window.innerHeight * 0.6}px top`,
      onEnter: () => setCompact(true),
      onLeaveBack: () => setCompact(false),
    });
    return () => trigger.kill();
  }, [pathname]);

  // Watch every surface that declares a header theme; the one under the header wins.
  useEffect(() => {
    let triggers: ScrollTrigger[] = [];
    const id = window.setTimeout(() => {
      setTheme("dark");
      const surfaces = document.querySelectorAll<HTMLElement>("[data-header-theme]");
      triggers = Array.from(surfaces).map((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 48px",
          end: "bottom 48px",
          onToggle: (self) => {
            if (self.isActive) setTheme(el.dataset.headerTheme === "light" ? "light" : "dark");
            else setTheme("dark");
          },
        }),
      );
      ScrollTrigger.refresh();
      const active = triggers.find((t) => t.isActive);
      if (active) setTheme((active.trigger as HTMLElement).dataset.headerTheme === "light" ? "light" : "dark");
    }, 120);
    return () => {
      window.clearTimeout(id);
      triggers.forEach((t) => t.kill());
    };
  }, [pathname]);

  useGSAP(
    () => {
      const btn = buttonRef.current;
      if (!btn) return;
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      const show = !desktop || compact || menuOpen;
      gsap.to(btn, {
        scale: show ? 1 : 0,
        autoAlpha: show ? 1 : 0,
        duration: prefersReducedMotion() ? 0 : 0.5,
        ease: "expo.out",
        overwrite: true,
      });
    },
    { dependencies: [compact, menuOpen] },
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openTerminal = () => {
    setMenuOpen(false);
    setTerminalOpen(true);
  };

  const navigate = (href: string, label?: string) => {
    setMenuOpen(false);
    window.setTimeout(() => go(href, label), 60);
  };

  const tone = theme === "light" ? "text-light" : "text-dark";

  return (
    <>
      <header
        ref={headerRef}
        className={`container-x pointer-events-none absolute inset-x-0 top-0 z-[70] flex items-center justify-between py-6 opacity-0 transition-colors duration-500 md:py-8 ${tone}`}
      >
        <Link
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate("/", "Home");
          }}
          data-cursor="link"
          className="t-ui pointer-events-auto group flex items-center gap-2"
          aria-label={`${profile.name}, home`}
        >
          <span aria-hidden="true" className="fs-xs">
            ©
          </span>
          {/* Both lines stay in flow so the mask is as wide as the longer one. */}
          <span className="block h-[1em] overflow-hidden">
            <span className="block whitespace-nowrap transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full">
              {profile.name}
            </span>
            <span
              aria-hidden="true"
              className="block whitespace-nowrap transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-full"
            >
              {profile.headerTagline}
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className={`pointer-events-auto hidden items-center gap-9 transition-all duration-500 ease-[var(--ease-expo)] md:flex ${
            compact ? "pointer-events-none -translate-y-3 opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {navigation.map((item) => (
            <Magnetic key={item.href} strength={0.3}>
              <Link
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(item.href, item.label);
                }}
                aria-current={pathname === item.href ? "page" : undefined}
                data-cursor="link"
                className="nav-link t-ui relative block px-1 py-2"
              >
                {item.label}
                <span aria-hidden="true" className="nav-dot" />
              </Link>
            </Magnetic>
          ))}
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={openTerminal}
              data-terminal-trigger=""
              data-cursor="link"
              aria-haspopup="dialog"
              aria-expanded={terminalOpen}
              className="nav-link t-ui relative block px-1 py-2 font-mono fs-xs"
            >
              <span aria-hidden="true" className="text-blue">&gt;_ </span>terminal
              <span aria-hidden="true" className="nav-dot" />
            </button>
          </Magnetic>
        </nav>
      </header>

      <div
        ref={buttonRef}
        className="fixed right-[clamp(1rem,3vw,2.5rem)] top-[clamp(1rem,3vw,2.5rem)] z-[90] scale-0 opacity-0"
      >
        <Magnetic strength={0.4}>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-cursor="link"
            className={`grid h-16 w-16 place-items-center rounded-full text-light transition-colors duration-500 ease-[var(--ease-expo)] hover:bg-blue ${
              menuOpen ? "bg-blue" : "bg-dark"
            }`}
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 top-0 block h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)] ${
                  menuOpen ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-px w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)] ${
                  menuOpen ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </Magnetic>
      </div>

      <Menu
        open={menuOpen}
        active={pathname}
        onNavigate={navigate}
        onOpenTerminal={openTerminal}
        onClose={() => setMenuOpen(false)}
      />
      <TerminalOverlay open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
}
