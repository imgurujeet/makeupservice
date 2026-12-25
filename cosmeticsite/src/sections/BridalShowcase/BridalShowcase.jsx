import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRIDAL_SHOWCASE } from '../../data/makeupData';
import { usePlan } from '../../plan/planContext';
import './BridalShowcase.css';

const PROMO_SLIDES = [
  {
    id: 'trial',
    backWord: 'FLAWLESS',
    lineOne: 'Try Your Bridal Look',
    lineTwo: 'Before The Wedding.',
    cta: 'Book Trial Now',
    serviceId: 'bridal',
  },
  {
    id: 'sweatproof',
    backWord: 'GLOW',
    lineOne: 'Fresh Through',
    lineTwo: 'Haldi, Pheras & Sangeet.',
    cta: 'Book Your Date',
    serviceId: 'bridal',
  },
  {
    id: 'doorstep',
    backWord: 'DOORSTEP',
    lineOne: 'We Come To You,',
    lineTwo: 'At Home or Hall.',
    cta: 'Book Family Makeup',
    serviceId: 'party-family',
  },
];

export default function BridalShowcase() {
  const { bookService } = usePlan();
  const stageRef = useRef(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [reveal, setReveal] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % PROMO_SLIDES.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-driven 3D entrance: model rises & scales forward as section enters view
  useEffect(() => {
    const updateReveal = () => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when top hits bottom of screen -> 1 when top reaches ~35% from top
      const raw = (vh - rect.top) / (vh * 0.65);
      setReveal(Math.min(1, Math.max(0, raw)));
    };

    window.addEventListener('scroll', updateReveal, { passive: true });
    updateReveal();
    return () => window.removeEventListener('scroll', updateReveal);
  }, []);

  const activeSlide = PROMO_SLIDES[slideIndex];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: px * 16, y: py * 10 });
  };

  const resetOffset = () => setOffset({ x: 0, y: 0 });

  const modelY = (1 - reveal) * 48;
  const modelScale = 0.94 + reveal * 0.06;
  const wordY = (1 - reveal) * 24;
  const depthWordStyle = {
    opacity: 0.25 + reveal * 0.75,
    transform: `translate(calc(-50% + ${offset.x * 0.6}px), calc(-50% + ${
      offset.y * 0.6 + wordY
    }px))`,
  };

  return (
    <section className="bridal-showcase" aria-labelledby="showcase-heading">
      <div className="container">
        <div
          ref={stageRef}
          className="bridal-showcase__stage"
          onMouseMove={handleMouseMove}
          onMouseLeave={resetOffset}
        >
          {/* Layer 0: Golden Bokeh Drapery */}
          <img
            src={BRIDAL_SHOWCASE.bgImage}
            alt=""
            className="bridal-showcase__bg"
            style={{
              transform: `scale(1.06) translate(${-offset.x * 0.35}px, ${-offset.y * 0.35}px)`,
            }}
            loading="lazy"
          />

          {/* Layer 1: Statement Typography Behind Subject */}
          <div
            key={`word-${activeSlide.id}`}
            className="bridal-showcase__depth-word"
            style={depthWordStyle}
            aria-hidden="true"
          >
            {activeSlide.backWord}
          </div>

          {/* Layer 2: Scroll-Revealed Cutout Model + Gold Silhouette Outline */}
          <div
            className="bridal-showcase__model-wrap"
            style={{
              opacity: 0.35 + reveal * 0.65,
              transform: `translate(${offset.x * 0.85}px, ${
                offset.y * 0.4 + modelY
              }px) scale(${modelScale})`,
            }}
            aria-hidden="true"
          >
            <img
              src={BRIDAL_SHOWCASE.modelImage}
              alt=""
              className="bridal-showcase__outline"
              loading="lazy"
            />
            <img
              src={BRIDAL_SHOWCASE.modelImage}
              alt={BRIDAL_SHOWCASE.imageAlt}
              className="bridal-showcase__model"
              loading="lazy"
            />
          </div>

          <div className="bridal-showcase__scrim" aria-hidden="true" />

          {/* Layer 3: Less Text, Bold Conversion Copy */}
          <div className="bridal-showcase__copy">
            <div key={activeSlide.id} className="bridal-showcase__slide-text">
              <h2 id="showcase-heading" className="display-title bridal-showcase__title">
                {activeSlide.lineOne}{' '}
                <span className="bridal-showcase__title-gold">{activeSlide.lineTwo}</span>
              </h2>
            </div>

            <div className="bridal-showcase__footer">
              <button
                type="button"
                className="bridal-showcase__link"
                onClick={() => bookService(activeSlide.serviceId)}
              >
                <span>{activeSlide.cta}</span>
                <ArrowRight size={16} strokeWidth={1.75} />
              </button>

              <div className="bridal-showcase__dots" role="tablist" aria-label="Wedding highlights">
                {PROMO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === slideIndex}
                    aria-label={slide.lineOne}
                    className={`bridal-showcase__dot ${
                      idx === slideIndex ? 'bridal-showcase__dot--active' : ''
                    }`}
                    onClick={() => setSlideIndex(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
