import React from 'react';
import { Link } from 'react-router-dom';

export default function AreasPage() {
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
          Lesson <mark>areas</mark>
        </h1>
        <p>Local driving lessons in Penrith and surrounding suburbs.</p>
      </header>
      <div className="cloud" />

      <section>
        <h2>Where we teach</h2>
        <div className="cards">
          <div className="card" style={{ background: '#bdeeff', color: '#14213d', textAlign: 'center' }}>
            <p><b>Blue Hills</b></p>
            <p><b>Cambridge Gardens</b></p>
            <p><b>Cambridge Park</b></p>
            <p><b>Claremont Meadows</b></p>
            <p><b>Cranebrook</b></p>
            <p><b>Werrington</b></p>
            <p><b>Werrington County</b></p>
          </div>
          <div className="card" style={{ background: '#ffe600', color: '#14213d', textAlign: 'center' }}>
            <p><b>Regentville</b></p>
            <p><b>South Penrith</b></p>
            <p><b>Glenmore Park</b></p>
            <p><b>Mulgoa Rise</b></p>
            <p><b>Jamisontown</b></p>
            <p><b>Jordan Springs</b></p>
            <p><b>Kingswood</b></p>
          </div>
          <div className="card" style={{ background: '#ffc7a8', color: '#14213d', textAlign: 'center' }}>
            <p><b>Penrith</b></p>
            <p><b>Kingswood Park</b></p>
            <p><b>Lapstone</b></p>
            <p><b>Leonay</b></p>
            <p><b>Emu Heights</b></p>
            <p><b>Emu Plains</b></p>
            <p><b>Orchard Hills</b></p>
            <p><b>Caddens</b></p>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--soft)' }}>
        <h2>Why the area matters</h2>
        <p style={{ maxWidth: '70ch', margin: 'auto' }}>
          We prefer lessons in areas that cover what the driving test looks at: traffic lights,
          roundabouts, quiet streets, main and multi-lane roads, intersections, hills, bends and
          crests. New drivers start on quieter roads and move on to harder ones.
        </p>
      </section>

      <section>
        <h2>Pick ups</h2>
        <div className="cards">
          <div className="card">
            We do not generally pick up from Silverdale, Warragamba, Wallacia, Luddenham, Mulgoa,
            Mt Druitt, St Clair, Castlereagh, Glenbrook, Blaxland, Mt Riverview, Kemps Creek or
            Badgerys Creek. If we do, there is an extra fee.
          </div>
          <div className="card">
            Living farther out? Meet us at Penrith station, Jamison Park or another agreed spot.
          </div>
          <div className="card">
            Lessons run Monday to Friday 7 am to 6 pm, weekends 7 am to 1 pm. Other times may
            attract a surcharge.
          </div>
        </div>
        <p style={{ textAlign: 'center', marginTop: '30px' }}>
          <Link className="btn" to="/#book">
            Ask about your suburb
          </Link>
        </p>
      </section>
    </>
  );
}
