import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './AboutPage.css';

const years = ['2024', '2025', '2026'];
const chapters = content.otherSide.chapters;
const photos = Object.fromEntries(content.otherSide.photos.map((photo) => [photo.id, photo]));
const groups = years.map((year) => ({
  year,
  chapters: chapters.filter((chapter) => chapter.period.includes(year)),
}));

function jumpTo(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    block: 'start',
  });
}

function AboutPhoto({ id, eager = false }) {
  const [width, height] = journeyImageSizes[id];
  return (
    <figure className="about-photo">
      <img src={`${import.meta.env.BASE_URL}journey/${id}.webp`}
        alt={photos[id].title} width={width} height={height}
        loading={eager ? 'eager' : 'lazy'} decoding="async" />
      <figcaption>{photos[id].title}</figcaption>
    </figure>
  );
}

export default function AboutPage() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      let current = '';
      years.forEach((year) => {
        if (document.getElementById(`about-year-${year}`)?.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          current = year;
        }
      });
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <article className="about-story">
      <header className="about-story__header">
        <p className="about-story__eyebrow"><span />{content.about.kicker}</p>
        <h1>{content.about.title}</h1>
        <p className="about-story__intro">{content.about.introduction}</p>
        <nav className="about-years" aria-label={content.about.yearLabel}>
          <span>{content.about.yearLabel}</span>
          {years.map((year) => (
            <button type="button" key={year} aria-current={active === year ? 'step' : undefined}
              onClick={() => jumpTo(`about-year-${year}`)}>{year}</button>
          ))}
        </nav>
      </header>

      <div className="about-chronology">
        {groups.map(({ year, chapters: entries }) => (
          <section className="about-year" key={year} id={`about-year-${year}`} tabIndex={-1}
            aria-label={`Journey in ${year}`}>
            <div className="about-year__marker" aria-hidden="true"><span />{year}</div>
            {entries.map((chapter, index) => (
              <div className="about-entry" key={chapter.id}>
                <p className="about-entry__period">{chapter.period}</p>
                <h2>{chapter.title}</h2>
                <div className="about-entry__copy">
                  {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
                <AboutPhoto id={chapter.photo} eager={year === '2024' && index === 0} />
              </div>
            ))}
          </section>
        ))}
      </div>

      <section className="about-summary">
        <p className="about-story__eyebrow"><span />Present day</p>
        <h2>{content.about.nowHeading}</h2>
        <p>{content.about.nowDescription}</p>
        <p>{content.about.communityNote}</p>
        <AboutPhoto id="portrait" />
      </section>
      <section className="about-summary">
        <h2>{content.about.educationHeading}</h2>
        {content.experience.education.map((item) => (
          <div className="about-detail" key={item.id}>
            <h3>{item.institution}</h3>
            <p>{item.degree} · {item.dates}</p>
          </div>
        ))}
      </section>
      <section className="about-summary">
        <h2>{content.about.awardsHeading}</h2>
        {content.experience.achievements.map((award) => <p className="about-detail" key={award}>{award}</p>)}
      </section>
      <div className="about-story__end">
        <Link className="pill-button pill-button--dark" to="/skills-projects">Explore my work ↗</Link>
        <Link className="inline-link" to="/other-side">Explore the photo journal ↗</Link>
      </div>
    </article>
  );
}
