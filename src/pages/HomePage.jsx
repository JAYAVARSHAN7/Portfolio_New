import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import './Pages.css';

function OrbitArtwork() {
  return (
    <svg className="orbit-art" viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.85" transform="translate(200 200) rotate(-28)">
        {Array.from({ length: 17 }, (_, i) => (
          <ellipse key={i} rx={25 + i * 9} ry={158 - i * 2.2} />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} rx="168" ry={22 + i * 15} />
        ))}
      </g>
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="intro-hero" aria-labelledby="home-title">
        <div className="intro-hero__copy">
          <p className="editorial-kicker"><span />{content.home.edition}</p>
          <h1 id="home-title">
            {content.home.headline.map((line) => <span key={line}>{line}</span>)}
          </h1>
          <p className="intro-hero__description">{content.home.introduction}</p>
          <div className="intro-hero__actions">
            <Link className="pill-button pill-button--dark" to="/about">
              {content.home.aboutLabel} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="pill-button pill-button--light" to="/skills-projects">
              {content.home.primaryCta.label} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="intro-poster" aria-hidden="true">
          <div className="intro-poster__top"><span>{content.home.posterLabel}</span><span>01</span></div>
          <OrbitArtwork />
          <div className="intro-poster__bottom">
            <span className="intro-poster__initials">{content.home.portrait.fallbackInitials}</span>
            <span className="intro-poster__mark">✳</span>
          </div>
        </div>
      </section>
      <section className="home-work" aria-labelledby="selected-work">
        <div className="home-work__heading">
          <div>
            <p className="editorial-kicker"><span />{content.projects.kicker}</p>
            <h2 id="selected-work">{content.home.workHeading}</h2>
          </div>
          <Link className="inline-link" to="/skills-projects">{content.home.workLink} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="work-preview-grid">
          {content.projects.items.map((project, index) => (
            <Link className="work-preview" to="/skills-projects" key={project.id}>
              <div className={`work-preview__art work-preview__art--${index + 1}`} aria-hidden="true">
                <span className="work-preview__number">{String(index + 1).padStart(2, '0')}</span>
                <span className="work-preview__shape" />
              </div>
              <div className="work-preview__info">
                <div><p>{project.tags[0]}</p><h3>{project.name}</h3></div>
                <span aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
