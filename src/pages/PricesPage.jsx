import React from 'react';
import { Link } from 'react-router-dom';

export default function PricesPage() {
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
          <mark>Lesson</mark> prices
        </h1>
        <p>All prices include GST.</p>
      </header>
      <div className="cloud" />

      <section>
        <div className="cards">
          <div className="card" style={{ background: '#bdeeff', color: '#14213d' }}>
            <h3 className="big" style={{ fontSize: '2.4rem' }}>
              Automatic
            </h3>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>1 lesson (60 min)</span>
              <b>$85</b>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>3 lessons</span>
              <b>$252</b>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>5 lessons</span>
              <b>$415</b>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>10 lessons</span>
              <b>$830</b>
            </p>
            <p style={{ marginTop: '16px' }}>
              <Link className="btn" style={{ background: '#14213d', color: '#fff' }} to="/#book">
                Ask about this
              </Link>
            </p>
          </div>

          <div className="card" style={{ background: '#ffe600', color: '#14213d' }}>
            <h3 className="big" style={{ fontSize: '2.4rem' }}>
              Manual
            </h3>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>1 lesson (60 min)</span>
              <b>$90</b>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>3 lessons</span>
              <b>$267</b>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>5 lessons</span>
              <b>$440</b>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px dashed #14213d55', padding: '12px 0' }}>
              <span>10 lessons</span>
              <b>$880</b>
            </p>
            <p style={{ marginTop: '16px' }}>
              <Link className="btn" style={{ background: '#14213d', color: '#fff' }} to="/#book">
                Ask about this
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>Before your test</h2>
        <div className="cards">
          <div className="card">Pre-test lessons start from $100 (automatic) and $105 (manual).</div>
          <div className="card">90 and 120 minute lessons are also available.</div>
          <div className="card">Lessons or tests outside our normal areas cost a little more. Contact us for a price.</div>
        </div>
      </section>
    </>
  );
}
