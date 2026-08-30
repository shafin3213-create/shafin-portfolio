import Link from "next/link";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import ProjectVisual from "./ProjectVisual";
import { projects } from "./data";

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M1 11L11 1M11 1H3M11 1V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

function ProjectCard({ project, i }) {
  return (
    <Reveal delay={(i % 2) * 0.1}>
      <Link href="/get-started" className="project-card" data-cursor aria-label={`${project.title} — ${project.category}`}>
        <ProjectVisual project={project} />
        <div className="project-card__info">
          <h3 className="project-card__title">
            {project.title}
            <span className="arr">
              <Arrow />
            </span>
          </h3>
          <div className="project-card__meta">
            {project.category}
            <span>{project.year}</span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function SelectedWorks({ limit, heading = true }) {
  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="selected-works" className="section-pad">
      <div className="container">
        {heading && (
          <SectionHeading
            index="04"
            title={
              <>
                Things I've <em>built</em>
              </>
            }
            sub="Websites, AI tools, creative media and academic work — a selection of what I've made or contributed to."
          />
        )}
        <div className="works-grid">
          {list.map((p, i) => (
            <ProjectCard key={p.id} project={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
