import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { useScrollReveal } from '../components/MotionPrimitives';

export default function FaqPage() {
  const { faqs, instructors } = SITE_CONFIG;
  const [query, setQuery] = useState('');
  useScrollReveal([]);

  const q = query.trim().toLowerCase();
  const filtered = faqs.filter(
    (f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
  );

  return (
    <main>
      <section className="page-hero theme-dark">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Help Center</span>
          <h1 className="page-hero-title">
            Frequently asked <em>questions</em>
          </h1>
          <p className="page-hero-sub">
            Clear sample answers about pricing, hours, logbook credits, enquiries, and test-day car hire.
          </p>
        </div>
      </section>

      <section className="section theme-light">
        <div className="container faq-container">
          <div className="suburb-search-bar large reveal">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              placeholder="Search questions (e.g. logbook, automatic, manual)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search FAQs"
            />
          </div>

          <div className="faq-list">
            {filtered.map((item, idx) => (
              <details key={item.q} className="faq-item light reveal" open={idx === 0 && !q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
            {!filtered.length && (
              <p className="empty-text" style={{ textAlign: 'center' }}>
                No questions match “{query}”. Feel free to use the enquiry form!
              </p>
            )}
          </div>

          <div className="faq-cta-card reveal">
            <h3>Still have a question?</h3>
            <p>
              Demo placeholders: {instructors.map((i) => `${i.shortName} (${i.phone})`).join(' or ')}, or submit a sample enquiry online.
            </p>
            <Link to="/#book" className="btn btn-gold">
              Ask Another Question →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
