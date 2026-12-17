import React from 'react';
import { Link } from 'react-router-dom';

export default function FaqPage() {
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
          Your <mark>questions</mark>
        </h1>
        <p>Quick answers before you book.</p>
      </header>
      <div className="cloud" />

      <section style={{ maxWidth: '900px', margin: 'auto' }}>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>When are lessons available?</summary>
          <p>Monday to Friday 7 am to 6 pm, weekends 7 am to 1 pm. Other times may attract a surcharge.</p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>Do you teach automatic and manual?</summary>
          <p>Yes. Geoff teaches both. Marina teaches automatic.</p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>How much is a lesson?</summary>
          <p>
            60 minutes is $85 automatic or $90 manual, including GST.{' '}
            <Link to="/prices">See all prices</Link>.
          </p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>How do logbook hours work?</summary>
          <p>If you are under 25, 1 lesson hour can count as 3 logbook hours. Conditions apply.</p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>Can I use your car for the driving test?</summary>
          <p>Our car may be available. Conditions apply.</p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>Is an online enquiry a booking?</summary>
          <p>No. We will contact you to agree a time.</p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>Why don’t you answer calls during lessons?</summary>
          <p>That time belongs to the student. Send a text and we will reply between lessons.</p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>Where do you pick up?</summary>
          <p>
            Around Penrith. <Link to="/areas">See lesson areas</Link>.
          </p>
        </details>
        <details className="card" style={{ marginBottom: '14px' }}>
          <summary>Do you sell gift certificates?</summary>
          <p>Yes. Contact us to arrange one.</p>
        </details>
        <p style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link className="btn" to="/#book">
            Ask another question
          </Link>
        </p>
      </section>
    </>
  );
}
