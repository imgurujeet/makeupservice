import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/faqData';
import './FAQ.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <div className="faq__intro">
          <span className="eyebrow">Common Questions</span>
          <h2 className="display-title faq__title">
            Everything you want to know{' '}
            <span className="faq__title-accent">before booking.</span>
          </h2>
          <p className="faq__desc">
            Clear answers on bridal trials, home visits, hygiene, and sweat-proof
            finishes across Patna.
          </p>
          <a href="#book" className="faq__nudge">
            Still have a question? Ask us below
          </a>
        </div>

        <div className="faq__list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const numLabel = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={item.question}
                className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span className="faq__question-wrap">
                    <span className="faq__num" aria-hidden="true">
                      {numLabel}
                    </span>
                    <span className="faq__question">{item.question}</span>
                  </span>
                  <span className="faq__icon" aria-hidden="true">
                    {isOpen ? (
                      <Minus size={15} strokeWidth={1.75} />
                    ) : (
                      <Plus size={15} strokeWidth={1.75} />
                    )}
                  </span>
                </button>

                <div className="faq__answer-wrap" aria-hidden={!isOpen}>
                  <div className="faq__answer-inner">
                    <p className="faq__answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
