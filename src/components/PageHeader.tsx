import type { ReactNode } from "react";
import { TextReveal } from "./TextReveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  /** Cormorant italic line under the title. */
  accent?: ReactNode;
  /** Dark surface with light text (used by the contact page). */
  tone?: "light" | "dark";
};

/** Opening block for a sub-page: eyebrow, oversized title, optional italic line. */
export function PageHeader({ eyebrow, title, accent, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <section
      data-header-theme={dark ? "light" : "dark"}
      className={`container-x flex min-h-[52svh] flex-col justify-end pb-10 pt-36 md:min-h-[56svh] md:pb-12 ${
        dark ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      <p className={`t-eyebrow flex items-center gap-4 ${dark ? "text-light/55" : "text-dark-muted"}`}>
        <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-light/40" : "bg-line-strong"}`} />
        <span>{eyebrow}</span>
      </p>
      <TextReveal as="h1" className="t-hero mt-6" waitForIntro immediate delay={0.55}>
        {title}
      </TextReveal>
      {accent ? (
        <TextReveal
          as="p"
          className={`t-serif mt-6 max-w-3xl ${dark ? "text-mid" : "text-blue"}`}
          waitForIntro
          immediate
          delay={0.8}
        >
          {accent}
        </TextReveal>
      ) : null}
    </section>
  );
}
