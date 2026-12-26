import { useRef, useState } from 'react';
import './StoryStrip.css';

export default function StoryStrip({ items }) {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const tabRefs = useRef([]);
  const active = items.find((item) => item.id === activeId) || items[0];
  if (!active) return null;

  return (
    <section className="story-strip" aria-label="A few things about Jay">
      <div className="story-strip__tabs" role="tablist" aria-label="Personal story">
        {items.map((item, index) => <button key={item.id} ref={(node) => { tabRefs.current[index] = node; }} id={`story-tab-${item.id}`} type="button" role="tab"
          aria-selected={active.id === item.id} aria-controls="story-panel" tabIndex={active.id === item.id ? 0 : -1}
          onClick={() => setActiveId(item.id)} onKeyDown={(event) => {
            const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
            const destination = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1 : (index + direction + items.length) % items.length;
            if (!direction && event.key !== 'Home' && event.key !== 'End') return;
            event.preventDefault();
            setActiveId(items[destination].id);
            tabRefs.current[destination]?.focus();
          }}>{item.label}</button>)}
      </div>
      <div className="story-strip__panel" id="story-panel" role="tabpanel" aria-labelledby={`story-tab-${active.id}`}>
        <p>{active.body.split(/\s*\[(?:ADD|EDIT):/)[0]}</p>
      </div>
    </section>
  );
}
