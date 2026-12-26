import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
  const { brand, contact, instructors, authority, demoMode } = SITE_CONFIG;
  const [demoToast, setDemoToast] = useState('');

  const handleDemoPlaceholder = (label) => {
    setDemoToast(`${label}: ${demoMode.externalLinkNotice}`);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta-strip">
          <div>
            <span className="eyebrow eyebrow-gold">Ready to start driving?</span>
            <h2 className="footer-cta-title">Book your first lesson in {brand.region}</h2>
          </div>
          <div className="footer-cta-actions">
            <Link to="/#book" className="btn btn-gold">
              Book a Lesson
              <span aria-hidden="true">→</span>
            </Link>
            <Link to="/#book" className="btn btn-outline-light" title={demoMode.contactNotice}>
              Demo {contact.primaryPhone}
            </Link>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-badge" aria-label={brand.name}>
              <img src={brand.logo} alt={brand.name} />
            </Link>
            <p className="footer-desc">
              Dual-controlled automatic and manual driving lessons across {brand.regionDetail} with
              experienced male and female instructors. ({demoMode.badge})
            </p>
            <div className="footer-socials">
              <button
                type="button"
                onClick={() => handleDemoPlaceholder('Social Page')}
                className="social-pill"
                aria-label={`${brand.name} Social Preview (Demo)`}
                title={demoMode.externalLinkNotice}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
                </svg>
                Social (Demo)
              </button>
              <Link
                to="/#book"
                className="social-pill"
                aria-label={`Contact ${brand.name} via ${contact.email}`}
                title={`Demo email: ${contact.email}`}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                {contact.email}
              </Link>
              <button
                type="button"
                onClick={() => handleDemoPlaceholder('Map & Reviews')}
                className="social-pill"
                aria-label={`${brand.name} Sample Rating`}
                title={demoMode.externalLinkNotice}
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {brand.ratingScore}★ Demo
              </button>
            </div>
            {demoToast && (
              <p className="demo-inline-note" role="status">
                {demoToast}
              </p>
            )}
          </div>

          <div>
            <h4 className="footer-heading">Instructors (Sample)</h4>
            <ul className="footer-list">
              {instructors.map((inst) => (
                <li key={inst.id}>
                  <span className="footer-role">
                    {inst.shortName} — {inst.role}
                  </span>
                  <Link to="/#book" title={demoMode.contactNotice}>
                    {inst.phone}
                  </Link>
                </li>
              ))}
              <li>
                <span className="footer-role">Sample Hours</span>
                <span className="footer-muted">{contact.hours.weekdays}</span>
                <span className="footer-muted">{contact.hours.weekends}</span>
              </li>
              <li>
                <span className="footer-role">Demo Address</span>
                <span className="footer-muted">{contact.address}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/lessons">Lessons &amp; Test Prep</Link></li>
              <li><Link to="/prices">Pricing &amp; Packages</Link></li>
              <li><Link to="/areas">Lesson Areas</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
              <li><Link to="/technology-partner">Technology Partner</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Info &amp; Policies</h4>
            <ul className="footer-list">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleDemoPlaceholder('Vehicle Safety Checks')}
                >
                  Vehicle Safety Checks (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleDemoPlaceholder('School Policies')}
                >
                  School Policies (Demo)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => handleDemoPlaceholder('Terms & Conditions')}
                >
                  Terms &amp; Conditions (Demo)
                </button>
              </li>
              <li className="footer-muted-note">{authority.complianceNotice}</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} {brand.copyrightHolder}. Generic demonstration website.
          </p>
          <Link to="/technology-partner" className="powered-by" title="Technology Partner: JobGen.AI">
            POWERED BY JOBGEN.AI
          </Link>
        </div>
      </div>
    </footer>
  );
}
