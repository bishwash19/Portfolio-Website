"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { SectionHeading } from "./SectionHeading";
import { ProjectItem } from "./ProjectItem";
import { ProjectPreview } from "./ProjectPreview";

export function Projects({ index = "02" }: { index?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section id="work" className="section-y scroll-mt-24 bg-lightgray">
      <div className="container-x">
        <SectionHeading index={index} eyebrow="Work" title="Work" accent="One shipped with a team. One still in progress." />
      </div>

      <ul className="mt-10 border-t border-line md:mt-14">
        {projects.map((project, i) => (
          <ProjectItem
            key={project.slug}
            project={project}
            expanded={expanded === project.slug}
            dimmed={hovered !== null && hovered !== i}
            onToggle={() => setExpanded((cur) => (cur === project.slug ? null : project.slug))}
            onHover={(over) => setHovered(over ? i : null)}
          />
        ))}
      </ul>

      {/* The floating preview steps aside once a project is open inline. */}
      <ProjectPreview active={hovered !== null && projects[hovered].slug === expanded ? null : hovered} />
    </section>
  );
}
