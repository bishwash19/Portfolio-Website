import { skillCategories, type Skill } from "@/data/skills";
import { SectionHeading } from "./SectionHeading";
import { TechnologyItem } from "./TechnologyItem";

/** Repeat a short list until it can fill a wide row, then double it for a seamless loop. */
function buildTrack(items: Skill[], minCount = 10) {
  const base: Skill[] = [];
  while (base.length < minCount) base.push(...items);
  return { base, track: [...base, ...base] };
}

export function Skills({ index = "03" }: { index?: string }) {
  return (
    <section id="skills" className="section-y scroll-mt-24 border-t border-line">
      <div className="container-x">
        <SectionHeading index={index} eyebrow="Toolkit" title="What I actually use" size="md" />
      </div>

      <div className="mt-8 flex flex-col border-t border-line md:mt-10">
        {skillCategories.map((category) => {
          const { base, track } = buildTrack(category.items);
          return (
            <div
              key={category.label}
              className="container-x grid items-center gap-x-8 border-b border-line md:grid-cols-12"
            >
              <h3 className="t-eyebrow pt-8 text-dark-muted md:col-span-3 md:pt-0">{category.label}</h3>
              <div className="marquee marquee-fade -mx-[clamp(1.25rem,5vw,5.5rem)] overflow-hidden md:col-span-9 md:mx-0">
                <ul className="marquee-track gap-4 md:gap-8" style={{ animationDuration: `${base.length * 4}s` }}>
                  {track.map((skill, i) => (
                    <TechnologyItem key={`${skill.name}-${i}`} skill={skill} duplicate={i >= category.items.length} />
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
