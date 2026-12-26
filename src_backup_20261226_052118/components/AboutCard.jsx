import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOME_COPY, PROFILE } from '../data/portfolioData';
import { handleSpotlightMove } from '../hooks/useMotion';

export default function AboutCard() {
  return (
    <article className="about-card glass-card spotlight-card" onMouseMove={handleSpotlightMove}>
      <img src={PROFILE.photo} alt={PROFILE.name} width="1024" height="1024" loading="lazy" />
      <div>
        <span className="section-tag">{HOME_COPY.aboutCardEyebrow}</span>
        <h2>{PROFILE.name}</h2>
        <p>{PROFILE.intro}</p>
        <Link className="btn btn-secondary" to="/about">
          Operator Profile <ArrowRight size={15} />
        </Link>
      </div>
      <style>{`
        .about-card { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 1.4rem; padding: 1.6rem; }
        .about-card > img {
          display: block; width: 108px; height: 108px; border: 1px solid rgba(16, 185, 129, 0.45);
          border-radius: 50%; object-fit: cover; background: #18181B;
        }
        .about-card h2 { margin: 0.4rem 0 0.45rem; font-size: 1.38rem; }
        .about-card p { margin-bottom: 1rem; font-size: 0.9rem; color: var(--text-secondary); max-width: 640px; }
        .about-card .btn { font-size: 0.82rem; }
        @media (max-width: 560px) {
          .about-card { grid-template-columns: minmax(0, 1fr); }
          .about-card > img { width: 88px; height: 88px; }
        }
      `}</style>
    </article>
  );
}