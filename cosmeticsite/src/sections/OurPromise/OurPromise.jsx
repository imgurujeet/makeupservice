import { ShieldCheck, Gem, Sun, Users } from 'lucide-react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { PROMISE_ITEMS } from '../../data/makeupData';
import './OurPromise.css';

const PROMISE_ICONS = {
  hygiene: ShieldCheck,
  brands: Gem,
  lighting: Sun,
  staff: Users,
};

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
          strokeOpacity="0.14"
          strokeWidth="1.2"
        />
        <circle
          cx="1240"
          cy="110"
          r="95"
          stroke="#B89B72"
          strokeOpacity="0.1"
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
          {PROMISE_ITEMS.map((item) => {
            const Icon = PROMISE_ICONS[item.id] || ShieldCheck;
            return (
              <article key={item.id} className="our-promise__card">
                <div className="our-promise__card-top">
                  <span className="our-promise__num">{item.num}</span>
                  <span className="our-promise__icon" aria-hidden="true">
                    <Icon size={16} strokeWidth={1.6} />
                  </span>
                </div>
                <h3 className="display-title our-promise__card-title">{item.title}</h3>
                <p className="our-promise__card-desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
