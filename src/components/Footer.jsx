import React from 'react';
import { Link } from 'react-router-dom';
import {
  EMAIL_ADDRESS,
  FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  INSPECTIONS_URL,
  POLICIES_URL,
  TERMS_URL,
} from '../data/schoolData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta-strip">
          <div>
            <span className="eyebrow eyebrow-gold">Ready to start driving?</span>
            <h2 className="footer-cta-title">Book your first lesson in Penrith</h2>
          </div>
          <div className="footer-cta-actions">
            <Link to="/#book" className="btn btn-gold">
              Book a Lesson
              <span aria-hidden="true">→</span>
            </Link>
            <a href="tel:0426446955" className="btn btn-outline-light">
              Call 0426 446 955
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-badge" aria-label="Penrith Driving School">
              <img src="/assets/logo.webp" alt="Penrith Driving School" />
            </Link>
            <p className="footer-desc">
              Dual-controlled automatic and manual driving lessons across Penrith &amp; surrounding
              suburbs with experienced male and female instructors.
            </p>
            <div className="footer-socials">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="Penrith Driving School on Facebook"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
                </svg>
                Facebook
              </a>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="social-pill"
                aria-label="Email Penrith Driving School via Gmail"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Gmail
              </a>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="social-pill"
                aria-label="Penrith Driving School on Google Maps"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                4.8★ Google
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Instructors</h4>
            <ul className="footer-list">
              <li>
                <span className="footer-role">Geoff — Auto &amp; Manual</span>
                <a href="tel:0426446955">0426 446 955</a>
              </li>
              <li>
                <span className="footer-role">Marina — Automatic</span>
                <a href="tel:0433377173">0433 377 173</a>
              </li>
              <li>
                <span className="footer-role">Hours</span>
                <span className="footer-muted">Mon–Fri: 7am – 6pm</span>
                <span className="footer-muted">Sat–Sun: 7am – 1pm</span>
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
              <li><a href={INSPECTIONS_URL} target="_blank" rel="noreferrer">Pre-purchase Car Inspections</a></li>
              <li><a href={POLICIES_URL} target="_blank" rel="noreferrer">School Policies</a></li>
              <li><a href={TERMS_URL} target="_blank" rel="noreferrer">Terms &amp; Conditions</a></li>
              <li className="footer-muted-note">
                To report misconduct by a driving instructor, call Transport for NSW on <strong>131 500</strong>.
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {new Date().getFullYear()} Penrith Driving School. All rights reserved.</p>
          <Link
            to="/technology-partner"
            className="powered-by"
            title="Technology Partner: JobGen.AI"
          >
            POWERED BY JOBGEN.AI
          </Link>
        </div>
      </div>
    </footer>
  );
}
