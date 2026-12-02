"use client";

import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";
import { scrollToHash } from "@/lib/scroll";
import { usePageNav } from "@/components/providers/TransitionProvider";
import { LocalTime } from "./LocalTime";
import { Arrow } from "./Arrow";

export function Footer() {
  const year = new Date().getFullYear();
  const { go } = usePageNav();

  return (
    <footer data-header-theme="light" className="container-x bg-dark-2 pb-8 pt-12 text-light md:pt-16">
      <div className="grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5">
          <p className="font-display fs-md font-semibold tracking-tight">{profile.name}</p>
          <p className="t-serif-sm mt-2 text-mid">{profile.identity}</p>
          <a href={`mailto:${profile.email}`} data-cursor="link" className="link-line t-ui mt-6 inline-block">
            {profile.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="t-eyebrow text-light/50">Navigation</p>
          <ul className="mt-4 flex flex-col gap-2">
            {navigation.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={(e) => {
                    e.preventDefault();
                    go(n.href, n.label);
                  }}
                  data-cursor="link"
                  className="link-line t-ui"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="t-eyebrow text-light/50">Socials</p>
          <ul className="mt-4 flex flex-col gap-2">
            {profile.socials.map((s) => (
              <li key={s.label}>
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
          </ul>
        </div>
      </div>

      <div className="t-eyebrow mt-12 flex flex-col gap-4 border-t border-line-light pt-6 text-light/50 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between md:mt-16 [&>*]:whitespace-nowrap">
        <p>
          © {year} {profile.name}
        </p>
        <p className="flex items-center gap-3">
          <span>{profile.location}</span>
          <span aria-hidden="true" className="h-px w-4 bg-light/40" />
          <LocalTime />
        </p>
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            scrollToHash("#main");
          }}
          data-cursor="link"
          className="link-line inline-flex items-center gap-2"
        >
          Back to top <Arrow direction="up-right" className="-rotate-45" />
        </a>
      </div>
    </footer>
  );
}
