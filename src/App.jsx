import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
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
        <div className="cards">
          <div className="card">
            <h3>Geoff</h3>
            <p>Automatic and manual lessons, and driving assessments. Also a licensed motor mechanic.</p>
            <p>
              <a className="btn" href="tel:0426446955">
                Call 0426 446 955
              </a>
            </p>
          </div>
          <div className="card">
            <h3>Marina</h3>
            <p>Automatic lessons and driving assessments. Has held a licence for 36 years.</p>
            <p>
              <a className="btn" href="tel:0433377173">
                Call 0433 377 173
              </a>
            </p>
          </div>
          <div className="card">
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

      <section id="areas" className="rv">
        <h2>Where we teach</h2>
        <ul>
          {SUBURBS.map((s) => (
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
      window.scrollTo(0, 0);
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
        <Link to="/">Home</Link>
        <Link to="/lessons">Lessons</Link>
        <Link to="/areas">Lesson Areas</Link>
        <Link to="/prices">Prices</Link>
        <Link to="/faq">FAQs</Link>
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

      <footer className="pad">
        <p>
          Also from us:{' '}
          <a href="https://www.pdsvehicleinspections.com.au/">pre-purchase car inspections</a>
        </p>
        <p>
          <a href="https://penrithdrivingschool.com.au/policies/">Policies</a>,{' '}
          <a href="https://penrithdrivingschool.com.au/terms-and-conditions/">terms</a> and{' '}
          <Link to="/faq">FAQs</Link>
        </p>
        <p>To report misconduct by a driving instructor, call Transport for NSW on 131 500.</p>
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '12px',
          }}
        >
          <a
            href="https://jobgen.ai/"
            target="_blank"
            rel="noreferrer"
            style={{
              color: '#3fd0f7',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textDecoration: 'none',
            }}
          >
            POWERED BY JOBGEN.AI
          </a>
        </div>
        <div className="big">PENRITH</div>
      </footer>
      <Chatbot />
    </BrowserRouter>
  );
}
