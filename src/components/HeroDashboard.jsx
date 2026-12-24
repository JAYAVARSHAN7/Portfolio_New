import { useEffect, useRef, useState } from 'react';
import { content } from '../data/content.js';
import useReducedMotion from './useReducedMotion.js';
import BrandLogo from './BrandLogo.jsx';

export function OrbitArtwork({ className = 'orbit-art' }) {
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.85" transform="translate(200 200) rotate(-28)">
        {Array.from({ length: 17 }, (_, i) => (
          <ellipse key={i} rx={25 + i * 9} ry={158 - i * 2.2} pathLength="1" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} rx="168" ry={22 + i * 15} pathLength="1" />
        ))}
      </g>
    </svg>
  );
}

const clock = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true,
});

export default function HeroDashboard() {
  const posterRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [time, setTime] = useState(() => clock.format(new Date()));
  const [highlight, setHighlight] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(clock.format(new Date())), 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || manualPause) return undefined;
    const timer = window.setInterval(() => setHighlight((value) => (value + 1) % content.home.highlights.length), 5000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, paused, manualPause]);

  function moveArtwork(event) {
    if (event.pointerType !== 'mouse' || reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    posterRef.current.style.setProperty('--art-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 12}px`);
    posterRef.current.style.setProperty('--art-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`);
  }

  function resetArtwork() {
    posterRef.current?.style.removeProperty('--art-x');
    posterRef.current?.style.removeProperty('--art-y');
  }

  return (
    <aside className="intro-poster dashboard" aria-label="Portfolio dashboard" ref={posterRef}
      onPointerMove={moveArtwork} onPointerLeave={() => { resetArtwork(); setPaused(false); }}
      onPointerEnter={() => setPaused(true)}>
      <div className="intro-poster__top">
        <span>Chennai · {time} IST</span>
        <div className="dashboard__controls">
          <span className="dashboard__counter" aria-live="off">
            {String(highlight + 1).padStart(2, '0')} / {content.home.highlights[highlight]}
          </span>
          <button type="button" className="dashboard__pause" aria-pressed={manualPause}
            aria-label={manualPause ? 'Resume highlight rotation' : 'Pause highlight rotation'}
            onClick={() => setManualPause(!manualPause)}>{manualPause ? '▶' : 'Ⅱ'}</button>
        </div>
      </div>
      <OrbitArtwork />
      <div className="intro-poster__bottom">
        <span className="dashboard__brand-stage" aria-label={`${content.site.name} logo`}>
          <BrandLogo className="dashboard__brand-logo" />
        </span>
        <div className="dashboard__details">
          <span>Currently building</span>
          <strong>{content.home.building}</strong>
          <span>{content.home.availabilityDate}</span>
        </div>
      </div>
    </aside>
  );
}
