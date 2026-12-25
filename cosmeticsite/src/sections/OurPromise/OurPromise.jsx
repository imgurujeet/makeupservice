import { useState } from 'react';
import LottieArt from '../../components/LottieArt/LottieArt';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { PROMISE_ITEMS } from '../../data/makeupData';
import './OurPromise.css';

const PROMISE_ART = {
  hygiene: 'brush',
  brands: 'lipstick',
  lighting: 'ringlight',
  staff: 'cloche',
};

function PromiseCard({ item, staggered }) {
  const [replays, setReplays] = useState(0);

  return (
    <article
      className={`our-promise__card ${staggered ? 'our-promise__card--stagger' : ''}`}
      onPointerEnter={() => setReplays((n) => n + 1)}
    >
      <LottieArt name={PROMISE_ART[item.id]} className="our-promise__art-icon" replayKey={replays} />
      <h3 className="display-title our-promise__card-title">{item.title}</h3>
      <p className="our-promise__card-desc">{item.description}</p>
    </article>
  );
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
            <PromiseCard key={item.id} item={item} staggered={idx % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
