import { achievements } from "@/data/achievements";
import { SectionHeading } from "./SectionHeading";

export function Achievements({ index = "06" }: { index?: string }) {
  return (
    <section id="recognition" className="section-y scroll-mt-24 bg-gray">
      <div className="container-x">
        <SectionHeading index={index} eyebrow="Recognition" title="Awards and certificates" size="sm" />

        <ol className="mt-8 border-t border-line md:mt-10">
          {achievements.map((a) => (
            <li key={a.title} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-12 md:py-9">
              <p className="t-eyebrow text-dark-muted md:col-span-2">{a.kind}</p>
              <div className="md:col-span-6">
                <h3 className="t-sub">{a.title}</h3>
                {a.by ? <p className="t-meta mt-2 text-dark-muted">{a.by}</p> : null}
              </div>
              {a.description ? <p className="t-body text-dark-muted md:col-span-4">{a.description}</p> : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
