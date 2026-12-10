import { ArrowRight } from 'lucide-react';
import { HERO_DATA } from '../../data/makeupData';
import './Hero.css';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      {/* Full-Screen Background Video with Image Fallback */}
      <div className="hero__backdrop" aria-hidden="true">
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_DATA.posterImage}
        >
          <source src={HERO_DATA.videoUrl} type="video/mp4" />
          <img
            src={HERO_DATA.posterImage}
            alt={HERO_DATA.imageAlt}
            className="hero__fallback-img"
          />
        </video>
        <div className="hero__scrim" />
      </div>

      {/* Clean Editorial Foreground Content */}
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 id="hero-heading" className="display-title hero__title animate-fade-up">
            {HERO_DATA.headline}{' '}
            <span className="hero__title-accent">{HERO_DATA.headlineAccent}</span>
          </h1>
          <p className="hero__subtitle animate-fade-up animate-delay-1">{HERO_DATA.subheadline}</p>

          <button
            type="button"
            className="hero__editorial-link animate-fade-up animate-delay-2"
            onClick={() => onOpenBooking && onOpenBooking('bridal')}
          >
            <span>{HERO_DATA.primaryCta}</span>
            <ArrowRight size={17} strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </section>
  );
}
