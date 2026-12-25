import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import useReducedMotion from '../components/useReducedMotion.js';
import './SelectedWork.css';

export default function ProjectsPage({ embedded = false }) {
  const [activeFilter, setActiveFilter] = useState(content.projects.allFilterLabel);
  const pageRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const filters = useMemo(
    () => [content.projects.allFilterLabel, ...new Set(content.projects.items.flatMap((item) => item.tags))],
    []
  );
  const projects = content.projects.items.filter(
    (project) => activeFilter === content.projects.allFilterLabel || project.tags.includes(activeFilter)
  );

  useEffect(() => {
    if (reducedMotion || !('IntersectionObserver' in window)) return undefined;
    const page = pageRef.current;
    if (!page) return undefined;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    page.querySelectorAll('.work-feature').forEach((item) => observer.observe(item));
    page.classList.add('reveal-ready');
    return () => {
      observer.disconnect();
      page.classList.remove('reveal-ready');
    };
  }, [activeFilter, reducedMotion]);

  return (
    <section ref={pageRef} className={embedded ? 'selected-work selected-work--embedded' : 'selected-work'}>
      {!embedded && (
        <header className="selected-work__hero">
          <p className="selected-work__eyebrow"><span />{content.projects.kicker}</p>
          <h1>{content.projects.title}</h1>
          <p className="selected-work__intro">{content.projects.subtitle}</p>
          <div className="selected-work__principle">
            <span>How I start</span>
            <strong>{content.about.buildingPrinciple}</strong>
            <p>{content.about.buildingPrincipleDetail}</p>
          </div>
        </header>
      )}
      {embedded && <h2 className="selected-work__subhead">{content.projects.title}</h2>}

      <div className="selected-work__filters" role="group" aria-label="Filter selected work">
        {filters.map((filter) => (
          <button type="button" key={filter}
            aria-pressed={activeFilter === filter}
            className={activeFilter === filter ? 'is-active' : ''}
            onClick={() => setActiveFilter(filter)}>{filter}</button>
        ))}
      </div>

      <div className="selected-work__list">
        {projects.map((project, index) => (
          <article className={`work-feature work-feature--${index % 3 + 1}`} key={project.id} id={project.id} tabIndex={-1}>
            <ProjectArtwork project={project} index={index} />
            <div className="work-feature__copy">
              <div className="work-feature__meta">
                <span>{String(index + 1).padStart(2, '0')}</span>
                {project.tags.slice(0, 2).map((tag) => <span className="work-feature__tag" key={tag}>{tag}</span>)}
              </div>
              <h2>{project.name}</h2>
              <p className="work-feature__summary">{project.problem}</p>
              {project.recognition && <p className="work-feature__recognition">{project.recognition}</p>}
              <details className="work-feature__details">
                <summary><span>Explore the project</span><span className="work-feature__plus" aria-hidden="true">+</span></summary>
                <div className="work-feature__more">
                  <div><h3>{content.projects.outcomeLabel}</h3><p>{project.outcome}</p></div>
                  {!project.role.includes('[EDIT:') && <div><h3>{content.projects.roleLabel}</h3><p>{project.role}</p></div>}
                  <div><h3>{content.projects.techLabel}</h3><ul>
                    {project.stack.filter((item) => !item.includes('[EDIT:')).map((item) => <li key={item}>{item}</li>)}
                  </ul></div>
                  <div className="work-feature__links">
                    <ProjectLink href={project.links.live} label={content.projects.liveLabel} />
                    <ProjectLink href={project.links.repository} label={content.projects.repoLabel} />
                  </div>
                </div>
              </details>
            </div>
          </article>
        ))}
      </div>
      {projects.length === 0 && <p className="selected-work__empty">{content.projects.emptyMessage}</p>}
      {!embedded && <nav className="selected-work__next" aria-label="Continue exploring">
        <span>More about Jay</span>
        <Link to="/experiences">Experience <span aria-hidden="true">↗</span></Link>
        <Link to="/contact">Get in touch <span aria-hidden="true">↗</span></Link>
      </nav>}
    </section>
  );
}

function ProjectArtwork({ project, index }) {
  if (project.id === 'flow-ops-website-automation') {
    return <figure className="work-art work-art--flow">
      <img src={`${import.meta.env.BASE_URL}flow-ops-workflow.gif`} alt="Workflow visual showing a website brief moving through automation stages." loading="lazy" decoding="async" />
      <figcaption>Brief → match → validate → page</figcaption>
    </figure>;
  }

  if (project.id === 'nesavu-loom-os') {
    return <figure className="work-art work-art--loom" aria-label="Abstract loom inspired visual for the handloom demand intelligence project">
      <div className="loom-weave" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <div className="work-art__caption"><span>NESAVU / LOOM OS</span><strong>Tradition meets<br />new signals.</strong><small>Demand · buyers · handloom</small></div>
      <figcaption>Handloom demand intelligence</figcaption>
    </figure>;
  }

  return <figure className="work-art work-art--emiq" aria-label="Illustrated air quality monitoring concept for EMIQ">
    <div className="emiq-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
    <svg className="emiq-wave" viewBox="0 0 600 240" role="img" aria-label="Decorative waveform representing environmental sensing">
      <path d="M0 130h64l20-20 20 54 34-111 27 134 30-87 27 46 25-19 28 8 27-53 22 45 29-24 24 9h44l22-30 27 45 28-16h52" />
    </svg>
    <div className="work-art__caption"><span>EMIQ / ENVIRONMENTAL MONITORING</span><strong>Read the air.<br />Understand the source.</strong><small>STM32 · sensors · air quality</small></div>
    <figcaption>Embedded air quality monitoring</figcaption>
  </figure>;
}

function ProjectLink({ href, label }) {
  if (!href || href.includes('[')) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true"> ↗</span></a>;
}
