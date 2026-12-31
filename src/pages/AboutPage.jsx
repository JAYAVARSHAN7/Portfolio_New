import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './AboutPage.css';

const about = content.about;
const chapters = about.milestones;

function StoryPhoto({ id, caption, portrait = false }) {
  const [width, height] = journeyImageSizes[id];
  return (
    <figure className={`story-photo${portrait ? ' story-photo--portrait' : ''}`}>
      <div className="story-photo__frame">
        <img src={`${import.meta.env.BASE_URL}journey/${id}.webp`} alt={caption}
          width={width} height={height} loading={portrait ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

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
  const [active, setActive] = useState(chapters[0].id);

  useEffect(() => {
    const container = track.current;
    let frame = 0;
    const update = () => {
      frame = 0;
      const anchor = Math.min(window.innerHeight * .4, 320);
      let current = chapters[0].id;
      chapters.forEach(({ id }) => {
        if (document.getElementById(id)?.getBoundingClientRect().top <= anchor) current = id;
      });
      setActive(current);
      const bounds = container.getBoundingClientRect();
      container.style.setProperty('--story-progress', Math.max(0, Math.min(1, (anchor - bounds.top) / bounds.height)));
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article className="jay-story">
      <header className="jay-story__hero">
        <div className="jay-story__intro">
          <p className="story-kicker"><span />About / {content.site.name}</p>
          <h1>{about.displayTitle}</h1>
          <p className="jay-story__lead">{about.displaySubtitle}</p>
          <div className="story-hero__signals" aria-label="Current profile">
            <span><strong>AI product</strong> builder</span>
            <span><strong>Zoho</strong> builder</span>
            <span><strong>Software + data</strong></span>
          </div>
          <button type="button" className="story-start" onClick={() => jumpTo(chapters[0].id)}>
            Follow my story <span aria-hidden="true">↓</span>
          </button>
        </div>
        <StoryPhoto id={about.portrait} caption={about.portraitCaption} portrait />
      </header>


      <section className="story-chapters" aria-labelledby="story-heading">
        <div className="story-chapters__heading">
          <div>
            <p className="story-kicker"><span />The timeline</p>
            <h2 id="story-heading">The story so far.</h2>
            <p className="story-chapters__summary">Five moments that moved me from first-day questions to building with teams.</p>
          </div>
          <nav className="story-index" aria-label="Story chapters">
            <span className="story-index__label">Jump to</span>
            {chapters.map((chapter, index) => (
              <button type="button" key={chapter.id} aria-current={active === chapter.id ? 'step' : undefined}
                onClick={() => jumpTo(chapter.id)}>
                <span>{String(index + 1).padStart(2, '0')}</span> {chapter.nav}
              </button>
            ))}
          </nav>
        </div>
        <div className="story-track" ref={track}>
          {chapters.map((chapter, index) => (
            <article className="story-chapter" id={chapter.id} key={chapter.id} tabIndex={-1}
              style={{ '--story-hue': `${(index * 83 + 213) % 360}deg` }}>
              <span className="story-chapter__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div className="story-chapter__copy">
                <p className="story-chapter__meta">
                  <span>{chapter.year}</span>
                  <span>{chapter.badge}</span>
                </p>
                <h3>{chapter.title}</h3>
                {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <StoryPhoto id={chapter.photo} caption={chapter.caption} />
            </article>
          ))}
        </div>
      </section>

      <section className="story-present">
        <div className="story-present__card story-present__card--focus">
          <p className="story-kicker"><span />Present day</p>
          <h2>{about.nowHeading}</h2>
          {about.currentFocus.map((item) => (
            <div className="story-detail" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>
          ))}
        </div>
        <div className="story-present__card">
          <p className="story-section-label">Foundation</p>
          <h2>{about.educationHeading}</h2>
          {content.experience.education.map((item) => (
            <div className="story-detail" key={item.id}><h3>{item.degree}</h3><p>{item.institution} · {item.dates}</p></div>
          ))}
        </div>
        <div className="story-present__card">
          <p className="story-section-label">Proof of work</p>
          <h2>{about.awardsHeading}</h2>
          {content.experience.achievements.map((award) => <p className="story-award" key={award}>{award}</p>)}
        </div>
      </section>
      <section className="story-quote" aria-label="Building principle">
        <span aria-hidden="true">“</span>
        <p>{about.closingQuote}</p>
      </section>
      <section className="story-personal" aria-labelledby="story-personal-heading">
        <div className="story-personal__copy">
          <p className="story-kicker"><span />Beyond engineering</p>
          <h2 id="story-personal-heading">{about.beyondHeading}</h2>
          <p>{about.beyondIntro}</p>
        </div>
        <ul aria-label="Interests">
          {about.beyondInterests.map((interest, index) => <li key={interest} style={{ '--interest-hue': `${(index * 67 + 22) % 360}deg` }}>{interest}</li>)}
        </ul>
      </section>
      <section className="story-cta">
        <p className="story-kicker"><span />Keep the conversation going</p>
        <h2>{about.ctaHeading}</h2>
        <Link className="pill-button" to="/contact">{about.ctaLabel} ↗</Link>
      </section>
    </article>
  );
}
