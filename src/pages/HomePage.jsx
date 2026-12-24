import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import HeroDashboard from '../components/HeroDashboard.jsx';
import HomeHighlights from '../components/HomeHighlights.jsx';
import './Pages.css';

export default function HomePage() {
  const pageRef = useRef(null);
  const featuredProject = content.projects.items.find((project) => project.id === content.home.featuredProjectId);
  const supportingProjects = content.projects.items.filter((project) => project.id !== content.home.featuredProjectId);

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
          <p className="hero-subheading">{content.home.headlineLine}</p>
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
        {featuredProject && <Link className="home-featured-work" to={`/skills-projects?focus=${featuredProject.id}`}>
          <div className="home-featured-work__visual">
            <img src={`${import.meta.env.BASE_URL}flow-ops-workflow.gif`} alt="Flow OPS workflow visual." loading="lazy" decoding="async" />
            <span>{featuredProject.tags[0]}</span>
          </div>
          <div className="home-featured-work__copy">
            <span className="home-featured-work__index">01 / Featured project</span>
            <h3>{featuredProject.name}</h3>
            <p>{featuredProject.problem}</p>
            <span className="home-featured-work__cta">{content.home.caseStudyLabel} <span aria-hidden="true">↗</span></span>
          </div>
        </Link>}
        <div className="home-work-list" aria-label="More selected projects">
          {supportingProjects.map((project, index) => <Link key={project.id} to={`/skills-projects?focus=${project.id}`}>
            <span>{String(index + 2).padStart(2, '0')}</span><strong>{project.name}</strong>
            <span>{project.tags[0]}</span><span aria-hidden="true">↗</span>
          </Link>)}
        </div>
      </section>
    </div>
  );
}
