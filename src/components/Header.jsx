import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/lessons', label: 'Lessons' },
  { to: '/prices', label: 'Prices' },
  { to: '/areas', label: 'Areas' },
  { to: '/faq', label: 'FAQs' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { brand, contact, demoMode, instructors } = SITE_CONFIG;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="top-utility-bar">
          <div className="container top-utility-inner">
            <span>
              {demoMode.enabled && (
                <span className="demo-pill" title={demoMode.bannerText}>
                  {demoMode.badge}
                </span>
              )}
              {brand.regionDetail} &bull; {brand.experienceTagline}
            </span>
            <span className="utility-right">
              {contact.hours.summary} &bull; Demo Line{' '}
              <Link to="/#book" title={demoMode.contactNotice}>
                {contact.primaryPhone}
              </Link>
            </span>
          </div>
        </div>

        <div className="header-wrap">
          <div className="header-inner">
            <Link to="/" className="brand-link" aria-label={`${brand.name} home`}>
              <img src={brand.logo} alt={brand.name} />
            </Link>

            <nav className="desktop-nav" aria-label="Primary navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="header-actions">
              <Link
                to="/#book"
                className="btn btn-gold btn-sm header-call"
                title={demoMode.contactNotice}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {contact.primaryPhone}
              </Link>

              <button
                type="button"
                className={`menu-toggle ${menuOpen ? 'open' : ''}`}
                onClick={() => setMenuOpen((v) => !v)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-drawer-backdrop" onClick={() => setMenuOpen(false)} />
        <div className="mobile-drawer-panel">
          <div className="mobile-drawer-links">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => (isActive ? 'active' : '')}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mobile-drawer-cta">
            <p className="drawer-label">Demo contact placeholders</p>
            {instructors.map((inst, idx) => (
              <Link
                key={inst.id}
                to="/#book"
                onClick={() => setMenuOpen(false)}
                className={`btn ${idx === 0 ? 'btn-gold' : 'btn-outline-light'} btn-block`}
              >
                {inst.shortName} ({inst.role}): {inst.phone}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
