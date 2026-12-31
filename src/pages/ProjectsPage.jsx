import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { content } from '../data/content.js';
import { getProjectArtifactAlt } from '../data/projects.js';
import useReducedMotion from '../components/useReducedMotion.js';
import './SelectedWork.css';
import ProjectPreview from '../components/ProjectPreview.jsx';
const ProjectDemo = lazy(() => import('../components/ProjectDemo.jsx'));

const hasPublishedText = (value) => typeof value === 'string' && value.trim() && !/^\[(?:ADD|EDIT):/.test(value.trim());

export default function ProjectsPage({ embedded = false }) {
  const pageRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const projects = content.projects.items;
  const location = useLocation();
  const focusedProject = new URLSearchParams(location.search).get('focus');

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
  }, [reducedMotion]);

  useEffect(() => {
    if (!focusedProject) return undefined;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(focusedProject)?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [focusedProject, reducedMotion]);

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
      <div className="selected-work__list">
        {projects.map((project, index) => <ProjectFeature key={project.id} project={project} index={index} autoOpen={focusedProject === project.id} />)}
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

function ProjectFeature({ project, index, autoOpen = false }) {
  const [expanded, setExpanded] = useState(autoOpen);
  const [shareStatus, setShareStatus] = useState('');

  useEffect(() => setExpanded(autoOpen), [autoOpen]);

  async function copyProjectLink() {
    const path = import.meta.env.PROD ? `work/${project.slug}/` : `#/skills-projects?focus=${project.id}`;
    const url = new URL(import.meta.env.BASE_URL + path, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setShareStatus('Project link copied');
    } catch {
      setShareStatus('Copy unavailable. Use the page address after opening this project.');
    }
    window.setTimeout(() => setShareStatus(''), 2400);
  }

  return (
    <article className={`work-feature work-feature--${index % 3 + 1}`} id={project.id} tabIndex={-1}>
      <ProjectArtwork project={project} />
      <div className="work-feature__copy">
        <div className="work-feature__meta">
          <span>{String(index + 1).padStart(2, '0')}</span>
          {project.tags.slice(0, 1).map((tag) => <span className="work-feature__tag" key={tag}>{tag}</span>)}
          <button className="work-feature__share" type="button" onClick={copyProjectLink} aria-label={`Copy link to ${project.name}`} title="Copy project link">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <rect x="8" y="8" width="12" height="13" rx="2" /><path d="M15 5V3H3v13h2" />
            </svg></button>
          <span className="work-feature__share-status" role="status">{shareStatus}</span>
        </div>
        <h2>{project.name}</h2>
        <p className="work-feature__summary">{project.problem}</p>
        {project.recognition && <p className="work-feature__recognition">{project.recognition}</p>}
        <button className="work-feature__open" type="button" onClick={() => setExpanded(true)}>Explore the case study <span aria-hidden="true">↗</span></button>
        {expanded && <div className="project-modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setExpanded(false); }}>
          <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby={`project-modal-${project.id}`}>
            <button className="project-modal__close" type="button" onClick={() => setExpanded(false)} aria-label="Close project case study">×</button>
            <p className="work-feature__meta">PROJECT WORKFLOW · {project.tags[0]}</p>
            <h2 id={`project-modal-${project.id}`}>{project.name}</h2>
            <p className="work-feature__summary">{project.problem}</p>
            {project.recognition && <p className="work-feature__recognition">{project.recognition}</p>}
            <ProjectArtifact artifact={project.artifact} name={project.name} />
            <div className="project-modal__workflow">
              <h3>Workflow</h3>
              <p>{project.outcome}</p>
              {expanded && project.slug !== 'flow-ops' && <Suspense fallback={<p>Loading interactive workflow…</p>}><ProjectDemo slug={project.slug} /></Suspense>}
            </div>
            <div className="work-feature__story-grid">

              <StoryBlock title="My role" text={project.role} />
              <StoryBlock title="Key decision" text={project.keyDecision} />
              <StoryBlock title="What I learned" text={project.learned} />
            </div>
            <div><h3>{content.projects.outcomeLabel}</h3><p>{project.outcome}</p></div>
            {project.stack.some(hasPublishedText) && <div><h3>{content.projects.techLabel}</h3><ul>
              {project.stack.filter(hasPublishedText).map((item) => <li key={item}>{item}</li>)}
            </ul></div>}
            <div className="work-feature__links">
              <ProjectLink href={project.links.repository} label="GitHub" />
              {project.links.live && <ProjectLink href={project.links.live} label="Live project" />}
            </div>
          </section>
        </div>}
      </div>
    </article>
  );
}

function StoryBlock({ title, text }) {
  if (!hasPublishedText(text)) return null;
  return <section className="work-feature__story-block"><h3>{title}</h3><p>{text}</p></section>;
}

function ProjectArtifact({ artifact, name }) {
  const reducedMotion = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  if (!artifact) return null;
  const target = artifact.url || artifact.src || (artifact.type === 'gallery' ? artifact.items?.[0]?.src : '') || '';
  if (!hasPublishedText(target)) return null;
  const mediaUrl = (path) => (/^(https?:|data:)/.test(path) ? path : `${import.meta.env.BASE_URL}${path}`);
  const src = mediaUrl(target);
  const poster = artifact.poster && !artifact.poster.startsWith('[ADD:') ? mediaUrl(artifact.poster) : undefined;
  const style = { '--artifact-ratio': artifact.aspectRatio || '16 / 10' };

  return <section className="project-artifact" aria-label={`${name} proof of work`}>
    <h3>Proof of work</h3>
    {artifact.type === 'demo' || artifact.type === 'repository' ? (
      <div className="project-artifact__link" style={style}><p>{artifact.description}</p><a href={src} target="_blank" rel="noopener noreferrer">{artifact.type === 'demo' ? 'Open live demo' : 'Open repository'} ↗</a></div>
    ) : (
      <div className={`project-artifact__frame${loaded ? ' is-loaded' : ''}`} style={style}>
        {artifact.type === 'video' ? <video src={src} poster={poster} aria-label={`${name} project video`} muted loop playsInline controls preload="none" autoPlay={!reducedMotion} onLoadedData={() => setLoaded(true)} />
          : artifact.type === 'gallery' ? <div className="project-artifact__gallery">{artifact.items.map((image) => <img key={image.src} src={mediaUrl(image.src)} alt={image.alt} loading="lazy" decoding="async" onLoad={() => setLoaded(true)} />)}</div>
            : <img src={src} alt={artifact.alt} loading="lazy" decoding="async" onLoad={() => setLoaded(true)} />}
      </div>
    )}
  </section>;
}

function ProjectArtwork({ project }) {
  if (project.id === 'flow-ops-website-automation') {
    return <div className="work-art work-art--flow"><ProjectPreview /></div>;
  }

  if (project.id === 'nesavu-loom-os') {
    return <figure className="work-art work-art--loom" aria-label="Nesavu handloom project, recognized by the Ministry of Textiles">
      <div className="loom-weave" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
      <div className="work-art__caption"><span>NESAVU / LOOM OS</span><strong>Recognized by the<br />Ministry of Textiles</strong><small>Silver Medal · IIT Delhi Handloom Hackathon</small></div>
      <figcaption>Recognized by the Ministry of Textiles</figcaption>
    </figure>;
  }

  if (project.id === 'opportunityos') {
    return <figure className="work-art work-art--project-image work-art--opportunity">
      <img src={`${import.meta.env.BASE_URL}journey/opportunityos-thumbnail.png`} alt={project.artifact.alt} loading="lazy" />
      <figcaption>Product in Making · In development</figcaption>
    </figure>;
  }

  if (project.id === 'meeting-transcript-live-dashboard') {
    return <figure className="work-art work-art--project-image work-art--analytics">
      <img src={`${import.meta.env.BASE_URL}journey/meeting-dashboard-thumbnail.png`} alt={getProjectArtifactAlt(project.artifact, project.name)} loading="lazy" />
      <figcaption>Zoho Analytics · Meeting transcript to live dashboard</figcaption>
    </figure>;
  }

  return <figure className="work-art work-art--emiq work-art--emiq-award" aria-label="EMIQ team, second runner-up at Ecotronics">
    <div className="emiq-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /><span /><span /></div>
    <svg className="emiq-wave" viewBox="0 0 600 240" role="img" aria-label="Decorative waveform representing environmental sensing">
      <path d="M0 130h64l20-20 20 54 34-111 27 134 30-87 27 46 25-19 28 8 27-53 22 45 29-24 24 9h44l22-30 27 45 28-16h52" />
    </svg>
    <div className="work-art__caption"><span>EMIQ / ENVIRONMENTAL MONITORING</span><strong>2nd Runner Up</strong><small>Ecotronics · SRM Ramapuram</small></div>
    <figcaption>2nd Runner Up · Ecotronics, SRM Ramapuram</figcaption>
  </figure>;
}

function ProjectLink({ href, label }) {
  if (!href || href.includes('[')) return null;
  return <a href={href} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true"> ↗</span></a>;
}
