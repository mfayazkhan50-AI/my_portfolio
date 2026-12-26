import React from 'react';
import { ExternalLink } from 'lucide-react';
import { CREDIBILITY_HIGHLIGHTS } from '../data/portfolioData';

export default function TrustStrip() {
  if (!CREDIBILITY_HIGHLIGHTS.length) return null;

  return (
    <section className="trust-strip" aria-label="Credibility and engineering proof">
      <div className="container trust-strip-inner">
        {CREDIBILITY_HIGHLIGHTS.map((item) => {
          const content = (
            <>
              <span className="trust-key mono">{item.eyebrow}</span>
              <strong className="trust-value">
                <span>{item.value}</span>
                {item.href && <ExternalLink size={13} />}
              </strong>
              <span className="trust-label">{item.label}</span>
            </>
          );

          return item.href ? (
            <a
              className="trust-stat trust-link"
              key={item.value}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content}
            </a>
          ) : (
            <div className="trust-stat" key={item.value}>
              {content}
            </div>
          );
        })}
      </div>
      <style>{`
        .trust-strip {
          border-block: 1px solid var(--border-subtle);
          background: linear-gradient(90deg, rgba(16, 185, 129, 0.035), rgba(248, 250, 252, 0.015), rgba(16, 185, 129, 0.035));
        }
        .trust-strip-inner {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1.15rem 1.5rem;
          padding-block: 1.55rem;
        }
        .trust-stat {
          display: flex; flex-direction: column; gap: 0.25rem;
          padding: 0.85rem 1rem; border-radius: 12px;
          background: rgba(19, 23, 32, 0.72); border: 1px solid var(--border-subtle);
          text-decoration: none; color: inherit; transition: border-color 0.22s ease;
        }
        .trust-link:hover { border-color: var(--border-emerald); }
        .trust-link:hover .trust-value { text-decoration: underline; text-underline-offset: 3px; }
        .trust-key { font-size: 0.65rem; letter-spacing: 0.08em; color: var(--text-muted); }
        .trust-value {
          display: inline-flex; align-items: center; gap: 0.35rem;
          color: var(--accent-bright); font: 600 0.96rem var(--font-heading);
        }
        .trust-label { color: var(--text-secondary); font-size: 0.8rem; line-height: 1.45; }
        @media (max-width: 960px) { .trust-strip-inner { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 540px) { .trust-strip-inner { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}