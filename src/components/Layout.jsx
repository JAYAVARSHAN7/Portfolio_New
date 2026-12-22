import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { content } from '../data/content.js';
import MobileMenu from './MobileMenu.jsx';
import BrandLogo from './BrandLogo.jsx';
import SiteFooter from './SiteFooter.jsx';
import CommandPalette from './CommandPalette.jsx';
import './Layout.css';

export default function Layout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [aboutTheme, setAboutTheme] = useState('dark');
  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const closePalette = useCallback(() => setPaletteOpen(false), []);
  const menuTriggerRef = useRef(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  // Close mobile menu and scroll to top on every route change
  useEffect(() => {
    setMenuOpen(false);
    const focusId = new URLSearchParams(location.search).get('focus');
    const target = focusId ? document.getElementById(focusId) : null;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
    } else {
      window.scrollTo(0, 0);
    }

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
      : `${content.site.pageTitleSuffix} — Personal Portfolio`;
  }, [location.pathname, location.search]);

  const isHome = location.pathname === '/';
  const isAbout = location.pathname === '/about';
  const aboutLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills-projects', label: 'Projects' },
    { path: '/other-side', label: 'Gallery' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <div className={`site-shell${isAbout ? ` site-shell--about site-shell--about-${aboutTheme}` : ''}`}>
      <a href="#main-content" className="skip-link" onClick={(event) => {
        event.preventDefault();
        document.getElementById('main-content')?.focus();
      }}>
        {content.nav.skipLabel}
      </a>

      <header className="site-header">
        <div className="site-header__inner">
          <NavLink to="/" end className="brand-wordmark" aria-label={`${content.site.name} home`}>
            {isAbout ? <span className="about-brand">
              <strong><i aria-hidden="true" />{content.site.name}</strong>
              <small>Electronics &amp; Communication</small>
            </span> : <BrandLogo />}
          </NavLink>

          <nav className="primary-nav" aria-label={content.nav.primaryLabel}>
            <ul className="primary-nav__list">
              {(isAbout ? aboutLinks : content.nav.links.filter((item) => item.path !== '/contact')).map((item) => (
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
            <span className="menu-toggle__label">{content.nav.menuLabel}</span>
            <span className="menu-toggle__bars" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>

          <div className="header-actions">
            {isAbout ? <button type="button" className="about-theme-toggle"
              aria-label={aboutTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              onClick={() => setAboutTheme((theme) => theme === 'dark' ? 'light' : 'dark')}>
              {aboutTheme === 'dark' ? '☼' : '☾'}
            </button> : <button type="button" className="command-trigger" onClick={openPalette} aria-label="Open page search" title="Search pages (Ctrl+K)">Ctrl K</button>}
            {!isAbout && <NavLink to="/contact" className="edge-contact">
              {content.nav.contactEdgeLabel}<span aria-hidden="true"> ↗</span>
            </NavLink>}
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        returnFocusRef={menuTriggerRef}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className={`site-main${isHome ? ' site-main--home' : ''}`}
      >
        <div key={location.pathname} className="route-transition">
          <Outlet />
        </div>
      </main>

      <SiteFooter />
      <CommandPalette open={paletteOpen} onOpen={openPalette} onClose={closePalette} />
    </div>
  );
}
