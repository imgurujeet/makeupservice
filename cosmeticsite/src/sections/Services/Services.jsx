import { ArrowUpRight } from 'lucide-react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { SERVICES_LIST } from '../../data/makeupData';
import './Services.css';

export default function Services({ onSelectService }) {
  const handleSelect = (id) => {
    if (onSelectService) onSelectService(id);
  };

  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHeader
          eyebrow="Makeup & Crew Packages"
          title="Tailored looks for brides, events, and wedding hospitality."
          description="Tap any service below to share your specific details and check availability in Patna."
        />

        <div className="services__grid">
          {SERVICES_LIST.map((item) => (
            <article key={item.id} className="services__card">
              <div
                className="services__media"
                onClick={() => handleSelect(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') handleSelect(item.id);
                }}
                aria-label={`Select ${item.title}`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="services__img"
                  style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                  loading="lazy"
                />
              </div>

              <div className="services__body">
                <span className="services__tag">{item.tag}</span>
                <h3 className="display-title services__title">{item.title}</h3>
                <p className="services__desc">{item.description}</p>

                <ul className="services__list">
                  {item.capabilities.map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="services__link"
                  onClick={() => handleSelect(item.id)}
                >
                  <span>Book This Package</span>
                  <ArrowUpRight size={15} strokeWidth={1.75} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
