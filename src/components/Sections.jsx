import { useState } from 'react';
import { certifications, skills } from '../data.js';

function Grid({ items }) {
  return (
    <div className="skills">
      {items.map(([title, text]) => (
        <div key={title}><h3><span className="s">/</span> {title}</h3><p>{text}</p></div>
      ))}
    </div>
  );
}

export function Certifications() {
  return (
    <section id="certs">
      <h2>/ SAP certifications</h2>
      <div className="skills">
        {certifications.map(({ label, url }) => (
          <div key={label}>
            <h3>
              <a href={url} target="_blank" rel="noreferrer">
                <span className="s">/</span> {label}
              </a>
            </h3>
            <p>
              <a className="s" href={url} target="_blank" rel="noreferrer">
                View badge →
              </a>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills">
      <h2>/ Skills and technologies</h2>
      <Grid items={skills} />
    </section>
  );
}

const extras = [
  {
    title: 'NPTEL — Computer Networks & Internet Protocol',
    text: '12-week course by IIT Kharagpur. Scored 72% (Elite Top 5% topper out of 6,290 candidates).',
    meta: 'Jan–Apr 2025',
    image: 'cert-nptel.jpg',
  },
  {
    title: 'Cisco — Introduction to IoT',
    text: 'Covered IoT, digital transformation, automation, AI, intent-based networking, and security.',
    meta: 'Cisco Networking Academy',
    image: 'cert-cisco.jpg',
  },
  {
    title: 'Parul Environment Hackathon 2026',
    text: 'Participated on the theme "Designing Sustainable Futures in a Digital Age" at Parul University.',
    meta: 'June 2026 · Vadodara',
    image: 'cert-parul-hackathon.jpg',
  },
  {
    title: 'Odoo Hackathon 2026',
    text: 'Participated in the Odoo Hackathon held at Odoo India HQ, building a working solution under time constraints.',
    meta: 'Sep 2026 · Gandhinagar',
    image: 'cert-odoo-hackathon.jpg',
  },
];

export function Extras() {
  const [flipped, setFlipped] = useState({});
  const toggle = (title) => setFlipped((prev) => ({ ...prev, [title]: !prev[title] }));

  return (
    <section id="wins">
      <h2>/ Hackathons and courses</h2>
      <div className="flip-grid">
        {extras.map(({ title, text, meta, image }) => {
          const isFlipped = !!flipped[title];
          return (
            <button
              type="button"
              key={title}
              className={`flip-card${isFlipped ? ' flipped' : ''}`}
              aria-pressed={isFlipped}
              aria-label={isFlipped ? `Show details for ${title}` : `View certificate for ${title}`}
              onClick={() => toggle(title)}
            >
              <div className="flip-inner">
                <div className="flip-front">
                  <h3><span className="s">/</span> {title}</h3>
                  <p>{text}</p>
                  <div className="flip-foot">
                    <span>{meta}</span>
                    <small className="s">View cert ↻</small>
                  </div>
                </div>
                <div className="flip-back">
                  <img src={image} alt={`${title} certificate`} />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <img src="favicon.svg" alt="" width="40" height="40" aria-hidden="true" style={{ display: 'block', margin: '0 auto 12px' }} />
      <h5>Built and designed by Shreya Nair</h5>
      <h6>© All rights reserved.</h6>
    </footer>
  );
}
