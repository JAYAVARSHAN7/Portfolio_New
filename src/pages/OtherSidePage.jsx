import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './Journey.css';

const story = content.otherSide;
const photoUrl = (id) => `${import.meta.env.BASE_URL}journey/${id}.webp`;
const photoById = Object.fromEntries(story.photos.map((photo) => [photo.id, photo]));
const categories = ['All', 'Engineering', 'Leadership', 'Events', 'Campus', 'Life'];

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;
  section.focus({ preventScroll: true });
  section.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });
}

function JourneyTimeline() {
  const timelineRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timeline = timelineRef.current;
    const chapters = [...timeline.querySelectorAll('.journey-chapter')];
    let frame = 0;
    const update = () => {
      frame = 0;
      const bounds = timeline.getBoundingClientRect();
      const anchor = window.innerHeight * 0.45;
      const progress = Math.max(0, Math.min(1, (anchor - bounds.top) / bounds.height));
      timeline.style.setProperty('--journey-progress', progress);
      let index = 0;
      chapters.forEach((chapter, i) => {
        if (chapter.getBoundingClientRect().top <= anchor) index = i;
      });
      setActive(index);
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
    <>
      <nav className="journey-chapters-nav" aria-label="Journey chapters">
        {story.chapters.map((chapter, index) => (
          <button key={chapter.id} type="button" aria-current={active === index ? 'step' : undefined}
            onClick={() => scrollToSection(chapter.id)}>
            {chapter.period}
          </button>
        ))}
        <button type="button" onClick={() => scrollToSection('journey-gallery')}>Gallery ↓</button>
      </nav>
      <div className="journey-timeline" ref={timelineRef}>
        {story.chapters.map((chapter, index) => (
          <section className="journey-chapter" key={chapter.id} id={chapter.id} tabIndex={-1}
            aria-labelledby={`${chapter.id}-heading`}>
            <div className="journey-chapter__date">
              <span className="journey-chapter__number">{String(index + 1).padStart(2, '0')}</span>
              <span>{chapter.period}</span>
            </div>
            <h2 id={`${chapter.id}-heading`}>{chapter.title}</h2>
            <div className="journey-chapter__text">
              {chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <figure className="journey-chapter__photo">
              <img src={photoUrl(chapter.photo)} alt={photoById[chapter.photo].title}
                width={journeyImageSizes[chapter.photo][0]} height={journeyImageSizes[chapter.photo][1]}
                loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
              <figcaption>{photoById[chapter.photo].title}</figcaption>
            </figure>
          </section>
        ))}
      </div>
    </>
  );
}

function JourneyGallery() {
  const [category, setCategory] = useState('All');
  const [limit, setLimit] = useState(6);
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const photos = useMemo(() => category === 'All' ? story.photos :
    story.photos.filter((photo) => photo.category === category), [category]);
  const current = selected === null ? null : photos[selected];

  useEffect(() => {
    if (selected !== null && !dialogRef.current.open) dialogRef.current.showModal();
  }, [selected]);

  const move = (direction) => setSelected((index) => (index + direction + photos.length) % photos.length);
  const close = () => dialogRef.current.close();
  const onClose = () => {
    setSelected(null);
    triggerRef.current?.focus({ preventScroll: true });
  };

  return (
    <section className="journey-gallery" id="journey-gallery" tabIndex={-1} aria-labelledby="gallery-heading">
      <p className="journey-eyebrow">Photo journal</p>
      <h2 id="gallery-heading">{story.galleryHeading}</h2>
      <p className="journey-gallery__intro">{story.galleryIntro}</p>
      <div className="journey-gallery__filters" aria-label="Filter gallery">
        {categories.map((item) => (
          <button type="button" key={item} aria-pressed={category === item} onClick={() => {
            setCategory(item);
            setLimit(6);
          }}>{item}</button>
        ))}
      </div>
      <div className="journey-gallery__list">
        {photos.slice(0, limit).map((photo, index) => (
          <figure className="journey-gallery__item" key={photo.id}>
            <button type="button" aria-label={`Enlarge: ${photo.title}`} onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setSelected(index);
            }}>
              <img src={photoUrl(photo.id)} alt="" width={journeyImageSizes[photo.id][0]}
                height={journeyImageSizes[photo.id][1]} loading="lazy" decoding="async" />
            </button>
            <figcaption><span>{photo.category}</span>{photo.title}</figcaption>
          </figure>
        ))}
      </div>
      {limit < photos.length && <button type="button" className="journey-more" onClick={() => setLimit((n) => n + 6)}>
        Show more photos ↓
      </button>}
      <dialog className="journey-lightbox" ref={dialogRef} onClose={onClose}
        aria-label="Photo viewer" onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            move(event.key === 'ArrowRight' ? 1 : -1);
          }
        }}>
        {current && <>
          <div className="journey-lightbox__bar">
            <span>{current.title}</span>
            <button type="button" onClick={close} autoFocus>Close ×</button>
          </div>
          <img src={photoUrl(current.id)} alt={current.title} />
          <div className="journey-lightbox__bar">
            <button type="button" onClick={() => move(-1)}>← Previous</button>
            <span>{selected + 1} / {photos.length}</span>
            <button type="button" onClick={() => move(1)}>Next →</button>
          </div>
        </>}
      </dialog>
    </section>
  );
}

export default function OtherSidePage() {
  return (
    <div className="journey-page">
      <header className="journey-header">
        <p className="journey-eyebrow"><span />{story.kicker}</p>
        <h1>{story.journeyHeading}</h1>
        <p className="journey-header__intro">{story.journeyIntro}</p>
      </header>
      <JourneyTimeline />
      <JourneyGallery />
      <div className="journey-end">
        <Link className="pill-button pill-button--dark" to="/skills-projects">Explore my work <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
  );
}
