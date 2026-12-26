import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/portfolio';

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="section wrap">
      <div className="section-top">
        <div>
          <span className="eyebrow mono">FAQ</span>
          <h2>Answers before you scope</h2>
        </div>
      </div>

      <div className="faq-list">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div className={`faq-item glass-panel ${isOpen ? 'is-open' : ''}`} key={item.q}>
              <button
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              >
                <span>{item.q}</span>
                <ChevronDown size={18} className="faq-chevron" />
              </button>
              {isOpen && <p className="faq-answer">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}