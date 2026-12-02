"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import { hasFinePointer, prefersReducedMotion } from "@/lib/motion";
import { leadership } from "@/data/leadership";
import { SectionHeading } from "./SectionHeading";
import { withOrgName } from "./OrgName";

export function Leadership({ index = "04" }: { index?: string }) {
  return (
    <section id="leadership" className="section-y scroll-mt-24 bg-lightgray">
      <div className="container-x">
        <SectionHeading
          index={index}
          eyebrow="Leadership"
          title="Leadership"
          accent={withOrgName("President of the IEEE nec Student Branch. Before that, its WebMaster.")}
        />
      </div>

      <ul className="mt-10 border-t border-line md:mt-14">
        {leadership.map((role) => (
          <LeadershipRow key={`${role.role}-${role.period}`} role={role} />
        ))}
      </ul>
    </section>
  );
}

function LeadershipRow({ role }: { role: (typeof leadership)[number] }) {
  const rowRef = useRef<HTMLLIElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  // The logo leans toward the cursor while the row is hovered (desktop only).
  useGSAP(
    () => {
      const row = rowRef.current;
      const logo = logoRef.current;
      if (!row || !logo || !hasFinePointer() || prefersReducedMotion()) return;
      const xTo = gsap.quickTo(logo, "x", { duration: 0.9, ease: "power3.out" });
      const yTo = gsap.quickTo(logo, "y", { duration: 0.9, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = logo.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.12);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.12);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      row.addEventListener("pointermove", move);
      row.addEventListener("pointerleave", leave);
      return () => {
        row.removeEventListener("pointermove", move);
        row.removeEventListener("pointerleave", leave);
      };
    },
    { scope: rowRef },
  );

  const { pre, italic, post } = role.organizationParts;

  return (
    <li
      ref={rowRef}
      className="group container-x grid items-center gap-x-8 gap-y-6 border-b border-line py-10 transition-colors duration-700 ease-[var(--ease-expo)] hover:bg-light md:grid-cols-12 md:py-14"
    >
      <div className="t-eyebrow flex items-center gap-3 text-dark-muted md:col-span-2">
        {role.current ? <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-blue" /> : null}
        <span>{role.period}</span>
      </div>

      <div className="md:col-span-7">
        <h3 className="t-item">
          {role.role}
          <span className="block text-dark-muted transition-colors duration-700 group-hover:text-dark">
            <span className="uppercase">{pre}</span>
            <em className="font-serif text-[1.18em] normal-case italic tracking-normal [font-weight:inherit]">{italic}</em>
            <span className="uppercase">{post}</span>
          </span>
        </h3>
        <p className="t-meta mt-4 text-dark-muted">{role.institution}</p>
        {role.points.length ? (
          <ul className="mt-6 flex max-w-2xl flex-col gap-3 border-t border-line pt-6">
            {role.points.map((p) => (
              <li key={p.slice(0, 32)} className="t-body flex gap-4 text-dark-muted">
                <span aria-hidden="true" className="mt-[0.85em] h-px w-4 shrink-0 bg-line-strong" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="md:col-span-3 md:justify-self-end">
        <div ref={logoRef} className="will-change-transform">
          <Image
            src={role.logo}
            alt={role.logoAlt}
            width={200}
            height={200}
            className={`h-24 w-24 rounded-full md:h-32 md:w-32 ${
              role.current
                ? ""
                : "opacity-60 grayscale transition-all duration-700 group-hover:opacity-100 group-hover:grayscale-0"
            }`}
          />
        </div>
      </div>
    </li>
  );
}
