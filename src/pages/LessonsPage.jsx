import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/siteConfig';
import { useScrollReveal } from '../components/MotionPrimitives';

export default function LessonsPage() {
  const { brand, lessonCategories } = SITE_CONFIG;
  useScrollReveal([]);

  return (
    <main>
      <section className="page-hero theme-dark">
        <div className="container">
          <span className="eyebrow eyebrow-gold">Driving Lessons &bull; {brand.region}</span>
          <h1 className="page-hero-title">
            Lessons built for <em>safe driving</em>
          </h1>
          <p className="page-hero-sub">
            Automatic, manual, pre-test assessments, and multi-lesson packages in modern
            dual-controlled vehicles.
          </p>
        </div>
      </section>

      {lessonCategories.map((cat, idx) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`section ${idx % 2 === 0 ? 'theme-light' : 'theme-dark'}`}
        >
          <div className={`container split-showcase ${idx % 2 === 1 ? 'reverse' : ''}`}>
            <div className="split-media reveal">
              <img src={cat.image} alt={cat.title} loading="lazy" />
              <span className="split-badge">{cat.priceTag}</span>
            </div>
            <div className="split-copy reveal">
              <span className={`eyebrow ${idx % 2 === 1 ? 'eyebrow-gold' : ''}`}>
                Lesson {cat.num}
              </span>
              <h2 className="section-title">{cat.title}</h2>
              <p className="split-desc">{cat.short}</p>
              <ul className="check-list">
                {cat.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <div className="split-actions">
                <Link className="btn btn-gold" to="/#book">
                  Book / Enquire →
                </Link>
                <Link
                  className={`btn ${idx % 2 === 1 ? 'btn-outline-light' : 'btn-outline-dark'}`}
                  to="/prices"
                >
                  See Full Prices
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
