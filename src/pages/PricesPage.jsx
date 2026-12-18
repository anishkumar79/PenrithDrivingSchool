import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PRICING } from '../data/schoolData';
import { useScrollReveal } from '../components/MotionPrimitives';

export default function PricesPage() {
  const [tab, setTab] = useState('all');
  useScrollReveal([tab]);

  const showAuto = tab === 'all' || tab === 'auto';
  const showManual = tab === 'all' || tab === 'manual';

  return (
    <main>
      <section className="page-hero theme-dark">
        <div className="container">
          <span className="eyebrow eyebrow-gold">GST Included &bull; No Hidden Fees</span>
          <h1 className="page-hero-title">
            Clear lesson <span className="text-gold">prices</span>
          </h1>
          <p className="page-hero-sub">
            Single 60-minute lessons or discounted blocks of 3, 5, and 10 lessons. Valid for 6 months from purchase.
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
                    <span className="eyebrow">Geoff or Marina</span>
                    <h2>Automatic</h2>
                  </div>
                  <span className="compare-from">From $85</span>
                </div>
                <div className="compare-rows">
                  {PRICING.auto.packages.map((p) => (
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
                      <b>From $100</b>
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
                    <span className="eyebrow eyebrow-gold">With Geoff</span>
                    <h2>Manual</h2>
                  </div>
                  <span className="compare-from gold">From $90</span>
                </div>
                <div className="compare-rows">
                  {PRICING.manual.packages.map((p) => (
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
                      <b>From $105</b>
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
              <p>Longer lessons are available when you want extra highway, parking, or test-route practice in one booking.</p>
            </div>
            <div className="info-card reveal">
              <h3>Prepaid Bookings</h3>
              <p>Lessons and packages must be prepaid before bookings are confirmed or reserved. Packages are valid for 6 months.</p>
            </div>
            <div className="info-card reveal">
              <h3>Avoid Extra Fees</h3>
              <p>Direct bank/internet transfer, EFTPOS, or card over the phone avoid extra fees. PayPal orders incur processing fees.</p>
            </div>
            <div className="info-card reveal">
              <h3>Extended Areas</h3>
              <p>Lessons or tests outside our normal 22 core Penrith suburbs incur a small surcharge. Contact us for an exact quote.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
