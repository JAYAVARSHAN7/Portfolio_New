import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import HeroDashboard from '../components/HeroDashboard.jsx';
import HomeHighlights from '../components/HomeHighlights.jsx';
import useReducedMotion from '../components/useReducedMotion.js';
import './Pages.css';

function TypedHeadlineLine() {
  const reducedMotion = useReducedMotion();
  const [length, setLength] = useState(0);
  const text = content.home.headlineLine;
  useEffect(() => {
    if (reducedMotion) return undefined;
    const timer = window.setInterval(() => setLength((value) => {
      if (value >= text.length) window.clearInterval(timer);
      return Math.min(value + 1, text.length);
    }), 30);
    return () => window.clearInterval(timer);
  }, [reducedMotion, text]);
  return (
    <p className="typed-line">
      <span className="sr-only">{text}</span>
      <span className="typed-line__measure" aria-hidden="true">{text}</span>
      <span className="typed-line__text" aria-hidden="true">{reducedMotion ? text : text.slice(0, length)}</span>
    </p>
  );
}

export default function HomePage() {
  const pageRef = useRef(null);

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

  return (
    <div className="home-page" ref={pageRef}>
      <section className="intro-hero" aria-labelledby="home-title">
        <div className="intro-hero__copy">
          <p className="availability-pill"><span aria-hidden="true" />{content.home.availability}</p>
          <h1 id="home-title">
            {content.home.headline.map((line, index) => <span key={line}>{index > 0 && ' '}{line}</span>)}
          </h1>
          <TypedHeadlineLine />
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
        <HeroDashboard />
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
      <HomeHighlights />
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
