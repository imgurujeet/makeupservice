import { useState } from 'react';
import { ArrowUpRight, Plus, Minus } from 'lucide-react';
import { SERVICES_LIST } from '../../data/makeupData';
import './Services.css';

function splitTag(tag) {
  const parts = tag.split('·').map((part) => part.trim());
  return {
    category: parts[0] || tag,
    price: parts[1] || '',
  };
}

export default function Services({ onSelectService }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleDetails = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleBook = (e, id) => {
    e.stopPropagation();
    if (onSelectService) onSelectService(id);
  };

  return (
    <section id="services" className="section services">
      <div className="container">
        <header className="services__intro">
          <div className="services__intro-top">
            <span className="eyebrow">Makeup &amp; Crew Packages</span>
            <span className="services__ribbon">Patna Bridal &amp; Hospitality</span>
          </div>
          <h2 className="display-title services__headline">
            Curated looks for{' '}
            <span className="services__headline-tilt">brides, rituals</span> &amp;
            wedding hospitality.
          </h2>
          <p className="services__sub">
            Tap any look to reveal inclusions, or reserve your date directly.
          </p>
        </header>

        <div className="services__grid">
          {SERVICES_LIST.map((item, idx) => {
            const isOpen = expandedId === item.id;
            const numLabel = String(idx + 1).padStart(2, '0');
            const { category, price } = splitTag(item.tag);

            return (
              <article
                key={item.id}
                className={`services__item services__item--${idx + 1} ${
                  isOpen ? 'services__item--open' : ''
                }`}
              >
                <div
                  className="services__media"
                  onClick={() => toggleDetails(item.id)}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? 'Hide' : 'View'} details for ${item.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleDetails(item.id);
                    }
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className="services__img"
                    style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                    loading="lazy"
                  />

                  <span className="services__index" aria-hidden="true">
                    {numLabel}
                  </span>

                  {price && (
                    <span className="services__stamp" aria-label={price}>
                      {price}
                    </span>
                  )}
                </div>

                <div className="services__body">
                  <div
                    className="services__header"
                    onClick={() => toggleDetails(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleDetails(item.id);
                      }
                    }}
                  >
                    <span className="services__category">
                      <span className="services__category-num">{numLabel}</span>
                      <span aria-hidden="true">/</span>
                      <span>{category}</span>
                    </span>
                    <h3 className="display-title services__title">{item.title}</h3>
                  </div>

                  <div className="services__details" aria-hidden={!isOpen}>
                    <div className="services__details-inner">
                      <div className="services__drawer">
                        <p className="services__desc">{item.description}</p>
                        <ul className="services__list">
                          {item.capabilities.map((cap) => (
                            <li key={cap}>{cap}</li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className="services__drawer-cta"
                          onClick={(e) => handleBook(e, item.id)}
                        >
                          <span>Book This Package</span>
                          <ArrowUpRight size={15} strokeWidth={1.85} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="services__actions">
                    <button
                      type="button"
                      className="services__toggle"
                      onClick={() => toggleDetails(item.id)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? (
                        <>
                          <Minus size={14} strokeWidth={1.75} />
                          <span>Close Details</span>
                        </>
                      ) : (
                        <>
                          <Plus size={14} strokeWidth={1.75} />
                          <span>Explore Look</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      className="services__book"
                      onClick={(e) => handleBook(e, item.id)}
                    >
                      <span>Book Date</span>
                      <ArrowUpRight size={15} strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
