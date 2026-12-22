import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './AboutPage.css';

const about = content.about;
const milestones = about.milestones;
const jumps = [...milestones.map(({ id, nav }) => ({ id, label: nav })), { id: 'now', label: 'Now' }];

function jumpTo(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

export default function AboutPage() {
  const track = useRef(null);
  const [active, setActive] = useState(jumps[0].id);

  useEffect(() => {
    const container = track.current;
    const sections = [...container.querySelectorAll('.life-milestone')];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const update = () => {
      frame = 0;
      const anchor = Math.min(window.innerHeight * .35, 320);
      let current = jumps[0].id;
      jumps.forEach(({ id }) => {
        if (document.getElementById(id)?.getBoundingClientRect().top <= anchor) current = id;
      });
      setActive(current);
      const bounds = container.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (anchor - bounds.top) / bounds.height));
      container.style.setProperty('--life-progress', progress);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    let observer;
    if (!reduced && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: .08 });
      sections.forEach((section) => {
        section.classList.add('will-reveal');
        observer.observe(section);
      });
    }
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      observer?.disconnect();
      sections.forEach((section) => section.classList.remove('will-reveal', 'is-visible'));
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article className="about-story">
      <header className="about-story__header">
        <p className="about-story__eyebrow"><span />{about.kicker}</p>
        <h1>{about.displayTitle[0]}<br />{about.displayTitle[1]}</h1>
        <p className="about-story__intro"><em>{about.displaySubtitle}</em></p>
      </header>
      <nav className="life-jumps" aria-label="Timeline milestones">
        {jumps.map(({ id, label }) => (
          <button type="button" key={id} aria-current={active === id ? 'step' : undefined}
            onClick={() => jumpTo(id)}>{label}</button>
        ))}
      </nav>
      <div className="life-track" ref={track}>
        {milestones.map((item) => {
          const [width, height] = journeyImageSizes[item.photo];
          return (
            <article className="life-milestone" id={item.id} key={item.id} tabIndex={-1}>
              <div className="life-milestone__left">
                <span className="life-milestone__year">{item.year}</span>
                <span className="life-milestone__badge">{item.badge}</span>
              </div>
              <div className="life-milestone__right">
                <h2>{item.title}</h2>
                {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                <figure className="life-milestone__media">
                  <div><img src={`${import.meta.env.BASE_URL}journey/${item.photo}.webp`}
                    alt={item.caption} width={width} height={height} loading="lazy" decoding="async" /></div>
                  <figcaption>{item.caption}</figcaption>
                </figure>
              </div>
            </article>
          );
        })}
      </div>
      <p className="about-story__quote"><em>{about.closingQuote}</em></p>
      <section className="about-summary" id="now" tabIndex={-1}>
        <h2>{about.nowHeading}</h2>
        <ul className="about-focus-list">
          {about.currentFocus.map((item) => (
            <li className="about-detail" key={item.title}>
              <h3>{item.title}</h3><p>{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="about-summary">
        <h2>{about.educationHeading}</h2>
        {content.experience.education.map((item) => (
          <div className="about-detail" key={item.id}>
            <h3>{item.degree}</h3><p>{item.institution} · {item.dates}</p>
          </div>
        ))}
      </section>
      <section className="about-summary">
        <h2>{about.awardsHeading}</h2>
        {content.experience.achievements.map((award) => <p className="about-detail" key={award}>{award}</p>)}
      </section>
      <section className="about-cta">
        <h2>{about.ctaHeading}</h2>
        <Link className="pill-button" to="/contact">{about.ctaLabel} ↗</Link>
      </section>
    </article>
  );
}
