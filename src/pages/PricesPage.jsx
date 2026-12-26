import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { useScrollReveal } from '../components/MotionPrimitives';

export default function PricesPage() {
  const { brand, pricing, coreSuburbs } = SITE_CONFIG;
  const [tab, setTab] = useState('all');
  useScrollReveal([tab]);

  const showAuto = tab === 'all' || tab === 'auto';
  const showManual = tab === 'all' || tab === 'manual';

  return (
    <main>
      <section className="page-hero theme-dark">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Sample Rates &bull; Tax Included</span>
          <h1 className="page-hero-title">
            Clear lesson <em>prices</em>
          </h1>
          <p className="page-hero-sub">
            Single 60-minute lessons or discounted blocks of 3, 5, and 10 lessons. Valid for 6 months from purchase (demo rates shown).
          </p>
        </div>
      </section>

      <section className="section theme-light">
        <div className="container">
          <div className="center-toggle">
            <div className="segmented-toggle" role="tablist" aria-label="Filter prices">
              {[
                { id: 'all', label: 'Compare Both' },
                { id: 'auto', label: 'Automatic' },
                { id: 'manual', label: 'Manual' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={tab === t.id ? 'active' : ''}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className={`compare-grid ${tab !== 'all' ? 'single' : ''}`}>
            {showAuto && (
              <div className="compare-card reveal">
                <div className="compare-head">
                  <div>
                    <span className="eyebrow">{pricing.auto.note}</span>
                    <h2>{pricing.auto.label}</h2>
                  </div>
                  <span className="compare-from">From $85</span>
                </div>
                <div className="compare-rows">
                  {pricing.auto.packages.map((p) => (
                    <div key={p.id} className={`compare-row ${p.popular ? 'highlight' : ''}`}>
                      <div>
                        <strong>{p.name}</strong>
                        <small>{p.count} &bull; ${p.perHour}/hr</small>
                      </div>
                      <div className="compare-price">
                        <b>${p.price}</b>
                        {p.save > 0 && <span className="save-pill">Save ${p.save}</span>}
                      </div>
                    </div>
                  ))}
                  <div className="compare-row">
                    <div>
                      <strong>Pre-test lesson</strong>
                      <small>Includes assessment</small>
                    </div>
                    <div className="compare-price">
                      <b>From {pricing.auto.preTest}</b>
                    </div>
                  </div>
                </div>
                <Link to="/#book" className="btn btn-gold btn-block">
                  Enquire About Automatic →
                </Link>
              </div>
            )}

            {showManual && (
              <div className="compare-card dark reveal">
                <div className="compare-head">
                  <div>
                    <span className="eyebrow eyebrow-gold">{pricing.manual.note}</span>
                    <h2>{pricing.manual.label}</h2>
                  </div>
                  <span className="compare-from gold">From $90</span>
                </div>
                <div className="compare-rows">
                  {pricing.manual.packages.map((p) => (
                    <div key={p.id} className={`compare-row ${p.popular ? 'highlight' : ''}`}>
                      <div>
                        <strong>{p.name}</strong>
                        <small>{p.count} &bull; ${p.perHour}/hr</small>
                      </div>
                      <div className="compare-price">
                        <b>${p.price}</b>
                        {p.save > 0 && <span className="save-pill">Save ${p.save}</span>}
                      </div>
                    </div>
                  ))}
                  <div className="compare-row">
                    <div>
                      <strong>Pre-test lesson</strong>
                      <small>Includes assessment</small>
                    </div>
                    <div className="compare-price">
                      <b>From {pricing.manual.preTest}</b>
                    </div>
                  </div>
                </div>
                <Link to="/#book" className="btn btn-gold btn-block">
                  Enquire About Manual →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section theme-dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">Good To Know</span>
            <h2 className="section-title">Payment &amp; package notes</h2>
          </div>
          <div className="info-cards-grid">
            <div className="info-card reveal">
              <h3>90 &amp; 120 Min Sessions</h3>
              <p>Longer lessons are available when learners want extra highway, parking, or test-route practice in one booking.</p>
            </div>
            <div className="info-card reveal">
              <h3>Prepaid Bookings</h3>
              <p>In a live deployment, lessons and packages are prepaid before bookings are confirmed. Sample packages are valid for 6 months.</p>
            </div>
            <div className="info-card reveal">
              <h3>Demo Payment Flow</h3>
              <p>No live payments or card details are collected in this demonstration site. Flexible payment methods can be configured per client.</p>
            </div>
            <div className="info-card reveal">
              <h3>Extended Areas</h3>
              <p>Lessons or tests outside the {coreSuburbs.length} core {brand.region} suburbs incur a small sample travel surcharge.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
