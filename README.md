# Bishwash Kafle — Portfolio

Personal portfolio for Bishwash Kafle: Computer Science & Engineering student at
Nepal Engineering College (2023 batch), full-stack developer, AI/ML researcher and
President of the IEEE nec Student Branch.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 (design tokens live in `src/app/globals.css`; palette: white canvas, light gray #E9EAEB sections, charcoal #1C1D20 / #141517 surfaces, blue #455CE9 accent)
- GSAP 3 (ScrollTrigger, SplitText) for all motion
- Lenis for smooth scrolling on desktop pointers only (native scrolling on touch and reduced-motion)
- Fonts via `next/font/google`: Libre Franklin (display), Cormorant Garamond italic (accent), Palanquin (body)

## Run

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` produces the production build,
`npm run lint` and `npm run typecheck` run ESLint and TypeScript.

Set `NEXT_PUBLIC_SITE_URL` to the deployed origin so Open Graph, sitemap and
canonical URLs point at the right domain.

## Editing content

All copy and facts come from the CV and live in `src/data/`:

| File | Contents |
| --- | --- |
| `profile.ts` | name, contact, socials, hero and about copy |
| `projects.ts` | project list (add `href` to link a project) |
| `skills.ts` | skill categories; icons are files in `public/tech/` |
| `leadership.ts` | IEEE nec Student Branch roles |
| `education.ts` | degrees and schools |
| `achievements.ts` | awards, certifications |
| `navigation.ts` | header / menu / footer links |
| `greetings.ts` | preloader greetings |

Logos are in `public/logos/` (`ieee-nec.svg`, `nec.svg`). Technology marks in
`public/tech/` come from the `devicon` package.

## Structure

```
src/
  app/            layout, page, globals.css, metadata routes (icon, OG image, sitemap, robots)
  components/     one component per section + primitives (Magnetic, Reveal, TextReveal, PillLink)
  components/providers/  IntroProvider (preloader state), SmoothScroll (Lenis)
  data/           CV-derived content
  hooks/          media-query hooks
  lib/            gsap registration, motion helpers, scroll helpers
```

## Terminal

`src/lib/terminal.ts` defines the commands (`help`, `whoami`, `about`, `education`,
`experience`, `leadership`, `ieee`, `projects`, `skills`, `stack`, `contact`, `socials`,
`resume`, `awards`, `neofetch`, `date`, `clear`, plus `ls`, `pwd`, `echo` and a few
easter eggs). Every command reads from `src/data/`, so updating a data file updates both
the page and the terminal. `resume` opens `public/Bishwash-Kafle-CV.pdf`; replace that
file when the CV changes. `src/components/Terminal.tsx` handles input, Tab completion,
Up/Down history and Ctrl+L.

## Behaviour notes

- The greeting preloader plays once per browser session (`sessionStorage`), and is
  reduced to a quick fade when `prefers-reduced-motion` is set.
- The custom cursor, magnetic elements and the floating project preview only mount
  on devices with a fine pointer and no reduced-motion preference.
- Every section is keyboard reachable; the menu traps Escape to close and restores focus.
