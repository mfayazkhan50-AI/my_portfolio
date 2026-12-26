import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { handleSpotlightMove } from '../hooks/useMotion';
import ContactCTA from './ContactCTA';

export default function ServiceCard({ service, compact = false }) {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <article
      className="service-card glass-card spotlight-card"
      id={service.id}
      onMouseMove={handleSpotlightMove}
    >
      <div className="service-card-head">
        {service.moduleCode && (
          <span className="service-module-code mono">{service.moduleCode}</span>
        )}
        <h3>{service.title}</h3>
        <p className="service-outcome">{service.outcome}</p>
        {!compact && service.audience && (
          <p className="service-audience"><strong>Best for:</strong> {service.audience}</p>
        )}
      </div>

      <ul className="service-deliverables">
        {service.deliverables.map((item) => (
          <li key={item}>
            <span className="deliverable-icon" aria-hidden="true"><Check size={13} /></span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="service-tech" aria-label="Core technologies">
        {service.technology.map((tech) => (
          <span className="service-chip mono" key={tech}>{tech}</span>
        ))}
      </div>

      {!compact && service.faqs?.length > 0 && (
        <div className="service-faqs">
          <h4 className="mono">Common Questions</h4>
          {service.faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div className="faq-item" key={faq.question}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                >
                  <span>{faq.question}</span>
                  {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {isOpen && <p className="faq-answer">{faq.answer}</p>}
              </div>
            );
          })}
        </div>
      )}

      {!compact && (
        <div className="service-footer">
          <ContactCTA
            className="btn btn-secondary"
            location={`service-${service.id}`}
            label="Scope This Module"
          />
        </div>
      )}

      <style>{`
        .service-card { display: flex; flex-direction: column; padding: 1.5rem; height: 100%; }
        .service-module-code {
          display: inline-block; margin-bottom: 0.7rem; padding: 0.2rem 0.55rem; border-radius: 6px;
          background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.25);
          color: var(--accent-bright); font-size: 0.7rem;
        }
        .service-card-head h3 { margin: 0 0 0.55rem; font-size: 1.24rem; }
        .service-outcome { margin: 0 0 0.75rem; color: var(--text-secondary); font-size: 0.9rem; line-height: 1.58; }
        .service-audience { margin: 0 0 1rem; color: var(--text-muted); font-size: 0.83rem; }
        .service-audience strong { color: var(--text-main); }
        .service-deliverables { list-style: none; margin: 0 0 1.25rem; padding: 0; display: grid; gap: 0.55rem; }
        .service-deliverables li { display: flex; align-items: flex-start; gap: 0.55rem; color: var(--text-secondary); font-size: 0.85rem; line-height: 1.48; }
        .deliverable-icon {
          display: grid; place-items: center; flex: 0 0 19px; width: 19px; height: 19px; margin-top: 2px;
          border-radius: 50%; background: rgba(16, 185, 129, 0.14); color: var(--accent-bright);
        }
        .service-tech { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: auto; padding-top: 0.45rem; }
        .service-chip {
          padding: 0.2rem 0.52rem; border-radius: 6px; font-size: 0.71rem;
          background: rgba(255, 255, 255, 0.035); border: 1px solid var(--border-subtle); color: #A7F3D0;
        }
        .service-faqs { margin-top: 1.35rem; padding-top: 1.1rem; border-top: 1px solid var(--border-subtle); }
        .service-faqs h4 { margin: 0 0 0.65rem; font-size: 0.74rem; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.06em; }
        .faq-item { border-bottom: 1px solid rgba(255, 255, 255, 0.06); }
        .faq-trigger {
          display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; width: 100%;
          padding: 0.65rem 0; background: none; border: 0; color: var(--text-main); text-align: left;
          font: 500 0.85rem var(--font-body); cursor: pointer;
        }
        .faq-trigger:hover { color: var(--accent-bright); }
        .faq-answer { margin: 0 0 0.75rem; color: var(--text-muted); font-size: 0.83rem; line-height: 1.55; }
        .service-footer { margin-top: 1.25rem; }
        .service-footer .btn { width: 100%; font-size: 0.84rem; }
      `}</style>
    </article>
  );
}