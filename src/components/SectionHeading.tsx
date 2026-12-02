import type { ReactNode } from "react";
import { TextReveal } from "./TextReveal";

type Props = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  /** Optional Cormorant italic line under the title. */
  accent?: ReactNode;
  /** lg: full editorial headline. md: quieter statement. sm: compact label-sized heading. */
  size?: "lg" | "md" | "sm";
  className?: string;
};

const titleClass = {
  lg: "t-section mt-5",
  md: "t-statement mt-4",
  sm: "t-sub mt-3",
};

export function SectionHeading({ index, eyebrow, title, accent, size = "lg", className }: Props) {
  return (
    <div className={className}>
      <p className="t-eyebrow flex items-center gap-4 text-dark-muted">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span>{eyebrow}</span>
      </p>
      {size === "lg" ? (
        <TextReveal as="h2" className={titleClass[size]}>
          {title}
        </TextReveal>
      ) : (
        <h2 className={titleClass[size]}>{title}</h2>
      )}
      {accent ? (
        <p className={`${size === "lg" ? "t-serif" : "t-serif-sm"} mt-4 max-w-3xl text-dark-muted`}>{accent}</p>
      ) : null}
    </div>
  );
}
