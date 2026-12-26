import { useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import ToolMark from './ToolMark.jsx';
import ProjectPreview from './ProjectPreview.jsx';

export default function HomeHighlights() {
  const [marqueePaused, setMarqueePaused] = useState(false);
  const project = content.projects.items.find((item) => item.id === content.home.featuredProjectId);

  return (
    <>
      <section className="home-affiliations" aria-labelledby="affiliations-heading">
        <h2 id="affiliations-heading">{content.home.affiliationsHeading}</h2>
        <div className="home-affiliations__grid">
          {content.home.affiliations.map((item) => (
            <Link className="affiliation" key={item.name} to={item.to}>
              <span className="affiliation__mark">
                <img src={`${import.meta.env.BASE_URL}affiliations/${item.logo}`} alt="" loading="lazy" decoding="async" />
              </span>
              <span className="affiliation__copy">
                <span className="affiliation__name">{item.name}</span>
                <span className="affiliation__detail">{item.detail}</span>
                <span className="affiliation__context">{item.context}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
      {project && (
        <section className="featured-build" aria-labelledby="featured-heading" data-reveal>
          <ProjectPreview />
          <div className="featured-build__copy">
            <p className="editorial-kicker"><span />{content.home.featuredLabel}</p>
            <h2 id="featured-heading">
              {project.name.split(' — ').map((part, index) => <span key={part}>{index > 0 && <span className="sr-only"> — </span>}{part}</span>)}
            </h2>
            <p>{content.home.featuredResult}</p>
            <Link className="pill-button pill-button--dark" to={`/skills-projects?focus=${project.id}`}>
              {content.home.caseStudyLabel} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      )}
      <section className="stack-section" aria-labelledby="stack-heading" data-reveal>
        <div className="stack-section__heading">
          <h2 id="stack-heading">{content.home.stackHeading}</h2>
          <button className="animation-control" type="button" aria-pressed={marqueePaused}
            onClick={() => setMarqueePaused(!marqueePaused)}>
            {marqueePaused ? 'Play scrolling' : 'Pause scrolling'}
          </button>
        </div>
        <div className={`stack-marquee${marqueePaused ? ' is-paused' : ''}`}>
          <div className="stack-marquee__track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined}>
                {content.home.stack.map((tool) => (
                  <li key={tool.name} style={{ '--brand-color': tool.color }}>
                    <span className="stack-mark"><ToolMark name={tool.name} /></span>{tool.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>
      <section className="now-section" aria-labelledby="now-heading" data-reveal>
        <h2 id="now-heading">{content.home.nowHeading}</h2>
        <dl>
          {content.home.now.map((item) => (
            <div key={item.label}><dt>{item.label}</dt><dd>{item.text}</dd></div>
          ))}
        </dl>
      </section>
    </>
  );
}
