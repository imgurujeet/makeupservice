import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { PROMISE_ITEMS } from '../../data/makeupData';
import './OurPromise.css';

function PromiseLuxuryIcon({ id }) {
  switch (id) {
    case 'hygiene':
      return (
        <svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true">
          {/* Duotone Couture Makeup Brush + Sparkle */}
          <path
            d="M8.5 25.5c-.8-.8-.8-2.1 0-2.9l6.8-6.8 2.9 2.9-6.8 6.8c-.8.8-2.1.8-2.9 0Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M15.3 15.8l3.9-7.8c.5-1 1.7-1.4 2.6-.9l2.1 1.1c1 .5 1.3 1.7.8 2.7l-6.5 7.8"
            fill="currentColor"
            fillOpacity="0.38"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M10 6.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2L7 9.5l2.2-.8.8-2.2Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'brands':
      return (
        <svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true">
          {/* Duotone Luxury Lipstick + Faceted Cap */}
          <rect
            x="10.5"
            y="16"
            width="11"
            height="10.5"
            rx="2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M12.5 16V9.2c0-1.6 1.8-3.4 3.5-4.4 1.7 1 3.5 2.8 3.5 4.4V16"
            fill="currentColor"
            fillOpacity="0.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M10.5 20.5h11" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
        </svg>
      );
    case 'lighting':
      return (
        <svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true">
          {/* Duotone Studio Ring Light + Rays */}
          <circle
            cx="16"
            cy="16"
            r="6.8"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <circle cx="16" cy="16" r="2.6" fill="currentColor" fillOpacity="0.45" />
          <path
            d="M16 4v2.8M16 25.2V28M4 16h2.8M25.2 16H28M7.5 7.5l2 2M22.5 22.5l2 2M24.5 7.5l-2 2M9.5 22.5l-2 2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" width="30" height="30" fill="none" aria-hidden="true">
          {/* Duotone Royal Lotus & Hospitality Crest */}
          <path
            d="M16 6c3.4 4.4 3.4 9.6 0 14-3.4-4.4-3.4-9.6 0-14Z"
            fill="currentColor"
            fillOpacity="0.38"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M16 20c-5.2-2.2-8.2-6.2-6.8-9.8 3.4.5 5.8 4.2 6.8 9.8Zm0 0c5.2-2.2 8.2-6.2 6.8-9.8-3.4.5-5.8 4.2-6.8 9.8Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M9 24.5h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function OurPromise() {
  return (
    <section id="promise" className="section our-promise" aria-label="Our Quality Promise">
      {/* Subtle Artistic Floral Arch Line-Art */}
      <svg
        className="our-promise__art"
        viewBox="0 0 1440 480"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-60 400 C 320 120, 680 420, 1060 160 C 1260 30, 1380 120, 1500 80"
          stroke="#B89B72"
          strokeOpacity="0.16"
          strokeWidth="1.2"
        />
        <circle
          cx="1240"
          cy="110"
          r="95"
          stroke="#B89B72"
          strokeOpacity="0.12"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
      </svg>

      <div className="container our-promise__inner">
        <SectionHeader
          dark
          eyebrow="Our Promise"
          title="Clean kits, genuine products, and calm readiness."
          description="Simple standards we follow at every Patna wedding."
        />

        <div className="our-promise__grid">
          {PROMISE_ITEMS.map((item, idx) => (
            <article
              key={item.id}
              className={`our-promise__card ${
                idx % 2 === 1 ? 'our-promise__card--stagger' : ''
              }`}
            >
              <span className="our-promise__watermark" aria-hidden="true">
                {item.num}
              </span>
              <div className="our-promise__card-top">
                <span className="our-promise__icon" aria-hidden="true">
                  <PromiseLuxuryIcon id={item.id} />
                </span>
                <span className="our-promise__num">{item.num}</span>
              </div>
              <h3 className="display-title our-promise__card-title">{item.title}</h3>
              <p className="our-promise__card-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
