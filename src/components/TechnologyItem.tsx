import Image from "next/image";
import type { Skill } from "@/data/skills";

type Props = { skill: Skill; duplicate?: boolean };

/** One logo in a drifting technology row. Name sits under the mark; context appears on hover. */
export function TechnologyItem({ skill, duplicate = false }: Props) {
  return (
    <li
      className="group relative flex w-28 shrink-0 flex-col items-center gap-3 py-6 md:w-32"
      data-cursor="link"
      data-dup={duplicate ? "" : undefined}
      aria-hidden={duplicate || undefined}
    >
      <Image
        src={`/tech/${skill.icon}.svg`}
        alt={duplicate ? "" : `${skill.name} logo`}
        width={44}
        height={44}
        className="h-11 w-11 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-1 group-hover:scale-110 md:h-12 md:w-12"
      />
      <span className="t-ui fs-xs text-dark transition-colors duration-500 group-hover:text-blue">{skill.name}</span>
      {!duplicate ? <span className="sr-only">, {skill.note}</span> : null}
      <span
        aria-hidden="true"
        className="t-meta pointer-events-none absolute -bottom-1 left-1/2 hidden -translate-x-1/2 whitespace-nowrap fs-xs text-dark-muted opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:block"
      >
        {skill.note}
      </span>
    </li>
  );
}
