import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { content } from '../data/content.js';
import BrandLogo from './BrandLogo.jsx';
import './MobileMenu.css';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function MobileMenu({ isOpen, onClose, returnFocusRef }) {
  const containerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog on open
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !containerRef.current) return;

      const focusable = Array.from(
        containerRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      returnFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-menu"
      ref={containerRef}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={content.nav.mobileMenuLabel}
    >
      <div className="mobile-menu__top">
        <span className="mobile-menu__wordmark" aria-label={content.site.wordmark}><BrandLogo /></span>
        <button
          ref={closeBtnRef}
          type="button"
          className="mobile-menu__close"
          onClick={onClose}
          aria-label={content.nav.menuCloseLabel}
        >
          {content.nav.menuCloseText}
        </button>
      </div>

        <nav className="mobile-menu__nav" aria-label={content.nav.mobilePrimaryLabel}>
        <ul className="mobile-menu__list">
          {content.nav.links.map((item, idx) => (
            <li key={item.path} className="mobile-menu__item">
              <NavLink
                to={item.path}
                end={item.path === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `mobile-menu__link${isActive ? ' is-active' : ''}`
                }
              >
                <span className="mobile-menu__index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.title}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mobile-menu__footer">
        {content.site.email.includes('[')
          ? <span className="mobile-menu__email">{content.site.email}</span>
          : <a href={`mailto:${content.site.email}`} className="mobile-menu__email">{content.site.email}</a>}
      </div>
    </div>
  );
}
