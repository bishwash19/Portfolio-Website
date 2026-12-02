"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { prefersReducedMotion } from "@/lib/motion";
import type { Project } from "@/data/projects";
import { Arrow } from "./Arrow";

type Props = {
  project: Project;
  expanded: boolean;
  dimmed: boolean;
  onToggle: () => void;
  onHover: (over: boolean) => void;
};

export function ProjectItem({ project, expanded, dimmed, onToggle, onHover }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = `project-${project.slug}`;

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;
      const reduce = prefersReducedMotion();
      gsap.to(panel, {
        height: expanded ? "auto" : 0,
        duration: reduce ? 0 : 0.8,
        ease: "expo.inOut",
        onUpdate: () => ScrollTrigger.update(),
        onComplete: () => ScrollTrigger.refresh(),
      });
      gsap.to(panel.firstElementChild, {
        autoAlpha: expanded ? 1 : 0,
        y: expanded ? 0 : reduce ? 0 : 12,
        duration: reduce ? 0 : 0.6,
        delay: expanded && !reduce ? 0.25 : 0,
        ease: "expo.out",
      });
    },
    { dependencies: [expanded], scope: panelRef },
  );

  return (
    <li
      className={`border-b border-line transition-opacity duration-500 ease-[var(--ease-expo)] ${
        dimmed ? "opacity-40" : "opacity-100"
      }`}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(true)}
      onPointerLeave={() => onHover(false)}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-controls={panelId}
        data-cursor="view"
        data-cursor-label={expanded ? "Close" : "Open"}
        className="container-x group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-3 py-8 text-left md:grid-cols-[4rem_1fr_16rem_auto] md:items-center md:gap-x-8 md:py-12"
      >
        <span className="t-eyebrow text-dark-muted">{project.index}</span>

        <span className="t-item block transition-transform duration-500 ease-[var(--ease-expo)] md:group-hover:translate-x-3">
          {project.shortTitle}
        </span>

        <span className="col-span-2 col-start-2 flex flex-col gap-1 md:col-span-1 md:col-start-auto">
          <span className="t-meta text-dark-muted">{project.category}</span>
          <span className="t-eyebrow text-dark-muted">{project.status}</span>
        </span>

        <span
          aria-hidden="true"
          className={`hidden fs-md text-dark-muted transition-transform duration-500 ease-[var(--ease-expo)] md:block ${
            expanded ? "rotate-45" : "group-hover:-translate-y-1 group-hover:translate-x-1"
          }`}
        >
          <Arrow />
        </span>
      </button>

      <div id={panelId} ref={panelRef} className="h-0 overflow-hidden" aria-hidden={!expanded}>
        <div className="container-x grid gap-10 pb-12 opacity-0 md:grid-cols-12 md:gap-8 md:pb-16">
          <div className="md:col-span-5 md:col-start-2">
            <p className="t-body-lg text-dark">{project.summary}</p>
            <ul className="mt-6 flex flex-col gap-3 border-t border-line pt-6">
              {project.details.map((d) => (
                <li key={d.slice(0, 32)} className="t-body flex gap-4 text-dark-muted">
                  <span aria-hidden="true" className="mt-[0.85em] h-px w-4 shrink-0 bg-line-strong" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <dl className="flex flex-col gap-6 md:col-span-4 md:col-start-8">
            <div>
              <dt className="t-eyebrow text-dark-muted">Role</dt>
              <dd className="t-meta mt-2">{project.role}</dd>
            </div>
            <div>
              <dt className="t-eyebrow text-dark-muted">Built with</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="t-ui rounded-full border border-line-strong px-3 py-2 fs-xs text-dark">
                    {t}
                  </span>
                ))}
              </dd>
            </div>
            {project.href ? (
              <div>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="link-line t-ui inline-flex items-center gap-2"
                >
                  Visit project <Arrow />
                </a>
              </div>
            ) : null}
          </dl>
        </div>
      </div>
    </li>
  );
}
