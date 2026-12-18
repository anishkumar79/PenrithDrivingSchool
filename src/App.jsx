import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import PricesPage from './pages/PricesPage';
import LessonsPage from './pages/LessonsPage';
import AreasPage from './pages/AreasPage';
import FaqPage from './pages/FaqPage';
import CopyrightPopup from './components/CopyrightPopup';
import Chatbot from './components/Chatbot';

const SUBURBS = [
  'Penrith', 'South Penrith', 'Cranebrook', 'Jordan Springs', 'Glenmore Park',
  'Caddens', 'Kingswood', 'Kingswood Park', 'Werrington', 'Werrington County',
  'Claremont Meadows', 'Emu Plains', 'Emu Heights', 'Cambridge Park',
  'Cambridge Gardens', 'Orchard Hills', 'Jamisontown', 'Leonay', 'Lapstone',
  'Mulgoa Rise', 'Regentville', 'Blue Hills',
];

function HomePage() {
  const [suburbQuery, setSuburbQuery] = useState('');
  const [form, setForm] = useState({
    Name: '',
    Phone: '',
    Car: 'Automatic',
    Message: '',
  });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add('in');
            io.unobserve(x.target);
          }
        }),
      { threshold: 0.05 }
    );
    document.querySelectorAll('.rv').forEach((e) => io.observe(e));

    let rafId;
    if (!window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const els = Array.from(document.querySelectorAll('[data-n]'));
      const targets = els.map((e) => +e.dataset.n);
      const start = performance.now();
      const duration = 900;
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        els.forEach((e, idx) => {
          e.textContent = Math.round(targets[idx] * eased);
        });
        if (progress < 1) rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      io.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = Object.entries(form)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    window.location.href = `mailto:penrithdrivingschool@gmail.com?subject=Lesson enquiry&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <header className="hero pad">
        <video
          src="/assets/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          onError={(e) => e.currentTarget.remove()}
        />
        <div>
          <span className="hero-badge">4.8 ★ Google Rated • 35+ Years in Penrith</span>
          <h1>
            Get your <mark>L</mark> to licence
          </h1>
          <p>Automatic and manual lessons in Penrith, with a male or female instructor.</p>
          <a className="btn" href="#book">
            Book a lesson
          </a>{' '}
          <Link className="btn alt" to="/prices">
            See prices
          </Link>
        </div>
      </header>
      <div className="cloud" />

      <div className="stats">
        <div>
          <span className="big" data-n="60">60</span>
          years of combined experience
        </div>
        <div>
          <span className="big" data-n="7">7</span>
          days a week
        </div>
        <div>
          <span className="big" data-n="3">3</span>
          logbook hours per 1 hour lesson, conditions apply
        </div>
        <div>
          <span className="big" data-n="5">5</span>
          star safety rated cars
        </div>
      </div>

      <div className="run" aria-hidden="true">
        <span>
          AUTOMATIC ★ MANUAL ★ TEST PREP ★ 7 DAYS ★ MALE &amp; FEMALE INSTRUCTORS ★ AUTOMATIC ★ MANUAL ★ TEST PREP ★ 7 DAYS ★ MALE &amp; FEMALE INSTRUCTORS ★ AUTOMATIC ★ MANUAL ★ TEST PREP ★ 7 DAYS ★ MALE &amp; FEMALE INSTRUCTORS ★ AUTOMATIC ★ MANUAL ★ TEST PREP ★ 7 DAYS ★ MALE &amp; FEMALE INSTRUCTORS ★{' '}
        </span>
      </div>

      <section id="lessons" className="rv">
        <h2>Pick your lesson</h2>
        <a className="row" href="https://penrithdrivingschool.com.au/lesson-prices/">
          <b>Automatic lessons</b>
          <span>With Geoff or Marina, in a dual controlled car.</span>
          <img
            src="/assets/IMG_8616-1.webp"
            alt=""
            onError={(e) => e.currentTarget.remove()}
          />
        </a>
        <a className="row" href="https://penrithdrivingschool.com.au/manual-driving-lessons/">
          <b>Manual lessons</b>
          <span>Learn clutch and gears with Geoff.</span>
          <img
            src="/assets/IMG_8597.webp"
            alt=""
            onError={(e) => e.currentTarget.remove()}
          />
        </a>
        <a className="row" href="https://penrithdrivingschool.com.au/rms-lesson-packages/">
          <b>Driving test preparation</b>
          <span>Pre-test lessons and assessments. Car hire for the test may be available, conditions apply.</span>
          <img
            src="/assets/20231126_124431.webp"
            alt=""
            onError={(e) => e.currentTarget.remove()}
          />
        </a>
        <a className="row" href="https://penrithdrivingschool.com.au/driving-lesson-package-information/">
          <b>Lesson packages</b>
          <span>Buy a block of lessons, or give a gift certificate.</span>
          <img
            src="/assets/IMG_8616-1.webp"
            alt=""
            onError={(e) => e.currentTarget.remove()}
          />
        </a>
      </section>

      <section className="rv">
        <h2>On the road with us</h2>
        <div className="fan">
          <figure>
            <img
              src="/assets/IMG_8616-1.webp"
              alt="Lesson cars"
            />
            Lesson cars
          </figure>
          <figure>
            <img
              src="/assets/IMG_8597.webp"
              alt="Dual controls"
            />
            Dual controls
          </figure>
          <figure>
            <img
              src="/assets/20231126_124431.webp"
              alt="Test ready"
            />
            Test ready
          </figure>
        </div>
      </section>

      <section className="rv">
        <h2>Meet your instructors</h2>
        <div className="cards instructors-grid">
          <div className="card instructor-card">
            <img src="/assets/geoff.jpg" alt="Geoff - Driving Instructor" className="instructor-img" loading="lazy" />
            <h3>Geoff</h3>
            <p>Automatic and manual lessons, and driving assessments. Also a licensed motor mechanic.</p>
            <p>
              <a className="btn" href="tel:0426446955">
                Call 0426 446 955
              </a>
            </p>
          </div>
          <div className="card instructor-card">
            <img src="/assets/marina.jpg" alt="Marina - Driving Instructor" className="instructor-img" loading="lazy" />
            <h3>Marina</h3>
            <p>Automatic lessons and driving assessments. Has held a licence for 36 years.</p>
            <p>
              <a className="btn" href="tel:0433377173">
                Call 0433 377 173
              </a>
            </p>
          </div>
          <div className="card instructor-card">
            <h3>Reviews</h3>
            <p>Read what students and parents say about us.</p>
            <p>
              <a className="btn" href="https://www.facebook.com/penrithdrivingschool/reviews">
                Facebook reviews
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="pad dark-sec rv" id="how-it-works">
        <h2>How It Works</h2>
        <div className="cards steps-grid">
          <div className="card">
            <span className="step-num">01</span>
            <h3>Book Your Lesson</h3>
            <p>Choose Automatic or Manual, pick your preferred time, and book online or by phone in minutes.</p>
          </div>
          <div className="card">
            <span className="step-num">02</span>
            <h3>Learn with Geoff or Marina</h3>
            <p>Build real-world confidence in dual-controlled cars with 35+ years of local Penrith expertise.</p>
          </div>
          <div className="card">
            <span className="step-num">03</span>
            <h3>Pass Your P1 Test</h3>
            <p>Master local Service NSW test routes with mock tests and optional test-day car hire.</p>
          </div>
        </div>
      </section>

      <section id="areas" className="rv">
        <h2>Where we teach</h2>
        <div className="suburb-search">
          <input
            type="search"
            placeholder="Search your suburb (e.g. Jordan Springs, Glenmore Park)..."
            value={suburbQuery}
            onChange={(e) => setSuburbQuery(e.target.value)}
            aria-label="Search suburbs"
          />
        </div>
        <ul>
          {SUBURBS.filter((s) => s.toLowerCase().includes(suburbQuery.toLowerCase())).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section id="faq" className="rv">
        <h2>Good to know</h2>
        <details>
          <summary>When are lessons available?</summary>
          <p>Monday to Friday 7 am to 6 pm, weekends 7 am to 1 pm. Other times may attract a surcharge.</p>
        </details>
        <details>
          <summary>Is an online enquiry a booking?</summary>
          <p>No. We will contact you to discuss your needs and agree a time.</p>
        </details>
        <details>
          <summary>Why don’t you answer during lessons?</summary>
          <p>That time belongs to the student. Send a text and we will reply between lessons.</p>
        </details>
        <details>
          <summary>Where do you pick up?</summary>
          <p>Around Penrith. Students from farther out can meet us at Penrith station or Jamison Park.</p>
        </details>
      </section>

      <section id="book" className="rv">
        <div className="card">
          <h2>Ask about a lesson</h2>
          <form onSubmit={handleSubmit}>
            <input
              name="Name"
              placeholder="Your name"
              aria-label="Your name"
              required
              value={form.Name}
              onChange={(e) => setForm({ ...form, Name: e.target.value })}
            />
            <input
              name="Phone"
              type="tel"
              placeholder="Phone"
              aria-label="Phone"
              required
              value={form.Phone}
              onChange={(e) => setForm({ ...form, Phone: e.target.value })}
            />
            <select
              name="Car"
              aria-label="Car type"
              value={form.Car}
              onChange={(e) => setForm({ ...form, Car: e.target.value })}
            >
              <option>Automatic</option>
              <option>Manual</option>
            </select>
            <textarea
              name="Message"
              rows={3}
              placeholder="Suburb and preferred times"
              aria-label="Suburb and preferred times"
              value={form.Message}
              onChange={(e) => setForm({ ...form, Message: e.target.value })}
            />
            <button className="btn" type="submit">
              Open email enquiry
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function ScrollHandler() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CopyrightPopup />
      <ScrollHandler />
      <nav>
        <Link to="/" className="brand">
          <img src="/assets/logo.webp" alt="Penrith Driving School" />
        </Link>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/lessons">Lessons</NavLink>
        <NavLink to="/areas">Lesson Areas</NavLink>
        <NavLink to="/prices">Prices</NavLink>
        <NavLink to="/faq">FAQs</NavLink>
        <a className="btn" href="tel:0426446955">
          0426 446 955
        </a>
      </nav>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/lessons" element={<LessonsPage />} />
        <Route path="/areas" element={<AreasPage />} />
        <Route path="/prices" element={<PricesPage />} />
        <Route path="/faq" element={<FaqPage />} />
      </Routes>

      <section className="pad light-sec rv" id="reviews">
        <h2>4.8 ★ Google Reviews</h2>
        <div className="cards">
          <div className="card review-card">
            <div className="stars">★★★★★</div>
            <p>"Geoff was super calm and patient. Passed my P1 driving test on the first go at Penrith Service NSW!"</p>
            <strong>— Penrith Learner Driver</strong>
          </div>
          <div className="card review-card">
            <div className="stars">★★★★★</div>
            <p>"Marina made me feel so comfortable behind the wheel. Clear instructions and great local test route tips."</p>
            <strong>— Glenmore Park Student</strong>
          </div>
          <div className="card review-card">
            <div className="stars">★★★★★</div>
            <p>"35+ years of local knowledge really shows. Punctual, professional, and focused on real road safety."</p>
            <strong>— South Penrith Student</strong>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '28px' }}>
          <a
            className="btn"
            href="https://www.google.com/maps/place/Penrith+Driving+School/@-33.7688279,150.6947391,17z/"
            target="_blank"
            rel="noreferrer"
          >
            Read All Google Reviews
          </a>
        </div>
      </section>

      <section className="pad dark-sec rv" id="features">
        <h2>Why Learn With Us</h2>
        <div className="cards">
          <div className="card">
            <h3>Dual-Controlled Cars</h3>
            <p>Modern automatic and manual vehicles fitted with dual controls for maximum safety and confidence.</p>
          </div>
          <div className="card">
            <h3>Geoff &amp; Marina</h3>
            <p>Patient, RMS-accredited male (Geoff — Auto &amp; Manual) and female (Marina — Auto) instructors.</p>
          </div>
          <div className="card">
            <h3>3-for-1 Logbook Hours</h3>
            <p>Every 1-hour structured lesson counts as 3 hours in your NSW learner logbook (up to 10 hours).</p>
          </div>
          <div className="card">
            <h3>Test Day Car Hire</h3>
            <p>Pre-test warm-up lesson plus use of our dual-controlled car for your Service NSW driving test.</p>
          </div>
        </div>
      </section>

      <footer className="pad site-footer">
        <div className="footer-grid">
          <div>
            <img src="/assets/logo.webp" alt="Penrith Driving School" className="footer-logo" />
            <p>Automatic &amp; Manual driving lessons across Penrith &amp; surrounding suburbs.</p>
            <p><strong>Geoff (Auto/Manual):</strong> <a href="tel:0426446955">0426 446 955</a></p>
            <p><strong>Marina (Auto):</strong> <a href="tel:0433377173">0433 377 173</a></p>
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/penrithdrivingschool"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Penrith Driving School on Facebook"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.19 2.24.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z" />
                </svg>
                Facebook
              </a>
              <a
                href="mailto:penrithdrivingschool@gmail.com"
                className="social-btn"
                aria-label="Email Penrith Driving School"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" />
                </svg>
                Gmail
              </a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <p><Link to="/">Home</Link></p>
            <p><Link to="/lessons">Lessons</Link></p>
            <p><Link to="/areas">Lesson Areas</Link></p>
            <p><Link to="/prices">Prices</Link></p>
            <p><Link to="/faq">FAQs</Link></p>
          </div>
          <div>
            <h4>Info &amp; Policies</h4>
            <p><a href="https://www.pdsvehicleinspections.com.au/">Pre-purchase car inspections</a></p>
            <p><a href="https://penrithdrivingschool.com.au/policies/">Policies</a> &amp; <a href="https://penrithdrivingschool.com.au/terms-and-conditions/">Terms</a></p>
            <p>Report instructor misconduct: Transport for NSW on 131 500.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <a href="https://jobgen.ai/" target="_blank" rel="noreferrer">
            POWERED BY JOBGEN.AI
          </a>
        </div>
      </footer>
      <Chatbot />
    </BrowserRouter>
  );
}
