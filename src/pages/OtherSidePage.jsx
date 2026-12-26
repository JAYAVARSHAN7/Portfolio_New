import { useEffect, useRef, useState } from 'react';
import { fieldNotes, galleryCategories, galleryIntro, galleryItems } from '../data/gallery.js';
import { content } from '../data/content.js';
import { journeyImageSizes } from '../data/journeyImageSizes.js';
import './PhotoGallery.css';

const photoUrl = (id) => `${import.meta.env.BASE_URL}journey/${id}.webp`;

export default function OtherSidePage() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const items = category === 'All' ? galleryItems : galleryItems.filter((item) => item.category === category);
  const photos = items.filter((item) => item.id);
  const current = selected === null ? null : photos[selected];

  useEffect(() => {
    if (selected !== null && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function move(direction) {
    setSelected((index) => (index + direction + photos.length) % photos.length);
  }

  return (
    <section className="photo-journal">
      <header className="photo-journal__header">
        <p className="photo-journal__eyebrow"><span />Beyond</p>
        <h1>{galleryIntro.title}</h1>
        <p>{galleryIntro.description}</p>
        <ul className="photo-journal__interests" aria-label="Jay’s interests beyond engineering">
          {content.about.beyondInterests.map((interest, index) => <li key={interest} style={{ '--interest-hue': `${(index * 67 + 22) % 360}deg` }}>{interest}</li>)}
        </ul>
      </header>
      <div className="photo-journal__filters" aria-label="Filter photos">
        {galleryCategories.map((item) => (
          <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
            {item}
          </button>
        ))}
      </div>
      <div className="photo-journal__grid">
        {photos.map((item, index) => (
          <figure key={item.id} className={`photo-tile photo-tile--${index % 7}`}>

              <button type="button" className="photo-tile__button" aria-label={`View photo: ${item.title}`}
                onClick={(event) => {
                  trigger.current = event.currentTarget;
                  setSelected(index);
                }}>
                <img src={photoUrl(item.id)} alt={item.title} width={journeyImageSizes[item.id]?.[0]} height={journeyImageSizes[item.id]?.[1]} loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
                <span>{item.title}</span>
              </button>

          </figure>
        ))}
      </div>
      <section className="field-notes" id="field-notes" tabIndex={-1}>
        <h2>Field notes</h2>
        {fieldNotes.filter(note => !note.text.startsWith('[')).map(note => (
          <article key={note.title}><h3>{note.title}</h3><p>{note.text}</p></article>
        ))}
        <a className="inline-link" href={content.socials.profiles.find(p => p.platform === 'Substack').href}>Find me on Substack ↗</a>
      </section>
      <dialog className="photo-viewer" ref={dialog} aria-label="Photo viewer" onClose={() => {
        setSelected(null);
        trigger.current?.focus({ preventScroll: true });
      }} onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
        {current && <>
          <div className="photo-viewer__bar">
            <span>{current.title}</span>
            <button type="button" onClick={() => dialog.current.close()} autoFocus>Close ×</button>
          </div>
          <img src={photoUrl(current.id)} alt={current.title} width={journeyImageSizes[current.id]?.[0]} height={journeyImageSizes[current.id]?.[1]} decoding="async" />
          <div className="photo-viewer__bar">
            <button type="button" onClick={() => move(-1)}>← Previous</button>
            <span>{selected + 1} / {photos.length}</span>
            <button type="button" onClick={() => move(1)}>Next →</button>
          </div>
        </>}
      </dialog>
    </section>
  );
}
