import { ArrowRight } from 'lucide-react';
import { BRIDAL_SHOWCASE } from '../../data/makeupData';
import './BridalShowcase.css';

export default function BridalShowcase({ onOpenBooking }) {
  return (
    <section className="bridal-showcase" aria-labelledby="showcase-heading">
      <div className="container">
        <div className="bridal-showcase__stage">
          {/* Layer 0: Golden Bokeh Drapery */}
          <img
            src={BRIDAL_SHOWCASE.bgImage}
            alt=""
            className="bridal-showcase__bg"
            loading="lazy"
          />
          <div className="bridal-showcase__scrim" aria-hidden="true" />

          {/* Layer 1: Outlined Depth Typography Behind Subject */}
          <div className="bridal-showcase__depth-word" aria-hidden="true">
            SAJNA
          </div>

          {/* Layer 2: Couture Gold Silhouette Outline + Cutout Model */}
          <div className="bridal-showcase__model-wrap" aria-hidden="true">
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

          {/* Layer 3: Thin Editorial Text Overlay */}
          <div className="bridal-showcase__copy">
            <span className="eyebrow bridal-showcase__eyebrow">Signature Bridal</span>
            <h2 id="showcase-heading" className="display-title bridal-showcase__title">
              Gold-Lit Skin.{' '}
              <span className="bridal-showcase__title-outline">Weightless Glow.</span>
            </h2>

            <button
              type="button"
              className="bridal-showcase__link"
              onClick={() => onOpenBooking && onOpenBooking('bridal')}
            >
              <span>{BRIDAL_SHOWCASE.cta}</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
