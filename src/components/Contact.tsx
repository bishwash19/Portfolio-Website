import { profile } from "@/data/profile";
import { TextReveal } from "./TextReveal";
import { PillLink } from "./PillLink";

export function Contact({ index = "07" }: { index?: string }) {
  return (
    <section id="contact" data-header-theme="light" className="container-x section-y scroll-mt-24 bg-dark text-light">
      <p className="t-eyebrow flex items-center gap-4 text-light/55">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-light/40" />
        <span>Contact</span>
      </p>

      <h2 className="t-hero mt-8">
        <TextReveal as="span" className="block">
          Let&rsquo;s talk.
        </TextReveal>
        <TextReveal as="span" className="t-serif-lg block normal-case tracking-normal text-mid" delay={0.1}>
          or just say namaste.
        </TextReveal>
      </h2>

      <div className="mt-10 flex flex-col gap-8 border-t border-line-light pt-8 md:flex-row md:items-center md:justify-between">
        <p className="t-body max-w-md text-light/65">{profile.contact.note}</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <PillLink href={`mailto:${profile.email}`} size="lg" className="pill-primary">
            {profile.email}
          </PillLink>
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" data-cursor="link" className="link-line t-ui text-light">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
