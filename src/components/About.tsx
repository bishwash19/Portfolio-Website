import { profile } from "@/data/profile";
import { TextReveal } from "./TextReveal";
import { withOrgName } from "./OrgName";

const facts = [
  { label: "Currently", value: "President, IEEE nec Student Branch" },
  { label: "Studying", value: "B.E. Computer Science & Engineering, Nepal Engineering College" },
  { label: "Based in", value: profile.location },
  { label: "Languages", value: profile.languages.map((l) => l.name).join(", ") },
];

export function About({ index = "01" }: { index?: string }) {
  return (
    <section id="about" className="container-x section-y scroll-mt-24">
      <p className="t-eyebrow flex items-center gap-4 text-dark-muted">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        <span>About</span>
      </p>

      <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <TextReveal as="h2" className="t-statement max-w-4xl">
            {profile.about.statement}
          </TextReveal>
          {profile.about.accent ? <p className="t-serif mt-6 max-w-2xl text-blue">{profile.about.accent}</p> : null}
        </div>

        <div className="flex flex-col gap-6 md:col-span-5 md:col-start-8 md:pt-3">
          {profile.about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="t-body text-dark-soft">
              {withOrgName(p)}
            </p>
          ))}
        </div>
      </div>

      <dl className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="t-eyebrow text-dark-muted">{f.label}</dt>
            <dd className="t-meta mt-3 text-dark">{withOrgName(f.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
