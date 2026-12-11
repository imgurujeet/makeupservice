import { useState, useEffect, useRef } from 'react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { HERO_DATA } from '../../data/makeupData';
import './Hero.css';

export default function Hero({ onOpenBooking }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const isInViewRef = useRef(true);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return undefined;

    let cancelled = false;

    const tryPlay = async () => {
      if (cancelled || document.hidden || !isInViewRef.current) return;
      try {
        await video.play();
      } catch {
        // Browser blocked unmuted autoplay; fall back to muted so video still plays
        video.muted = true;
        if (!cancelled) setIsMuted(true);
        video.play().catch(() => {});
      }
    };

    const syncPlayback = () => {
      if (document.hidden || !isInViewRef.current) {
        video.pause();
      } else {
        tryPlay();
      }
    };

    // Subtle ambient volume (22%) so music never feels loud or intrusive
    video.volume = 0.22;
    video.muted = false;
    tryPlay();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewRef.current = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.15 }
    );
    observer.observe(section);

    const pauseVideo = () => video.pause();

    document.addEventListener('visibilitychange', syncPlayback);
    window.addEventListener('blur', pauseVideo);
    window.addEventListener('focus', syncPlayback);

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      window.removeEventListener('blur', pauseVideo);
      window.removeEventListener('focus', syncPlayback);
    };
  }, []);

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.volume = 0.22;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && !document.hidden && isInViewRef.current) {
      video.play().catch(() => {});
    }
  };

  return (
    <section ref={sectionRef} className="hero" aria-labelledby="hero-heading">
      {/* Full-Screen Background Video with Image Fallback */}
      <div className="hero__backdrop" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero__video"
          autoPlay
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

      {/* Top-Right Round Sound / Mute Icon */}
      <button
        type="button"
        className="hero__sound-btn"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute video music' : 'Mute video music'}
        title={isMuted ? 'Unmute music' : 'Mute music'}
        aria-pressed={!isMuted}
      >
        {isMuted ? (
          <VolumeX size={17} strokeWidth={1.75} />
        ) : (
          <Volume2 size={17} strokeWidth={1.75} />
        )}
      </button>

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
