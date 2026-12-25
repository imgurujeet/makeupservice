import { Check } from 'lucide-react';
import WhatsAppIcon from '../../components/WhatsAppIcon/WhatsAppIcon';
import { SERVICES_LIST } from '../../data/makeupData';
import { formatPrice } from '../../utils/price';
import { usePlan } from '../../plan/planContext';
import { whatsappLink } from '../../utils/whatsapp';
import './Services.css';

export default function Services() {
  const { bookService } = usePlan();
  return (
    <section id="services" className="section services" aria-labelledby="services-heading">
      <div className="container">
        <header className="services__intro">
          <h2 id="services-heading" className="display-title services__headline">
            Curated looks for{' '}
            <span className="services__headline-tilt">brides, rituals</span> &amp;
            family.
          </h2>
          <p className="services__sub">
            Starting prices and what each package includes. Every service comes to your home or
            venue in Patna.
          </p>
        </header>

        <div className="services__grid">
          {SERVICES_LIST.map((item, idx) => (
            <article key={item.id} className={`services__item services__item--${idx + 1}`}>
              <div className="services__media">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  className="services__img"
                  style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined}
                  loading="lazy"
                />
              </div>

              <div className="services__body">
                <h3 className="display-title services__title">{item.title}</h3>
                <p className="services__price">
                  from <strong>{formatPrice(item.startingPrice)}</strong>
                </p>
                <ul className="services__list">
                  {item.capabilities.map((cap) => (
                    <li key={cap}>
                      <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
                <div className="services__actions">
                  <button
                    type="button"
                    className="btn btn--dark"
                    onClick={() => bookService(item.id)}
                  >
                    Check my date
                  </button>
                  <a
                    className="services__ask"
                    href={whatsappLink(
                      `Hi The Bridal Diva, I have a question about ${item.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ask about ${item.title} on WhatsApp`}
                  >
                    <WhatsAppIcon />
                    <span>Ask</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
