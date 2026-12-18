import { useMemo, useState } from 'react';
import { content } from '../data/content.js';
import './Pages.css';

export default function ProjectsPage({ embedded = false }) {
  const [activeFilter, setActiveFilter] = useState(content.projects.allFilterLabel);
  const filters = useMemo(
    () => [content.projects.allFilterLabel, ...new Set(content.projects.items.flatMap((item) => item.tags))],
    []
  );
  const projects = content.projects.items.filter(
    (project) => activeFilter === content.projects.allFilterLabel || project.tags.includes(activeFilter)
  );

  return (
    <section className={embedded ? 'embedded-section' : 'page-container'}>
      {embedded ? <h2 className="section-heading">{content.projects.title}</h2> : <header className="page-header">
        <span className="page-kicker">{content.projects.kicker}</span>
        <h1 className="page-title">{content.projects.title}</h1>
        <p className="page-subtitle">{content.projects.subtitle}</p>
      </header>}
      <div className="filter-list" role="group" aria-label="Filter projects">
        {filters.map((filter) => (
          <button
            type="button"
            className={`filter-button${activeFilter === filter ? ' is-active' : ''}`}
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            key={filter}
          >
            {filter}
          </button>
        ))}
      </div>
      {projects.length ? (
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id} id={project.id} tabIndex={-1}>
              <div className="project-card__topline">
                <span>{String(index + 1).padStart(2, '0')}{!project.year.includes('[EDIT:') && ` / ${project.year}`}</span>
                <div className="tag-list">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
              <h2>{project.name}</h2>
              <p className="project-card__summary">
                <span className="sr-only">{content.projects.problemLabel}: </span>{project.problem}
              </p>
              <p className="project-card__outcome">
                <span>{content.projects.outcomeLabel}</span>{project.outcome}
              </p>
              {!project.role.includes('[EDIT:') && <p className="project-card__role">
                <span>{content.projects.roleLabel}</span>{project.role}
              </p>}
              {project.recognition && (
                <p className="project-card__role">
                  <span>{content.projects.recognitionLabel}</span>{project.recognition}
                </p>
              )}
              <ul className="tech-list" aria-label={content.projects.techLabel}>
                {project.stack.filter((item) => !item.includes('[EDIT:')).map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="project-card__links">
                <ProjectLink href={project.links.live} label={content.projects.liveLabel} />
                <ProjectLink href={project.links.repository} label={content.projects.repoLabel} />
              </div>
            </article>
          ))}
        </div>
      ) : <p className="empty-state">{content.projects.emptyMessage}</p>}
    </section>
  );
}

function ProjectLink({ href, label }) {
  if (!href || href.includes('[')) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true"> ↗</span></a>;
}
