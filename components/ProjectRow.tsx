import "../styles/light/project-row.css";
import "../styles/dark/project-row.css";
// The per-project accent tokens (.case--{slug}) live in the case-variant
// sheets; importing them here lets work rows on /work and the home page
// echo each case study's identity (Tidal / Ledger / Atelier / Console).
import "../styles/light/case-variants.css";
import "../styles/dark/case-variants.css";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectArtifact } from "./artifacts/ProjectArtifact";
import type { Project } from "@/lib/projects";

type ProjectRowProps = {
  project: Project;
  reverse?: boolean;
  headingLevel?: "h2" | "h3";
};

export function ProjectRow({ project, reverse = false, headingLevel = "h3" }: ProjectRowProps) {
  const Heading = headingLevel;

  return (
    <article className={`project-row case--${project.slug}${reverse ? " project-row--reverse" : ""}`}>
      <div className="project-row__artifact">
        <ProjectArtifact slug={project.slug} alt={project.artifactAlt} />
      </div>

      <div className="project-row__copy">
        <div className="project-row__meta">
          <span>
            {project.index} / {project.client}
          </span>
          <span>
            {project.sector} · {project.year}
          </span>
        </div>

        <Heading className="project-row__title">
          <Link href={`/work/${project.slug}`} className="project-row__link">
            {project.title}
          </Link>
        </Heading>

        <p className="project-row__summary">{project.summary}</p>

        <dl className="project-row__metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>

        <ul className="project-row__tags" aria-label="Services">
          {project.services.slice(0, 3).map((service) => (
            <li key={service} className="tag">
              {service}
            </li>
          ))}
          {project.timeline ? <li className="tag tag--plain">{project.timeline}</li> : null}
        </ul>

        <span className="text-link project-row__cta" aria-hidden="true">
          Read the case study
          <ArrowUpRight size={15} strokeWidth={2} />
        </span>
      </div>
    </article>
  );
}
