import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  AnimatedCounter,
  TiltCard,
  useScrollReveal,
} from '../components/MotionPrimitives';

export default function HomePage() {
  const {
    brand,
    demoMode,
    contact,
    authority,
    hero,
    marqueeItems,
    instructors,
    lessonCategories,
    pricing,
    gallery,
    coreSuburbs,
    extendedSuburbs,
    reviews,
    faqs,
  } = SITE_CONFIG;

  const [transmission, setTransmission] = useState('auto');
  const [logbookLessons, setLogbookLessons] = useState(5);
  const [suburbQuery, setSuburbQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [demoNotice, setDemoNotice] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    car: 'Automatic',
    pack: '5-Lesson Block ($415)',
    suburb: '',
    message: '',
  });

  useScrollReveal([transmission]);

  const activePricing = pricing[transmission];
  const logbookCredit = logbookLessons * 3;
  const logbookPct = Math.round((logbookCredit / 120) * 100);

  const suburbResults = useMemo(() => {
    const q = suburbQuery.trim().toLowerCase();
    if (!q) {
      return {
        core: coreSuburbs,
        extended: extendedSuburbs.slice(0, 6),
        exactStatus: null,
      };
    }
    const core = coreSuburbs.filter((s) => s.toLowerCase().includes(q));
    const extended = extendedSuburbs.filter((s) => s.toLowerCase().includes(q));
    const exactStatus =
      core.length > 0 ? 'core' : extended.length > 0 ? 'extended' : 'none';
    return { core, extended, exactStatus };
  }, [suburbQuery, coreSuburbs, extendedSuburbs]);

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
      `Name: ${form.name || 'Sample Learner'}`,
      `Phone: ${form.phone || '(555) 010-0000'}`,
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
    setDemoNotice(demoMode.enquiryNotice);
  };

  const handleDemoContactClick = (instructorName, mode) => {
    setForm((prev) => ({
      ...prev,
      message: prev.message || `Demo enquiry for ${instructorName} (${mode})`,
    }));
    setDemoNotice(
      `Demo Mode: ${mode} action for ${instructorName} is simulated. Fill out the form below to preview an enquiry.`
    );
    const el = document.getElementById('book');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="page-home">
      {/* 1. DARK — Full-bleed Hero */}
      <section className="hero-section theme-dark">
        <div className="hero-media">
          <video
            src={hero.videoSrc}
            autoPlay
            muted
            loop
            playsInline
            poster={hero.posterSrc}
            onError={(e) => e.currentTarget.remove()}
          />
          <div className="hero-scrim" aria-hidden="true" />
        </div>

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow">{hero.eyebrow}</div>

            <h1 className="hero-title">
              {hero.titleLead} <em>{hero.titleEmphasis}</em>
            </h1>

            <p className="hero-subtitle">{hero.subtitle}</p>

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
              {instructors.map((inst) => (
                <a
                  key={inst.id}
                  href="#instructors"
                  className="mini-chip"
                  title={demoMode.contactNotice}
                >
                  <img src={inst.image} alt="" />
                  <span>
                    <b>{inst.shortName}</b> &bull; {inst.role} &bull; {inst.phone}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container hero-metrics-bar">
          {hero.metrics.map((metric) => (
            <div className="metric-item" key={metric.label}>
              <AnimatedCounter target={metric.target} suffix={metric.suffix} />
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Gold Ticker */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div className="marquee-group" key={dup}>
              {marqueeItems.map((item) => (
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
              <span className="eyebrow">Sample Rates &bull; Tax Included</span>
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
                  <li>Local pickup across {coreSuburbs.length} {brand.region} suburbs</li>
                  <li>{pkg.save > 0 ? 'Valid 6 months from purchase' : 'Tax included — no hidden fees'}</li>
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
              Demo pricing shown. Lessons &amp; blocks in a live site can use bank transfer, card, or invoice booking.
            </span>
            <Link to="/prices" className="text-link">
              Full price list &amp; package notes →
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
            {lessonCategories.map((cat) => (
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

      {/* 4. LIGHT — Sample Reviews */}
      <section className="section theme-light" id="reviews">
        <div className="container">
          <div className="reviews-banner reveal">
            <div className="rating-score-block">
              <div className="rating-big">{brand.ratingScore}</div>
              <div>
                <div className="stars-row" aria-label={`${brand.ratingScore} out of 5 stars`}>
                  ★★★★★
                </div>
                <p>{brand.ratingSourceLabel}</p>
              </div>
            </div>
            <div className="reviews-banner-copy">
              <span className="eyebrow">Sample Testimonials</span>
              <h2 className="section-title">
                What local families <em>say about us</em>
              </h2>
            </div>
            <div className="reviews-banner-actions">
              <button
                type="button"
                onClick={() =>
                  setDemoNotice(demoMode.externalLinkNotice)
                }
                className="btn btn-gold"
                title={demoMode.externalLinkNotice}
              >
                Sample Reviews (Demo)
              </button>
              <a href="#book" className="btn btn-outline-dark">
                Enquire Now
              </a>
            </div>
          </div>

          <div className="reviews-grid">
            {reviews.map((r, i) => (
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
            <span className="eyebrow eyebrow-gold">Sample Instructors &bull; Male &amp; Female</span>
            <h2 className="section-title">
              Meet Daniel <em>&amp; Claire</em>
            </h2>
            <p className="section-subtitle">
              Instructors keep full focus on the student during lessons — sample call and text actions below demonstrate the booking workflow.
            </p>
          </div>

          <div className="instructors-grid">
            {instructors.map((inst, i) => (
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
                    <span className="verified-dot">{authority.accreditationLabel}</span>
                  </div>
                  <p className="instructor-bio">{inst.bio}</p>
                  <div className="instructor-tags">
                    {inst.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <div className="instructor-actions">
                    <button
                      type="button"
                      onClick={() => handleDemoContactClick(inst.shortName, 'Call')}
                      className="btn btn-gold"
                      title={demoMode.contactNotice}
                    >
                      Demo {inst.phone}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoContactClick(inst.shortName, 'Message')}
                      className="btn btn-outline-light"
                    >
                      Enquire with {inst.shortName}
                    </button>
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
              <span className="eyebrow">Learner Driver Calculator</span>
              <h2 className="section-title">
                3-for-1 logbook <em>hours</em>
              </h2>
              <p className="calc-desc">
                In participating regions, every 1-hour structured lesson with a certified instructor
                can count as <strong>3 hours</strong> in a learner logbook (up to 10 lesson hours = 30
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
                  <span>Toward 120-hour sample logbook target</span>
                  <b>{logbookPct}%</b>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${logbookPct}%` }} />
                </div>
              </div>
              <p className="calc-fineprint">*Sample rules shown for demonstration; regional eligibility varies.</p>
            </div>

            <div className="gallery-panel reveal">
              <div className="gallery-header">
                <span className="eyebrow">Training Vehicles &amp; Lessons</span>
                <h3>
                  On the road <em>with us</em>
                </h3>
              </div>
              <div className="bento-gallery">
                {gallery.map((item, idx) => (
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
                title: 'Send an enquiry or message',
                desc: 'Let us know whether you want automatic or manual, your suburb, and the times that suit your schedule.',
              },
              {
                num: '02',
                title: 'Build skills at your pace',
                desc: 'New drivers start on quieter residential streets before progressing to roundabouts, hills, multi-lane roads, and highway traffic.',
              },
              {
                num: '03',
                title: 'Sit your test prepared',
                desc: `Practise pre-test assessments aligned with ${authority.testingAgency} criteria, with a dual-controlled car option for test day.`,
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
                <b>Regularly inspected</b>
                <small>Maintained to high safety standards</small>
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
            <span className="eyebrow">Sample Pickup Coverage</span>
            <h2 className="section-title">
              Where we <em>teach</em>
            </h2>
            <p className="section-subtitle">
              Standard pickup across {coreSuburbs.length} sample {brand.region} suburbs. Living further out? Meet at {contact.meetingPoints}.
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
                placeholder="Type a sample suburb (e.g. Oakridge, Riverdale, Cedar Park)..."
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
                Standard local pickup is available in this sample suburb.
              </div>
            )}
            {suburbResults.exactStatus === 'extended' && (
              <div className="status-banner is-warn">
                Extended coverage zone — an extra travel fee applies in this demo, or meet at {contact.meetingPoints}.
              </div>
            )}
            {suburbResults.exactStatus === 'none' && (
              <div className="status-banner is-info">
                Not listed in sample data — enquire online or meet at {contact.meetingPoints}.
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
              <span className="eyebrow eyebrow-gold">Demo Enquiry Workflow</span>
              <h2 className="section-title">
                Ask about a <em>lesson</em>
              </h2>
              <p className="booking-desc">
                This interactive enquiry form demonstrates booking requests using sample data. No
                real booking, email, SMS, or payment is processed in Demo Mode.
              </p>

              <div className="quick-contact-cards">
                {instructors.map((inst) => (
                  <button
                    key={inst.id}
                    type="button"
                    onClick={() => handleDemoContactClick(inst.shortName, 'Demo Contact')}
                    className="qc-card"
                    style={{ textAlign: 'left', cursor: 'pointer' }}
                    title={demoMode.contactNotice}
                  >
                    <span>
                      {inst.shortName} &bull; {inst.role}
                    </span>
                    <strong>{inst.phone}</strong>
                  </button>
                ))}
              </div>

              <div className="mini-faqs">
                {faqs.slice(0, 4).map((item) => (
                  <details key={item.q} className="faq-item dark">
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
                <Link to="/faq" className="text-link text-link-gold">
                  Read all {faqs.length} FAQs →
                </Link>
              </div>
            </div>

            <div className="booking-form-card reveal">
              <div className="form-header-row">
                <h3>Send an enquiry</h3>
                <span className="demo-pill">{demoMode.badge}</span>
              </div>
              <p className="form-sub">
                Generates a simulated enquiry summary in Demo Mode (sample recipient: {contact.email}).
              </p>

              {(submitted || demoNotice) && (
                <div className="form-toast" role="status">
                  <div>{demoNotice || demoMode.enquiryNotice}</div>
                  {submitted && (
                    <pre className="demo-summary-pre">{buildSummaryText()}</pre>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="pro-form">
                <div className="form-row">
                  <label>
                    <span>Your name *</span>
                    <input
                      name="Name"
                      required
                      placeholder="Jordan Taylor"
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
                      placeholder="(555) 010-0000"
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
                      <option>5-Lesson Block ($415)</option>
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
                    placeholder="e.g. Oakridge, Riverdale, Meadowbrook"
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
                    Preview demo enquiry →
                  </button>
                  {submitted && (
                    <button
                      type="button"
                      className="btn btn-outline-light btn-block"
                      onClick={() => {
                        setSubmitted(false);
                        setDemoNotice('');
                      }}
                    >
                      Reset demo preview
                    </button>
                  )}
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
