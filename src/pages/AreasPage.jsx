import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { useScrollReveal } from '../components/MotionPrimitives';

export default function AreasPage() {
  const { brand, contact, authority, coreSuburbs, extendedSuburbs } = SITE_CONFIG;
  const [query, setQuery] = useState('');
  useScrollReveal([]);

  const q = query.trim().toLowerCase();
  const coreFiltered = coreSuburbs.filter((s) => s.toLowerCase().includes(q));
  const extFiltered = extendedSuburbs.filter((s) => s.toLowerCase().includes(q));

  return (
    <main>
      <section className="page-hero theme-dark">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Sample Pickup &amp; Test Routes</span>
          <h1 className="page-hero-title">
            Lesson <em>areas</em>
          </h1>
          <p className="page-hero-sub">
            Serving {brand.region} and {coreSuburbs.length} neighbouring sample suburbs with local pickup and drop-off.
          </p>
        </div>
      </section>

      <section className="section theme-light">
        <div className="container">
          <div className="suburb-search-bar large reveal">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              placeholder="Search sample suburbs (e.g. Oakridge, Riverdale)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search lesson area suburbs"
            />
          </div>

          <div className="areas-two-col">
            <div className="area-group-card reveal">
              <div className="area-group-head">
                <span className="area-badge ok">Standard Pickup</span>
                <h2>Core Suburbs ({coreFiltered.length})</h2>
              </div>
              <div className="suburb-chips left">
                {coreFiltered.map((s) => (
                  <span key={s} className="suburb-chip core">
                    <i>✓</i> {s}
                  </span>
                ))}
                {!coreFiltered.length && <p className="empty-text">No core suburbs match “{query}”.</p>}
              </div>
            </div>

            <div className="area-group-card warn reveal">
              <div className="area-group-head">
                <span className="area-badge warn">Extra Fee Applies</span>
                <h2>Extended Areas ({extFiltered.length})</h2>
              </div>
              <p className="area-note">
                Outside the standard pickup zone — an extra fee applies, or meet at {contact.meetingPoints}.
              </p>
              <div className="suburb-chips left">
                {extFiltered.map((s) => (
                  <span key={s} className="suburb-chip ext">
                    {s}
                  </span>
                ))}
                {!extFiltered.length && <p className="empty-text">No extended suburbs match “{query}”.</p>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section theme-dark">
        <div className="container">
          <div className="info-cards-grid">
            <div className="info-card reveal">
              <h3>Why the area matters</h3>
              <p>
                Lessons cover what {authority.testingAgency} assessors evaluate: traffic lights, roundabouts,
                quiet streets, multi-lane roads, intersections, hills, bends, and crests.
              </p>
            </div>
            <div className="info-card reveal">
              <h3>Easy meeting points</h3>
              <p>
                Living further out? Meet conveniently at {contact.meetingPoints}, or another
                agreed local spot to avoid travel surcharges.
              </p>
            </div>
            <div className="info-card reveal">
              <h3>Sample operating hours</h3>
              <p>
                {contact.hours.weekdays}, and {contact.hours.weekends}. Lessons outside standard
                hours may attract a surcharge.
              </p>
            </div>
          </div>
          <div className="center-action reveal" style={{ marginTop: '36px' }}>
            <Link to="/#book" className="btn btn-gold btn-lg">
              Ask About Your Suburb →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
