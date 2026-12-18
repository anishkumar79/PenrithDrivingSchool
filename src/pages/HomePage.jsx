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
  'SERVICE NSW TEST PREP',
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
    pack: '5 lessons (Confidence Pack)',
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
      pack: `${pkg.count} — ${pkg.name} ($${pkg.price})`,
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

  const targetSmsPhone = form.car === 'Manual' ? '0426446955' : '0426446955';

  return (
    <main className="page-home">
      {/* 1. DARK — Full-bleed Cinematic Hero */}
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
          <div className="hero-glow" aria-hidden="true" />
        </div>

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              4.8★ Google Rated &bull; Penrith &amp; Surrounding Suburbs
            </div>

            <h1 className="hero-title">
              Drive with <span className="text-gold">total</span>
              <br />
              confidence<span className="text-gold">.</span>
            </h1>

            <p className="hero-subtitle">
              Automatic &amp; manual driving lessons with patient male and female RMS-accredited
              instructors — built for real roads, not just test day.
            </p>

            <div className="hero-ctas">
              <a href="#book" className="btn btn-gold btn-lg">
                Book a Lesson
                <span aria-hidden="true">→</span>
              </a>
              <a href="#pricing" className="btn btn-outline-light btn-lg">
                View Packages
              </a>
            </div>

            <div className="hero-instructor-chips">
              <a href="tel:0426446955" className="mini-chip">
                <img src="/assets/geoff.jpg" alt="" />
                <span>
                  <b>Geoff</b> &bull; Auto &amp; Manual
                </span>
              </a>
              <a href="tel:0433377173" className="mini-chip">
                <img src="/assets/marina.jpg" alt="" />
                <span>
                  <b>Marina</b> &bull; Automatic
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="container hero-metrics-bar">
          <div className="metric-item">
            <AnimatedCounter target={60} suffix="+" />
            <span>Years combined experience</span>
          </div>
          <div className="metric-item">
            <AnimatedCounter target={7} suffix=" days" />
            <span>Mon–Sun lesson availability</span>
          </div>
          <div className="metric-item">
            <AnimatedCounter target={3} suffix="-for-1" />
            <span>NSW logbook credit hours*</span>
          </div>
          <div className="metric-item">
            <AnimatedCounter target={5} suffix="★" />
            <span>Safety rated dual-control cars</span>
          </div>
        </div>
      </section>

      {/* Gold Marquee Band */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="marquee-item">
                  {item} <i className="marquee-sep">✦</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. LIGHT — Interactive Package & Pricing Selector */}
      <section className="section theme-light" id="pricing">
        <div className="container">
          <div className="section-head split-head reveal">
            <div>
              <span className="eyebrow">Transparent Pricing &bull; GST Included</span>
              <h2 className="section-title">Choose your lesson package</h2>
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
            Showing <strong>{activePricing.label}</strong> rates ({activePricing.note}) &bull;
            Pre-test lessons from <strong>{activePricing.preTest}</strong> &bull; 90 &amp; 120 min
            sessions available.
          </p>

          <div className="pricing-grid">
            {activePricing.packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`price-card reveal ${pkg.popular ? 'is-popular' : ''}`}
                style={{ transitionDelay: `${idx * 85}ms` }}
              >
                {pkg.popular && <span className="popular-badge">Most Popular</span>}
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
                    <span className="save-pill neutral">Pay as you go</span>
                  )}
                </div>
                <ul className="price-features">
                  <li>Dual-controlled 5★ safety car</li>
                  <li>Pick up in 22 core Penrith suburbs</li>
                  <li>{pkg.save > 0 ? 'Valid 6 months from purchase' : 'GST included — no hidden fees'}</li>
                </ul>
                <button
                  type="button"
                  className={`btn btn-block ${pkg.popular ? 'btn-gold' : 'btn-dark'}`}
                  onClick={() => handleSelectPackage(pkg)}
                >
                  Enquire for {pkg.count}
                </button>
              </div>
            ))}
          </div>

          <div className="section-foot-note reveal">
            <span>
              Bank transfer, EFTPOS &amp; phone card avoid extra fees. Packages must be prepaid before booking.
            </span>
            <Link to="/prices" className="text-link">
              Full pricing &amp; policies →
            </Link>
          </div>
        </div>
      </section>

      {/* 3. DARK — Editorial Lesson Showcase Rows */}
      <section className="section theme-dark" id="lessons">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">Tailored Training</span>
            <h2 className="section-title">Lessons built for real roads</h2>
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

      {/* 4. LIGHT — Verified Google Reviews & Rating Summary */}
      <section className="section theme-light" id="reviews">
        <div className="container">
          <div className="reviews-banner reveal">
            <div className="rating-score-block">
              <div className="rating-big">4.8</div>
              <div>
                <div className="stars-row" aria-label="4.8 out of 5 stars">
                  ★★★★★
                </div>
                <p>Google Maps Rating &bull; Penrith NSW</p>
              </div>
            </div>
            <div className="reviews-banner-copy">
              <span className="eyebrow">Trusted By Local Families</span>
              <h2 className="section-title">Why Penrith learners recommend us</h2>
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
                style={{ transitionDelay: `${i * 90}ms` }}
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

      {/* 5. DARK — Meet Your Instructors (3D Tilt Cards) */}
      <section className="section theme-dark" id="instructors">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">RMS-Accredited &amp; Local For 35+ Years</span>
            <h2 className="section-title">Meet your instructors</h2>
            <p className="section-subtitle">
              Choose a male or female instructor to match your comfort level. Hover or move across a card for 3D depth.
            </p>
          </div>

          <div className="instructors-grid">
            {INSTRUCTORS.map((inst, i) => (
              <TiltCard
                key={inst.id}
                className={`instructor-3d reveal ${inst.accent}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="instructor-photo-wrap">
                  <img src={inst.image} alt={`${inst.name} — ${inst.role}`} loading="lazy" />
                  <span className="instructor-role-pill">{inst.role}</span>
                </div>
                <div className="instructor-body">
                  <div className="instructor-head">
                    <h3>{inst.name}</h3>
                    <span className="verified-dot" title="RMS Accredited">
                      ✓ Accredited
                    </span>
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
                      Send SMS
                    </a>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LIGHT — Interactive 3-for-1 Logbook Calculator + Gallery */}
      <section className="section theme-light" id="logbook">
        <div className="container">
          <div className="calc-gallery-split">
            <div className="calc-panel reveal">
              <span className="eyebrow">NSW Under-25 Learner Bonus</span>
              <h2 className="section-title">3-for-1 Logbook Calculator</h2>
              <p className="calc-desc">
                Every 1-hour structured lesson with an accredited instructor counts as{' '}
                <strong>3 hours</strong> in your NSW logbook (up to 10 lesson hours = 30 bonus hours).
                Slide to see your jump:
              </p>

              <div className="slider-box">
                <div className="slider-labels">
                  <span>Structured lessons</span>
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
                  <span>Logbook hours earned</span>
                </div>
                <div className="calc-stat accent">
                  <span className="calc-stat-num">+{logbookLessons * 2}</span>
                  <span>Bonus hours saved</span>
                </div>
              </div>

              <div className="progress-meter">
                <div className="progress-meta">
                  <span>Progress toward 120-hour NSW requirement</span>
                  <b>{logbookPct}%</b>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${logbookPct}%` }} />
                </div>
              </div>
              <p className="calc-fineprint">*Conditions apply under Transport for NSW Safer Drivers / Logbook rules.</p>
            </div>

            <div className="gallery-panel reveal">
              <div className="gallery-header">
                <span className="eyebrow">Real Vehicles &bull; Real Routes</span>
                <h3>On the road with us</h3>
              </div>
              <div className="bento-gallery">
                {GALLERY.map((item, idx) => (
                  <button
                    type="button"
                    key={item.src}
                    className={`bento-tile reveal ${idx === 0 ? 'bento-wide' : ''}`}
                    style={{ transitionDelay: `${idx * 90}ms` }}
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

      {/* 7. DARK — 3-Step Journey & Features */}
      <section className="section theme-dark" id="how-it-works">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">Simple Process</span>
            <h2 className="section-title">Your road from L to P1</h2>
          </div>

          <div className="journey-grid">
            {[
              {
                num: '01',
                title: 'Send an enquiry or text',
                desc: 'Tell us if you prefer Automatic or Manual, your suburb, and best times. Geoff or Marina replies between lessons.',
              },
              {
                num: '02',
                title: 'Learn real-world skills',
                desc: 'Progress smoothly from quiet streets to roundabouts, multi-lane roads, hills, school zones, and highway merging.',
              },
              {
                num: '03',
                title: 'Ace your driving test',
                desc: 'Run realistic mock assessments based on Service NSW criteria with optional dual-control car hire on test day.',
              },
            ].map((step, i) => (
              <div
                key={step.num}
                className="journey-card reveal"
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <span className="journey-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="feature-strip reveal">
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">🛡</span>
              <div>
                <b>Dual-Controlled Cars</b>
                <small>Modern 5★ safety vehicles</small>
              </div>
            </div>
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">🔧</span>
              <div>
                <b>Mechanic Maintained</b>
                <small>Geoff is a licensed mechanic</small>
              </div>
            </div>
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">🚗</span>
              <div>
                <b>Test Day Car Hire</b>
                <small>Conditions apply — ask early</small>
              </div>
            </div>
            <div className="feature-pill">
              <span className="fp-icon" aria-hidden="true">🎁</span>
              <div>
                <b>Gift Certificates</b>
                <small>Ideal for birthdays &amp; learners</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LIGHT — Interactive Suburb Coverage Checker */}
      <section className="section theme-light" id="areas">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Local Pickup Coverage</span>
            <h2 className="section-title">Check your suburb</h2>
            <p className="section-subtitle">
              We teach across 22 core Penrith suburbs and can meet learners from farther out at Penrith Station or Jamison Park.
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
                ✓ Great news! We cover your area with standard local pickup.
              </div>
            )}
            {suburbResults.exactStatus === 'extended' && (
              <div className="status-banner is-warn">
                ! Outside normal pickup zone — extra fee may apply, or meet us at Penrith Station / Jamison Park.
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
                See full pickup zones &amp; meeting points →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DARK — Booking Form & Quick FAQ Split */}
      <section className="section theme-dark" id="book">
        <div className="container">
          <div className="booking-split">
            <div className="booking-info reveal">
              <span className="eyebrow eyebrow-gold">Start Today</span>
              <h2 className="section-title">Book or ask about a lesson</h2>
              <p className="booking-desc">
                An online enquiry is not a confirmed booking — Geoff or Marina will get back to you
                to discuss your goals and lock in a lesson time.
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
                  View all {FAQS.length} FAQs →
                </Link>
              </div>
            </div>

            <div className="booking-form-card reveal">
              <h3>Send a lesson enquiry</h3>
              <p className="form-sub">Opens your email app pre-filled, or tap SMS to message directly.</p>

              {submitted && (
                <div className="form-toast" role="status">
                  ✓ Email draft opened! Prefer texting?{' '}
                  <a
                    href={`sms:${targetSmsPhone}?body=${encodeURIComponent(buildSummaryText())}`}
                  >
                    Tap here to SMS instead →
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
                    <span>Package</span>
                    <select
                      name="Package"
                      value={form.pack}
                      onChange={(e) => setForm({ ...form, pack: e.target.value })}
                    >
                      <option>Single Lesson (60 min)</option>
                      <option>3 lessons (Starter Pack)</option>
                      <option>5 lessons (Confidence Pack)</option>
                      <option>10 lessons (Licence Ready)</option>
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
                    Send Email Enquiry →
                  </button>
                  <a
                    href={`sms:${targetSmsPhone}?body=${encodeURIComponent(
                      buildSummaryText() || 'Hi, I would like to enquire about driving lessons.'
                    )}`}
                    className="btn btn-outline-light btn-block"
                  >
                    Text Us Instead (0426 446 955)
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Gallery */}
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
