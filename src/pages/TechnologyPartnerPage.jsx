import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { TECHNOLOGY_PARTNER_DATA } from '../data/technologyPartnerData';
import { TiltCard, useScrollReveal } from '../components/MotionPrimitives';

function GuardrailIcon({ id }) {
  if (id === 'approved-facts') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    );
  }
  if (id === 'identity-checks') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <polyline points="17 11 19 13 23 9" />
      </svg>
    );
  }
  if (id === 'warm-failover') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="14" y1="10" x2="21" y2="3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

export default function TechnologyPartnerPage() {
  const { brand } = SITE_CONFIG;
  const {
    banner,
    intro,
    agents,
    capabilities,
    howItWorks,
    safeByDesign,
    worksWith,
    industries,
    builtForSite,
    cta,
    footerNote,
    imageCredit,
  } = TECHNOLOGY_PARTNER_DATA;

  useScrollReveal([]);

  return (
    <main className="page-partner">
      {/* 1. DARK — Page Hero */}
      <section className="page-hero theme-dark">
        <div className="container">
          <span className="eyebrow eyebrow-gold">{banner.badgeText}</span>
          <h1 className="page-hero-title">
            {banner.titleLead} <em>{banner.titleEmphasis}</em>
          </h1>
          <p className="page-hero-sub">{banner.subtitle}</p>
        </div>
      </section>

      {/* 2. LIGHT — Partner Intro Feature Card */}
      <section className="section theme-light">
        <div className="container">
          <div className="tp-intro-card reveal">
            <div className="tp-intro-glow" aria-hidden="true" />
            <div className="tp-intro-grid">
              <div className="tp-intro-copy">
                <div className="tp-intro-top">
                  <span className="eyebrow eyebrow-gold">{intro.badge}</span>
                  <span className="tp-divider" aria-hidden="true" />
                  <img
                    src={intro.logo}
                    alt="JobGen.AI"
                    className="tp-logo-img"
                    loading="lazy"
                  />
                </div>
                <h2 className="section-title tp-intro-title">{intro.tagline}</h2>
                <p className="tp-intro-desc">{intro.description}</p>
                <div className="tp-intro-actions">
                  <a
                    href={intro.primaryBtn.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-gold btn-lg"
                  >
                    {intro.primaryBtn.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={intro.demoBtn.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light btn-lg"
                  >
                    {intro.demoBtn.label}
                  </a>
                </div>
              </div>

              <div className="tp-intro-visual">
                <div className="tp-mockup-wrap">
                  <img
                    src={intro.mockup}
                    alt="JobGen.AI voice agent phone interface held in hands"
                    loading="lazy"
                  />
                  {intro.floatingChips.map((chip, idx) => (
                    <div
                      key={chip.name}
                      className={`tp-float-chip ${idx === 0 ? 'top-left' : 'bottom-right'}`}
                    >
                      <span className={`tp-chip-dot ${chip.color}`} aria-hidden="true" />
                      <span>
                        {chip.name} &bull; {chip.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK — Meet the AI Workforce */}
      <section className="section theme-dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">{agents.eyebrow}</span>
            <h2 className="section-title">
              {agents.headingLead} <em>{agents.headingEmphasis}</em>
            </h2>
            <p className="section-subtitle">{agents.subtitle}</p>
          </div>

          <div className="tp-agents-grid">
            {agents.list.map((agent, idx) => (
              <TiltCard
                key={agent.id}
                className={`tp-agent-card reveal ${agent.accent}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="tp-agent-top">
                  <div className="tp-agent-avatar-wrap">
                    <img src={agent.image} alt={agent.alt} loading="lazy" />
                  </div>
                  <div className="tp-agent-meta">
                    <div className="tp-agent-badges">
                      <span className={`tp-tag-pill ${agent.accent}`}>{agent.tag}</span>
                      <span className="tp-persona-label">Voice Persona</span>
                    </div>
                    <h3>{agent.name}</h3>
                    <p className="tp-agent-role">{agent.role}</p>
                    <p className="tp-agent-desc">{agent.description}</p>
                  </div>
                </div>
                <ul className="check-list tp-agent-bullets">
                  {agent.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIGHT — What They Can Do (9 Capabilities) */}
      <section className="section theme-light">
        <div className="container">
          <div className="section-head split-head reveal">
            <div>
              <span className="eyebrow">{capabilities.eyebrow}</span>
              <h2 className="section-title">
                {capabilities.headingLead} <em>{capabilities.headingEmphasis}</em>
              </h2>
              <p className="section-subtitle">{capabilities.subtitle}</p>
            </div>
            <a
              href={capabilities.callSamplesUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-dark"
            >
              Hear Call Samples ↗
            </a>
          </div>

          <div className="tp-cap-grid">
            {capabilities.items.map((item, idx) => (
              <article
                key={item.id}
                className="tp-cap-card reveal"
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
              >
                <div className="tp-cap-media">
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </div>
                <div className="tp-cap-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DARK — How It Works */}
      <section className="section theme-dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">{howItWorks.eyebrow}</span>
            <h2 className="section-title">
              {howItWorks.headingLead} <em>{howItWorks.headingEmphasis}</em>
            </h2>
            <p className="section-subtitle">{howItWorks.subtitle}</p>
          </div>

          <div className="tp-steps-grid">
            {howItWorks.steps.map((step, idx) => (
              <article
                key={step.number}
                className="tp-step-card reveal"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <div className="tp-step-media">
                  <img src={step.image} alt={step.alt} loading="lazy" />
                  <span className="tp-step-num">{step.number}</span>
                </div>
                <div className="tp-step-body">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LIGHT — Safe by Design */}
      <section className="section theme-light">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{safeByDesign.eyebrow}</span>
            <h2 className="section-title">
              {safeByDesign.headingLead} <em>{safeByDesign.headingEmphasis}</em>
            </h2>
            <p className="section-subtitle">{safeByDesign.subtitle}</p>
          </div>

          <div className="tp-guardrails-grid">
            {safeByDesign.items.map((item, idx) => (
              <div
                key={item.id}
                className="tp-guard-card reveal"
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <span className="tp-guard-icon">
                  <GuardrailIcon id={item.id} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DARK — Works With Existing Tools & Industries */}
      <section className="section theme-dark">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow eyebrow-gold">{worksWith.eyebrow}</span>
            <h2 className="section-title">
              {worksWith.headingLead} <em>{worksWith.headingEmphasis}</em>
            </h2>
            <p className="section-subtitle">{worksWith.subtitle}</p>
          </div>

          <div className="tp-chip-cloud reveal">
            {worksWith.platforms.map((platform) => (
              <span key={platform} className="tp-tool-pill">
                <i>✓</i> {platform}
              </span>
            ))}
          </div>

          <div className="tp-industries-block reveal">
            <span className="eyebrow eyebrow-gold">{industries.eyebrow}</span>
            <h3 className="tp-sub-heading">{industries.heading}</h3>
            <div className="tp-chip-cloud">
              {industries.tags.map((tag) => (
                <span key={tag} className="tp-industry-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. LIGHT — Built for This Website */}
      <section className="section theme-light">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">{builtForSite.eyebrow}</span>
            <h2 className="section-title">
              On the <em>{brand.name}</em> website
            </h2>
            <p className="section-subtitle">{builtForSite.subtitle}</p>
          </div>

          <div className="tp-features-grid">
            {builtForSite.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="tp-feature-card reveal"
                style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
              >
                <span className="tp-feature-num">0{idx + 1}</span>
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DARK — Talk to JobGen.AI CTA */}
      <section className="section theme-dark">
        <div className="container">
          <div className="tp-cta-card reveal">
            <img
              src={cta.cityBg}
              alt=""
              className="tp-cta-bg"
              loading="lazy"
              aria-hidden="true"
            />
            <div className="tp-cta-scrim" aria-hidden="true" />
            <div className="tp-cta-content">
              <span className="eyebrow eyebrow-gold">Partner Contact</span>
              <h2 className="section-title">
                {cta.headingLead} <em>{cta.headingEmphasis}</em>
              </h2>
              <p className="tp-cta-desc">{cta.description}</p>
              <div className="tp-cta-actions">
                <a
                  href={cta.demoBtn.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold btn-lg"
                >
                  {cta.demoBtn.label} →
                </a>
                <a
                  href={cta.visitBtn.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-light btn-lg"
                >
                  {cta.visitBtn.label} ↗
                </a>
              </div>
              <div className="tp-cta-meta">
                <span>
                  <a href={`mailto:${cta.email}`}>{cta.email}</a>
                </span>
                <span>&bull;</span>
                <span>{cta.address}</span>
                <span>&bull;</span>
                <a href={cta.privacyUrl} target="_blank" rel="noreferrer">
                  Privacy
                </a>
                <span>&bull;</span>
                <a href={cta.termsUrl} target="_blank" rel="noreferrer">
                  Terms
                </a>
              </div>
            </div>
          </div>

          <div className="tp-credits reveal">
            <span>{footerNote}</span>
            <span>{imageCredit}</span>
          </div>
        </div>
      </section>
    </main>
  );
}
