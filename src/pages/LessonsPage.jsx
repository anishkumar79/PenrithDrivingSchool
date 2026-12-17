import React from 'react';
import { Link } from 'react-router-dom';

export default function LessonsPage() {
  return (
    <>
      <header
        className="pad"
        style={{
          paddingTop: '170px',
          textAlign: 'center',
          color: '#14213d',
          background: 'linear-gradient(#7fc8f5,#e4f6ff)',
        }}
      >
        <h1>
          Driving <mark>lessons</mark>
        </h1>
        <p>Automatic, manual and test preparation in Penrith.</p>
      </header>
      <div className="cloud" />

      <section className="split" id="auto">
        <div className="pic">
          <img
            src="/assets/IMG_8616-1.webp"
            alt="Automatic lessons"
            onError={(e) => e.currentTarget.remove()}
          />
        </div>
        <div>
          <h2>Automatic lessons</h2>
          <p>Concentrate on the road without gears to think about.</p>
          <ul>
            <li>With Geoff or Marina</li>
            <li>Dual controlled cars</li>
            <li>From $85 for 60 minutes</li>
          </ul>
          <Link className="btn" to="/#book">
            Ask about this
          </Link>{' '}
          <Link to="/prices">See all prices</Link>
        </div>
      </section>

      <section className="split" id="manual">
        <div className="pic">
          <img
            src="/assets/IMG_8597.webp"
            alt="Manual lessons"
            onError={(e) => e.currentTarget.remove()}
          />
        </div>
        <div>
          <h2>Manual lessons</h2>
          <p>Learn clutch control and gear changes properly.</p>
          <ul>
            <li>With Geoff</li>
            <li>Dual controlled cars</li>
            <li>From $90 for 60 minutes</li>
          </ul>
          <Link className="btn" to="/#book">
            Ask about this
          </Link>{' '}
          <Link to="/prices">See all prices</Link>
        </div>
      </section>

      <section className="split" id="test">
        <div className="pic">
          <img
            src="/assets/20231126_124431.webp"
            alt="Test preparation"
            onError={(e) => e.currentTarget.remove()}
          />
        </div>
        <div>
          <h2>Test preparation</h2>
          <p>Get ready for your driving test with pre-test lessons and assessments.</p>
          <ul>
            <li>Learn what the test looks for</li>
            <li>Our car may be available for the test, conditions apply</li>
            <li>Pre-test lessons from $100</li>
          </ul>
          <Link className="btn" to="/#book">
            Ask about this
          </Link>{' '}
          <Link to="/prices">See all prices</Link>
        </div>
      </section>

      <section className="split" id="packs">
        <div className="pic">
          <img
            src="/assets/IMG_8616-1.webp"
            alt="Lesson packages"
            onError={(e) => e.currentTarget.remove()}
          />
        </div>
        <div>
          <h2>Lesson packages</h2>
          <p>Book several lessons together.</p>
          <ul>
            <li>Blocks of 3, 5 or 10 lessons</li>
            <li>Gift certificates available</li>
            <li>Under 25: 1 lesson hour can count as 3 logbook hours, conditions apply</li>
          </ul>
          <Link className="btn" to="/#book">
            Ask about this
          </Link>{' '}
          <Link to="/prices">See all prices</Link>
        </div>
      </section>
    </>
  );
}
