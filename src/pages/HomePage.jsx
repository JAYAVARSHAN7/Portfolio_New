import { useEffect, useRef } from 'react';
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
  const pageRef = useRef(null);
  const posterRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const page = pageRef.current;
    const elements = page.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    page.classList.add('reveal-ready');
    return () => {
      observer.disconnect();
      page.classList.remove('reveal-ready');
    };
  }, []);

  function moveArtwork(event) {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
    posterRef.current.style.setProperty('--art-x', `${x}px`);
    posterRef.current.style.setProperty('--art-y', `${y}px`);
  }

  function resetArtwork() {
    posterRef.current?.style.removeProperty('--art-x');
    posterRef.current?.style.removeProperty('--art-y');
  }

  return (
    <div className="home-page" ref={pageRef}>
      <section className="intro-hero" aria-labelledby="home-title">
        <div className="intro-hero__copy">
          <p className="editorial-kicker"><span />{content.home.edition}</p>
          <h1 id="home-title">
            {content.home.headline.map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)}
          </h1>
          <p className="intro-hero__description">{content.home.introduction}</p>
          <div className="intro-hero__actions">
            <Link className="pill-button pill-button--dark" to={content.home.primaryCta.to}>
              {content.home.primaryCta.label} <span aria-hidden="true">↗</span>
            </Link>
            <Link className="pill-button pill-button--light" to={content.home.secondaryCta.to}>
              {content.home.secondaryCta.label} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="intro-poster" ref={posterRef} aria-hidden="true" onPointerMove={moveArtwork} onPointerLeave={resetArtwork}>
          <div className="intro-poster__top"><span>{content.home.posterLabel}</span><span>01</span></div>
          <OrbitArtwork />
          <div className="intro-poster__bottom">
            <span className="intro-poster__initials">{content.home.portrait.fallbackInitials}</span>
            <span className="intro-poster__mark">✳</span>
          </div>
        </div>
      </section>
      <section className="credibility-strip" aria-labelledby="credibility-heading" data-reveal>
        <div className="credibility-strip__inner">
          <h2 id="credibility-heading">{content.home.credibilityHeading}</h2>
          <ul className="credibility-strip__list">
            {content.home.credibility.map((item) => (
              <li key={item.name}>
                {item.to ? <Link className="credibility-item" to={item.to}>
                  <strong>{item.name}</strong><span>{item.focus}</span>
                </Link> : <div className="credibility-item"><strong>{item.name}</strong><span>{item.focus}</span></div>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="home-work" aria-labelledby="selected-work" data-reveal>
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
    </div>
  );
}
