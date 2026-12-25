import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import LottieArt from '../../components/LottieArt/LottieArt';
import WhatsAppIcon from '../../components/WhatsAppIcon/WhatsAppIcon';
import { usePlan } from '../../plan/planContext';
import { whatsappLink } from '../../utils/whatsapp';
import { HERO_DATA } from '../../data/makeupData';
import './Hero.css';

export default function Hero() {
  const { openPlan, count } = usePlan();
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const isInViewRef = useRef(true);
  const [isMuted, setIsMuted] = useState(true);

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
        // Autoplay refused (e.g. data saver): the poster stays in place.
      }
    };

    const syncPlayback = () => {
      if (document.hidden || !isInViewRef.current) {
        video.pause();
      } else {
        tryPlay();
      }
    };

    // Starts silent; visitors turn the music on themselves
    video.muted = true;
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
          muted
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
        <LottieArt name="petals" loop ambient className="hero__petals" fit="xMidYMid slice" />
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

          <div className="hero__actions animate-fade-up animate-delay-2" data-hides-bar>
            <button
              type="button"
              className="btn btn--gold"
              onClick={() => openPlan(count ? 'details' : 'pick')}
            >
              {HERO_DATA.primaryCta}
            </button>
            <a
              className="btn btn--ghost-light"
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>{HERO_DATA.secondaryCta}</span>
            </a>
          </div>

          <ul className="hero__facts animate-fade-up animate-delay-3">
            {HERO_DATA.highlights.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
