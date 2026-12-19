import { useEffect, useRef, useState } from 'react';
import BrandLogo from './BrandLogo.jsx';
import { OrbitArtwork } from './HeroDashboard.jsx';
import useReducedMotion from './useReducedMotion.js';

function shouldShowIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try { return !sessionStorage.getItem('portfolio-intro-seen'); }
  catch { return false; }
}

export default function MotionChrome({ pathname }) {
  const reduced = useReducedMotion();
  const [intro, setIntro] = useState(shouldShowIntro);
  const [wiping, setWiping] = useState(false);
  const previousPath = useRef(pathname);
  const skipRef = useRef(null);
  const cursorRef = useRef(null);

  useEffect(() => {
    if (!intro) return undefined;
    if (reduced) { setIntro(false); return undefined; }
    const previous = document.activeElement;
    try { sessionStorage.setItem('portfolio-intro-seen', '1'); } catch { /* Storage may be disabled. */ }
    skipRef.current?.focus();
    function skip(event) {
      if (event.key === 'Escape') setIntro(false);
      if (event.key === 'Tab') { event.preventDefault(); skipRef.current?.focus(); }
    }
    window.addEventListener('keydown', skip);
    const timer = window.setTimeout(() => setIntro(false), 1500);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', skip);
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [intro, reduced]);

  useEffect(() => {
    if (reduced) { previousPath.current = pathname; setWiping(false); return undefined; }
    if (previousPath.current === pathname) return undefined;
    previousPath.current = pathname;
    setWiping(true);
    const timer = window.setTimeout(() => setWiping(false), 460);
    return () => window.clearTimeout(timer);
  }, [pathname, reduced]);

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine) and (hover: hover)').matches) return undefined;
    const cursor = cursorRef.current;
    function move(event) {
      const interactive = event.target instanceof Element && event.target.closest('a, button, [role="option"]');
      cursor.classList.toggle('is-visible', Boolean(interactive));
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    }
    function hide() { cursor.classList.remove('is-visible'); }
    document.body.classList.add('custom-cursor-ready');
    window.addEventListener('pointermove', move);
    window.addEventListener('keydown', hide);
    document.documentElement.addEventListener('pointerleave', hide);
    return () => {
      document.body.classList.remove('custom-cursor-ready');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('keydown', hide);
      document.documentElement.removeEventListener('pointerleave', hide);
      hide();
    };
  }, [reduced]);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} aria-hidden="true"><span /></div>
      {intro && !reduced && (
        <div className="intro-screen" role="dialog" aria-modal="true" aria-label="Portfolio introduction">
          <OrbitArtwork className="intro-screen__orbit" />
          <BrandLogo className="intro-screen__logo" />
          <button type="button" ref={skipRef} onClick={() => setIntro(false)}>Skip intro</button>
        </div>
      )}
      {wiping && !reduced && <div className="page-wipe" aria-hidden="true"><BrandLogo /></div>}
    </>
  );
}
