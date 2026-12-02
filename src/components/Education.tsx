import Image from "next/image";
import { education } from "@/data/education";
import { SectionHeading } from "./SectionHeading";

export function Education({ index = "05" }: { index?: string }) {
  return (
    <section id="education" className="section-y scroll-mt-24 border-t border-line">
      <div className="container-x">
        <SectionHeading index={index} eyebrow="Education" title="Education" size="md" />
      </div>

      <ul className="mt-8 border-t border-line md:mt-10">
        {education.map((item) => (
          <li
            key={item.institution}
            className="container-x grid items-center gap-x-8 gap-y-6 border-b border-line py-10 md:grid-cols-12 md:py-14"
          >
            <div className="t-eyebrow text-dark-muted md:col-span-2">{item.period}</div>

            <div className="md:col-span-7">
              <h3 className="t-item">{item.degree}</h3>
              <p className="t-body-lg mt-3 text-dark">{item.institution}</p>
              <p className="t-meta mt-2 text-dark-muted">{item.location}</p>
              <p className="t-eyebrow mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-dark-muted">
                <span>{item.status}</span>
                {item.detail ? (
                  <>
                    <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
                    <span>{item.detail}</span>
                  </>
                ) : null}
              </p>
            </div>

            {item.logo ? (
              <div className="md:col-span-3 md:justify-self-end">
                <Image src={item.logo} alt={item.logoAlt ?? ""} width={536} height={536} className="h-28 w-28 md:h-36 md:w-36" />
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
