import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CORE_SUBURBS,
  EMAIL_ADDRESS,
  EXTENDED_SUBURBS,
  FACEBOOK_REVIEWS_URL,
  FAQS,
  GALLERY,
  GOOGLE_MAPS_URL,
  INSTRUCTORS,
  LESSON_CATEGORIES,
  PRICING,
  REVIEWS_HIGHLIGHTS,
} from '../data/schoolData';
import {
  AnimatedCounter,
  TiltCard,
  useScrollReveal,
} from '../components/MotionPrimitives';

const MARQUEE_ITEMS = [
  'AUTOMATIC LESSONS',
  'MANUAL LESSONS',
  'DUAL CONTROLS',
  'PRE-TEST ASSESSMENTS',
  '3-FOR-1 LOGBOOK HOURS',
  'MALE & FEMALE INSTRUCTORS',
  '7 DAYS A WEEK',
  '4.8★ GOOGLE RATED',
];

export default function HomePage() {
  const [transmission, setTransmission] = useState('auto');
  const [logbookLessons, setLogbookLessons] = useState(5);
  const [suburbQuery, setSuburbQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    car: 'Automatic',
    pack: '5-Lesson Block ($415)',
    suburb: '',
    message: '',
  });

  useScrollReveal([transmission]);

  const activePricing = PRICING[transmission];
  const logbookCredit = logbookLessons * 3;
  const logbookPct = Math.round((logbookCredit / 120) * 100);

  const suburbResults = useMemo(() => {
    const q = suburbQuery.trim().toLowerCase();
    if (!q) {
      return {
        core: CORE_SUBURBS,
        extended: EXTENDED_SUBURBS.slice(0, 6),
        exactStatus: null,
      };
    }
    const core = CORE_SUBURBS.filter((s) => s.toLowerCase().includes(q));
    const extended = EXTENDED_SUBURBS.filter((s) => s.toLowerCase().includes(q));
    const exactStatus =
      core.length > 0 ? 'core' : extended.length > 0 ? 'extended' : 'none';
    return { core, extended, exactStatus };
  }, [suburbQuery]);

  const handleSelectPackage = (pkg) => {
    setForm((prev) => ({
      ...prev,
      car: activePricing.label,
      pack: `${pkg.name} — ${pkg.count} ($${pkg.price})`,
    }));
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const buildSummaryText = () =>
    [
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Transmission: ${form.car}`,
      `Package: ${form.pack}`,
      form.suburb ? `Suburb: ${form.suburb}` : null,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const body = buildSummaryText();
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
      `Lesson Enquiry — ${form.car}`
    )}&body=${encodeURIComponent(body)}`;
  };

  const targetSmsPhone = '0426446955';

  return (
    <main className="page-home">
      {/* 1. DARK — Full-bleed Hero */}
      <section className="hero-section theme-dark">
        <div className="hero-media">
          <video
            src="/assets/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            poster="/assets/IMG_8616-1.webp"
            onError={(e) => e.currentTarget.remove()}
          />
          <div className="hero-scrim" aria-hidden="true" />
        </div>

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              Penrith &amp; Surrounding Suburbs &bull; 4.8★ Google Rated
            </div>

            <h1 className="hero-title">
              Learning to drive, <em>done right.</em>
            </h1>

            <p className="hero-subtitle">
              Automatic and manual lessons in dual-controlled cars with Geoff and Marina — calm,
              unhurried instruction focused on safe driving for life, not just passing a test.
            </p>

            <div className="hero-ctas">
              <a href="#book" className="btn btn-gold btn-lg">
                Enquire about lessons
                <span aria-hidden="true">→</span>
              </a>
              <a href="#pricing" className="btn btn-outline-light btn-lg">
                See lesson prices
              </a>
            </div>

            <div className="hero-instructor-chips">
              <a href="tel:0426446955" className="mini-chip">
                <img src="/assets/geoff.jpg" alt="" />
                <span>
                  <b>Geoff</b> &bull; Auto &amp; Manual &bull; 0426 446 955
                </span>
              </a>
              <a href="tel:0433377173" className="mini-chip">
                <img src="/assets/marina.jpg" alt="" />
                <span>
                  <b>Marina</b> &bull; Automatic &bull; 0433 377 173
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="container hero-metrics-bar">
          <div className="metric-item">
            <AnimatedCounter target={60} suffix="+" />
            <span>Years combined driving experience</span>
          </div>
          <div className="metric-item">
            <AnimatedCounter target={7} suffix=" days" />
            <span>Monday to Sunday availability</span>
          </div>
          <div className="metric-item">
            <AnimatedCounter target={3} suffix="-for-1" />
            <span>NSW logbook hours (conditions apply)</span>
          </div>
          <div className="metric-item">
            <AnimatedCounter target={5} suffix="★" />
            <span>Safety rated dual-control cars</span>
          </div>
        </div>
      </section>

      {/* Gold Ticker */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="marquee-item">
                  {item} <i className="marquee-sep">&bull;</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. LIGHT — Lesson Pricing */}
      <section className="section theme-light" id="pricing">
        <div className="container">
          <div className="section-head split-head reveal">
            <div>
              <span className="eyebrow">All Prices Include GST</span>
              <h2 className="section-title">
                Straightforward <em>lesson prices</em>
              </h2>
            </div>

            <div className="segmented-toggle" role="tablist" aria-label="Transmission type">
              <button
                type="button"
                role="tab"
                aria-selected={transmission === 'auto'}
                className={transmission === 'auto' ? 'active' : ''}
                onClick={() => setTransmission('auto')}
              >
                Automatic
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={transmission === 'manual'}
                className={transmission === 'manual' ? 'active' : ''}
                onClick={() => setTransmission('manual')}
              >
                Manual
              </button>
            </div>
          </div>

          <p className="pricing-meta reveal">
            Showing <strong>{activePricing.label}</strong> ({activePricing.note}) &bull; Pre-test
            lessons from <strong>{activePricing.preTest}</strong> &bull; 90 &amp; 120 minute
            sessions also available.
          </p>

          <div className="pricing-grid">
            {activePricing.packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`price-card reveal ${pkg.popular ? 'is-popular' : ''}`}
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                {pkg.popular && <span className="popular-badge">Popular Choice</span>}
                <div className="price-card-top">
                  <h3>{pkg.name}</h3>
                  <span className="price-count">{pkg.count}</span>
                </div>
                <div className="price-amount">
                  <span className="currency">$</span>
                  <span className="num">{pkg.price}</span>
                </div>
                <div className="price-sub">
                  ${pkg.perHour} per hour
                  {pkg.save > 0 ? (
                    <span className="save-pill">Save ${pkg.save}</span>
                  ) : (
                    <span className="save-pill neutral">Single lesson</span>
                  )}
                </div>
                <ul className="price-features">
                  <li>Dual-controlled 5★ safety car</li>
                  <li>Local pickup across 22 Penrith suburbs</li>
                  <li>{pkg.save > 0 ? 'Valid 6 months from purchase' : 'GST included — no hidden fees'}</li>
                </ul>
                <button
                  type="button"
                  className={`btn btn-block ${pkg.popular ? 'btn-gold' : 'btn-dark'}`}
                  onClick={() => handleSelectPackage(pkg)}
                >
                  Enquire about this
                </button>
              </div>
            ))}
          </div>

          <div className="section-foot-note reveal">
            <span>
              Lessons &amp; blocks are prepaid before booking. Bank transfer, EFTPOS &amp; phone card avoid extra fees.
            </span>
            <Link to="/prices" className="text-link">
              Full price list &amp; payment notes →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. DARK — Lessons Showcase */}
      <section className="section theme-dark" id="lessons">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">From First Drive To Test Day</span>
            <h2 className="section-title">
              Pick the lesson <em>you need</em>
            </h2>
          </div>

          <div className="editorial-rows">
            {LESSON_CATEGORIES.map((cat) => (
              <Link to={cat.link} key={cat.id} className="editorial-row reveal">
                <span className="row-num">{cat.num}</span>
                <div className="row-main">
                  <h3>{cat.title}</h3>
                  <p>{cat.short}</p>
                </div>
                <div className="row-preview" aria-hidden="true">
                  <img src={cat.image} alt="" loading="lazy" />
                </div>
                <div className="row-right">
                  <span className="row-price">{cat.priceTag}</span>
                  <span className="row-arrow" aria-hidden="true">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIGHT — Google Reviews */}
      <section className="section theme-light" id="reviews">
        <div className="container">
          <div className="reviews-banner reveal">
            <div className="rating-score-block">
              <div className="rating-big">4.8</div>
              <div>
                <div className="stars-row" aria-label="4.8 out of 5 stars">
                  ★★★★★
                </div>
                <p>Google Maps &bull; Penrith NSW</p>
              </div>
            </div>
            <div className="reviews-banner-copy">
              <span className="eyebrow">Local Reputation</span>
              <h2 className="section-title">
                What Penrith families <em>say about us</em>
              </h2>
            </div>
            <div className="reviews-banner-actions">
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold"
              >
                Read Google Reviews →
              </a>
              <a
                href={FACEBOOK_REVIEWS_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-dark"
              >
                Facebook Reviews
              </a>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS_HIGHLIGHTS.map((r, i) => (
              <article
                key={r.id}
                className="review-card reveal"
                style={{ transitionDelay: `${i * 85}ms` }}
              >
                <div className="review-card-top">
                  <span className="stars-row">★★★★★</span>
                  <span className="review-tag">{r.tag}</span>
                </div>
                <p className="review-quote">“{r.quote}”</p>
                <footer className="review-meta">
                  <strong>{r.author}</strong>
                  <span>{r.source}</span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DARK — Meet Your Instructors */}
      <section className="section theme-dark" id="instructors">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">Local Instructors &bull; Male &amp; Female</span>
            <h2 className="section-title">
              Meet Geoff <em>&amp; Marina</em>
            </h2>
            <p className="section-subtitle">
              We don’t answer phone calls while teaching — that time belongs to the student in the car. Send a text and we’ll reply between lessons.
            </p>
          </div>

          <div className="instructors-grid">
            {INSTRUCTORS.map((inst, i) => (
              <TiltCard
                key={inst.id}
                className={`instructor-3d reveal ${inst.accent}`}
                style={{ transitionDelay: `${i * 110}ms` }}
              >
                <div className="instructor-photo-wrap">
                  <img src={inst.image} alt={`${inst.name} — ${inst.role}`} loading="lazy" />
                  <span className="instructor-role-pill">{inst.role}</span>
                </div>
                <div className="instructor-body">
                  <div className="instructor-head">
                    <h3>{inst.name}</h3>
                    <span className="verified-dot">RMS Accredited</span>
                  </div>
                  <p className="instructor-bio">{inst.bio}</p>
                  <div className="instructor-tags">
                    {inst.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="instructor-actions">
                    <a href={`tel:${inst.tel}`} className="btn btn-gold">
                      Call {inst.phone}
                    </a>
                    <a
                      href={`sms:${inst.tel}?body=${encodeURIComponent(
                        `Hi ${inst.name}, I'd like to ask about driving lessons.`
                      )}`}
                      className="btn btn-outline-light"
                    >
                      Text {inst.name}
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LIGHT — Logbook Calculator + On The Road Gallery */}
      <section className="section theme-light" id="logbook">
        <div className="container">
          <div className="calc-gallery-split">
            <div className="calc-panel reveal">
              <span className="eyebrow">Under-25 Learner Drivers</span>
              <h2 className="section-title">
                3-for-1 logbook <em>hours</em>
              </h2>
              <p className="calc-desc">
                If you are under 25, every 1-hour structured lesson with an accredited instructor
                counts as <strong>3 hours</strong> in your NSW logbook (up to 10 lesson hours = 30
                logbook hours).
              </p>

              <div className="slider-box">
                <div className="slider-labels">
                  <span>Structured lessons taken</span>
                  <strong>
                    {logbookLessons} {logbookLessons === 1 ? 'hour' : 'hours'}
                  </strong>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={logbookLessons}
                  onChange={(e) => setLogbookLessons(Number(e.target.value))}
                  aria-label="Structured lesson hours"
                  className="gold-slider"
                />
                <div className="slider-ticks" aria-hidden="true">
                  <span>1 hr</span>
                  <span>5 hrs</span>
                  <span>10 hrs (max)</span>
                </div>
              </div>

              <div className="calc-results">
                <div className="calc-stat">
                  <span className="calc-stat-num">{logbookCredit}</span>
                  <span>Logbook hours recorded</span>
                </div>
                <div className="calc-stat accent">
                  <span className="calc-stat-num">+{logbookLessons * 2}</span>
                  <span>Bonus hours credited</span>
                </div>
              </div>

              <div className="progress-meter">
                <div className="progress-meta">
                  <span>Toward 120-hour NSW logbook target</span>
                  <b>{logbookPct}%</b>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${logbookPct}%` }} />
                </div>
              </div>
              <p className="calc-fineprint">*Conditions apply under Transport for NSW logbook rules.</p>
            </div>

            <div className="gallery-panel reveal">
              <div className="gallery-header">
                <span className="eyebrow">Our Vehicles &amp; Training</span>
                <h3>
                  On the road <em>with us</em>
                </h3>
              </div>
              <div className="bento-gallery">
                {GALLERY.map((item, idx) => (
                  <button
                    type="button"
                    key={item.src}
                    className={`bento-tile reveal ${idx === 0 ? 'bento-wide' : ''}`}
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    onClick={() => setLightboxItem(item)}
                  >
                    <img src={item.src} alt={item.title} loading="lazy" />
                    <div className="bento-overlay">
                      <span className="bento-tag">{item.tag}</span>
                      <strong>{item.title}</strong>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DARK — How Lessons Work */}
      <section className="section theme-dark" id="how-it-works">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">How We Teach</span>
            <h2 className="section-title">
              From quiet streets <em>to test day</em>
            </h2>
          </div>

          <div className="journey-grid">
            {[
              {
                num: '01',
                title: 'Send a text or enquiry',
                desc: 'Let us know whether you want automatic or manual, your suburb, and the times that suit. We reply between lessons.',
              },
              {
                num: '02',
                title: 'Build skills at your pace',
                desc: 'New drivers start on quieter residential streets before progressing to roundabouts, hills, multi-lane roads, and highway traffic.',
              },
              {
                num: '03',
                title: 'Sit your test prepared',
                desc: 'Practise pre-test assessments aligned with Service NSW criteria, with our dual-controlled car available for test day (conditions apply).',
              },
            ].map((step, i) => (
              <div
                key={step.num}
                className="journey-card reveal"
                style={{ transitionDelay: `${i * 90}ms` }}
              >
                <span className="journey-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="feature-strip reveal">
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <div>
                <b>Dual-controlled cars</b>
                <small>Modern 5★ safety rated vehicles</small>
              </div>
            </div>
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              <div>
                <b>Mechanic maintained</b>
                <small>Geoff is a licensed motor mechanic</small>
              </div>
            </div>
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </span>
              <div>
                <b>Test day car hire</b>
                <small>Conditions apply — enquire early</small>
              </div>
            </div>
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                </svg>
              </span>
              <div>
                <b>Gift certificates</b>
                <small>Single lessons or lesson blocks</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LIGHT — Suburb Coverage Checker */}
      <section className="section theme-light" id="areas">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Local Pickup Coverage</span>
            <h2 className="section-title">
              Where we <em>teach</em>
            </h2>
            <p className="section-subtitle">
              Standard pickup across 22 Penrith suburbs. Living further out? Meet us at Penrith Station or Jamison Park.
            </p>
          </div>

          <div className="suburb-checker reveal">
            <div className="suburb-search-bar">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="search"
                placeholder="Type your suburb (e.g. Jordan Springs, St Clair, Emu Plains)..."
                value={suburbQuery}
                onChange={(e) => setSuburbQuery(e.target.value)}
                aria-label="Search suburbs"
              />
              {suburbQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSuburbQuery('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            {suburbResults.exactStatus === 'core' && (
              <div className="status-banner is-ok">
                Standard local pickup is available in this suburb.
              </div>
            )}
            {suburbResults.exactStatus === 'extended' && (
              <div className="status-banner is-warn">
                Outside our normal pickup area — an extra fee applies, or meet us at Penrith Station / Jamison Park.
              </div>
            )}
            {suburbResults.exactStatus === 'none' && (
              <div className="status-banner is-info">
                Not listed? Contact us or meet us at Penrith Station or Jamison Park to start your lesson.
              </div>
            )}

            <div className="suburb-chips">
              {suburbResults.core.map((s) => (
                <span key={s} className="suburb-chip core">
                  <i>✓</i> {s}
                </span>
              ))}
              {suburbResults.extended.map((s) => (
                <span key={s} className="suburb-chip ext">
                  {s} <small>extra fee</small>
                </span>
              ))}
            </div>

            <div className="center-action">
              <Link to="/areas" className="text-link">
                See full pickup areas &amp; meeting spots →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DARK — Booking Form & FAQ */}
      <section className="section theme-dark" id="book">
        <div className="container">
          <div className="booking-split">
            <div className="booking-info reveal">
              <span className="eyebrow eyebrow-gold">Get In Touch</span>
              <h2 className="section-title">
                Ask about a <em>lesson</em>
              </h2>
              <p className="booking-desc">
                An online enquiry is not a confirmed booking — we’ll get back to you to discuss what
                you need and agree on a time.
              </p>

              <div className="quick-contact-cards">
                <a href="tel:0426446955" className="qc-card">
                  <span>Geoff &bull; Auto &amp; Manual</span>
                  <strong>0426 446 955</strong>
                </a>
                <a href="tel:0433377173" className="qc-card">
                  <span>Marina &bull; Automatic</span>
                  <strong>0433 377 173</strong>
                </a>
              </div>

              <div className="mini-faqs">
                {FAQS.slice(0, 4).map((item) => (
                  <details key={item.q} className="faq-item dark">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
                <Link to="/faq" className="text-link text-link-gold">
                  Read all {FAQS.length} FAQs →
                </Link>
              </div>
            </div>

            <div className="booking-form-card reveal">
              <h3>Send an enquiry</h3>
              <p className="form-sub">Opens your email draft, or tap SMS to text us between lessons.</p>

              {submitted && (
                <div className="form-toast" role="status">
                  Email draft opened. Prefer texting?{' '}
                  <a
                    href={`sms:${targetSmsPhone}?body=${encodeURIComponent(buildSummaryText())}`}
                  >
                    Tap here to send as SMS →
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} className="pro-form">
                <div className="form-row">
                  <label>
                    <span>Your name *</span>
                    <input
                      name="Name"
                      required
                      placeholder="Alex Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </label>
                  <label>
                    <span>Phone number *</span>
                    <input
                      name="Phone"
                      type="tel"
                      required
                      placeholder="04XX XXX XXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-row">
                  <label>
                    <span>Transmission</span>
                    <select
                      name="Car"
                      value={form.car}
                      onChange={(e) => setForm({ ...form, car: e.target.value })}
                    >
                      <option>Automatic</option>
                      <option>Manual</option>
                    </select>
                  </label>
                  <label>
                    <span>Lesson option</span>
                    <select
                      name="Package"
                      value={form.pack}
                      onChange={(e) => setForm({ ...form, pack: e.target.value })}
                    >
                      <option>1 Lesson (60 min)</option>
                      <option>3-Lesson Block</option>
                      <option>5-Lesson Block</option>
                      <option>10-Lesson Block</option>
                      <option>Pre-test lesson / Car hire</option>
                      <option>Gift Certificate</option>
                    </select>
                  </label>
                </div>

                <label>
                  <span>Suburb</span>
                  <input
                    name="Suburb"
                    placeholder="e.g. Penrith, Glenmore Park, Jordan Springs"
                    value={form.suburb}
                    onChange={(e) => setForm({ ...form, suburb: e.target.value })}
                  />
                </label>

                <label>
                  <span>Preferred days, times &amp; notes</span>
                  <textarea
                    name="Message"
                    rows={3}
                    placeholder="Let us know your experience level and preferred times..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>

                <div className="form-actions">
                  <button type="submit" className="btn btn-gold btn-lg btn-block">
                    Open email enquiry →
                  </button>
                  <a
                    href={`sms:${targetSmsPhone}?body=${encodeURIComponent(
                      buildSummaryText() || 'Hi, I would like to enquire about driving lessons.'
                    )}`}
                    className="btn btn-outline-light btn-block"
                  >
                    Text us instead (0426 446 955)
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div className="lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxItem(null)}
              aria-label="Close preview"
            >
              ✕
            </button>
            <img src={lightboxItem.src} alt={lightboxItem.title} />
            <div className="lightbox-caption">
              <span className="eyebrow eyebrow-gold">{lightboxItem.tag}</span>
              <h3>{lightboxItem.title}</h3>
              <p>{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
