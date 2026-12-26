import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOOKING_URL, HOME_COPY, PROFILE } from '../data/portfolioData';
import ContactCTA from './ContactCTA';
import AgentSandbox from './AgentSandbox';

export default function Hero() {
  const primaryCtaLabel = BOOKING_URL ? 'Book a 15-Min Call' : 'Scope Your Project (2-Min Brief)';

  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="status-badge">
            <span className="pulse-dot" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1>
            {HOME_COPY.heroBefore}
            <span className="gradient-text">{HOME_COPY.heroHighlight}</span>
            {HOME_COPY.heroAfter}
          </h1>

          <p className="hero-lead">{HOME_COPY.heroSupporting}</p>

          <div className="hero-actions">
            <ContactCTA className="btn btn-primary" location="hero" label={primaryCtaLabel} />
            <Link className="btn btn-secondary" to="/projects">
              {HOME_COPY.workCta} <ArrowRight size={17} />
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <AgentSandbox />
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: clamp(3.5rem, 7.5vw, 6rem) 0 clamp(3.25rem, 6.5vw, 5rem);
        }
        .hero-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.02fr) minmax(0, 1fr);
          gap: clamp(2.25rem, 4.5vw, 3.5rem);
          align-items: center;
        }
        .hero-copy h1 {
          margin: 1.2rem 0 1.2rem;
          font-size: clamp(2.35rem, 4.6vw, 3.8rem);
          line-height: 1.06;
          letter-spacing: -0.035em;
        }
        .hero-lead {
          max-width: 560px;
          color: var(--text-secondary);
          font-size: clamp(1rem, 1.5vw, 1.12rem);
          line-height: 1.65;
          margin-bottom: 0;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-top: 1.85rem;
        }
        .hero-visual { min-width: 0; }
        @media (max-width: 980px) {
          .hero-grid { grid-template-columns: 1fr; }
          .hero-copy { max-width: 680px; }
        }
        @media (max-width: 480px) {
          .hero-actions .btn { flex: 1 1 100%; }
        }
      `}</style>
    </section>
  );
}