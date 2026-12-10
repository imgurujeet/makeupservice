import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { FAQ_ITEMS } from '../../data/faqData';
import './FAQ.css';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <div className="faq__intro">
          <SectionHeader
            eyebrow="Common Questions"
            title="Everything you want to know before booking."
            description="Clear answers on bridal trials, home visits, hygiene, and sweat-proof finishes."
          />
        </div>

        <div className="faq__list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="faq__item">
                <button
                  type="button"
                  className="faq__trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.question}</span>
                  <span className="faq__icon" aria-hidden="true">
                    {isOpen ? <Minus size={17} strokeWidth={1.6} /> : <Plus size={17} strokeWidth={1.6} />}
                  </span>
                </button>
                {isOpen && <p className="faq__answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
