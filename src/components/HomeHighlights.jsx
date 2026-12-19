import { useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import ToolMark from './ToolMark.jsx';

export default function HomeHighlights() {
  const [animationPaused, setAnimationPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const project = content.projects.items.find((item) => item.id === content.home.featuredProjectId);
  const tools = new Set(content.roles.skillGroups.flatMap((group) => group.items));
  const stats = [
    { value: content.projects.items.length, label: 'Selected projects' },
    { value: content.experience.achievements.length, label: 'Competition recognitions' },
    { value: tools.size, label: 'Tools and technologies listed' },
  ];

  return (
    <>
      <section className="home-stats" aria-label="Portfolio at a glance">
        <dl className="home-stats__grid">
          {stats.map((stat) => <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
        </dl>
      </section>
      {project && (
        <section className="featured-build" aria-labelledby="featured-heading" data-reveal>
          <div className="featured-build__media">
            <picture>
              <source media="(prefers-reduced-motion: reduce)" srcSet="/flow-ops-workflow.png" />
              <img src={animationPaused ? '/flow-ops-workflow.png' : '/flow-ops-workflow.gif'}
                alt={content.home.featuredMediaAlt} width="640" height="320" loading="lazy" decoding="async" />
            </picture>
            <button className="animation-control" type="button" aria-pressed={animationPaused}
              onClick={() => setAnimationPaused(!animationPaused)}>
              {animationPaused ? 'Play illustration' : 'Pause illustration'}
            </button>
          </div>
          <div className="featured-build__copy">
            <p className="editorial-kicker"><span />{content.home.featuredLabel}</p>
            <h2 id="featured-heading">{project.name}</h2>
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
