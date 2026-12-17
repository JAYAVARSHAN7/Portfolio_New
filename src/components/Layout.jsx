import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { content } from '../data/content.js';
import MobileMenu from './MobileMenu.jsx';
import './Layout.css';

export default function Layout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  // Close mobile menu and scroll to top on every route change
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);

    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', content.site.metaDescription);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', content.site.name);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', content.site.metaDescription);
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.setAttribute('content', content.site.ogImage);

    const activeRoute = content.nav.links.find(
      (link) => link.path === location.pathname
    );
    document.title = activeRoute && activeRoute.path !== '/'
      ? `${activeRoute.title} — ${content.site.pageTitleSuffix}`
      : `${content.site.pageTitleSuffix} — ${content.site.role}`;
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        {content.nav.skipLabel}
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to="/" end className="brand-wordmark">
            {content.site.wordmark}
          </NavLink>

          <nav className="primary-nav" aria-label="Primary">
            <ul className="primary-nav__list">
              {content.nav.links.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `primary-nav__link${isActive ? ' is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button
            ref={menuTriggerRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={content.nav.menuOpenLabel}
            onClick={() => setMenuOpen(true)}
          >
            <span className="menu-toggle__label">Menu</span>
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        returnFocusRef={menuTriggerRef}
      />

      <Link
        to="/socials"
        className="edge-contact"
        aria-label={`${content.nav.contactEdgeLabel} — go to socials and contact page`}
      >
        <span className="edge-contact__line" aria-hidden="true" />
        <span>{content.nav.contactEdgeLabel}</span>
        <span className="edge-contact__line" aria-hidden="true" />
      </Link>

      <main
        id="main-content"
        className={`site-main${isHome ? ' site-main--home' : ''}`}
      >
        <div key={location.pathname} className="route-transition">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <div className="site-footer__inner">
          <div className="site-footer__left">
            <span className="site-footer__brand">{content.site.name}</span>
            <span className="site-footer__sep" aria-hidden="true">
              /
            </span>
            <span className="site-footer__role">{content.site.role}</span>
          </div>

          <div className="site-footer__right">
            {content.site.email.includes('[')
              ? <span>{content.site.email}</span>
              : <a href={`mailto:${content.site.email}`} className="site-footer__link">{content.site.email}</a>}
            <span className="site-footer__copy">
              © {content.site.copyrightYear}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
