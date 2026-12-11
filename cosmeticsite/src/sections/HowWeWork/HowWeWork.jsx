import { useState, useEffect, useRef } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/makeupData';
import './HowWeWork.css';

function StepLuxuryIcon({ id }) {
  if (id === 'skin-prep') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M12 3.2C12 3.2 6.5 9.6 6.5 14a5.5 5.5 0 0 0 11 0c0-4.4-5.5-10.8-5.5-10.8Z"
          stroke="currentColor"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path
          d="M9.6 14.5a2.6 2.6 0 0 0 2.4 2.5"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === 'soft-glam') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M5 19l8.5-8.5m0 0l2.2-5.2 3.1 3.1-5.3 2.1Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 14.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M12 3.5 19 8.5 12 20.5 5 8.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M5 8.5h14M12 3.5v17" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
    </svg>
  );
}

const STEP_WATERMARKS = {
  'skin-prep': 'PREP',
  'soft-glam': 'GLOW',
  'long-wear': 'LOCK',
};

export default function HowWeWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 2, y: -4 });
  const runwayRef = useRef(null);
  const manualLockRef = useRef(false);
  const touchStartXRef = useRef(null);

  const activeStep = PROCESS_STEPS[activeIndex] || PROCESS_STEPS[0];

  // Scroll-driven in-place switching across the pinned runway (01 -> 02 -> 03)
  useEffect(() => {
    const onScroll = () => {
      if (manualLockRef.current) return;
      const runway = runwayRef.current;
      if (!runway) return;

      const rect = runway.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      let nextIndex = 0;
      if (progress >= 0.66) nextIndex = 2;
      else if (progress >= 0.32) nextIndex = 1;

      setActiveIndex(nextIndex);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const selectIndex = (idx) => {
    manualLockRef.current = true;
    setActiveIndex(idx);
    window.setTimeout(() => {
      manualLockRef.current = false;
    }, 900);
  };

  const stepRelative = (delta) => {
    const nextIdx = (activeIndex + delta + PROCESS_STEPS.length) % PROCESS_STEPS.length;
    selectIndex(nextIdx);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 36) {
      stepRelative(dx < 0 ? 1 : -1);
    }
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 9, y: px * 11 });
  };

  const resetTilt = () => setTilt({ x: 2, y: -4 });

  return (
    <section id="process" className="how-we-work" aria-labelledby="process-heading">
      <div ref={runwayRef} className="how-we-work__runway">
        <div className="how-we-work__pin">
          <div className="container">
            <div className="how-we-work__bento">
              {/* Left Column: Header + Interactive Bento Steps */}
              <div className="how-we-work__left">
                <div className="how-we-work__bento-header">
                  <span className="eyebrow">How We Work</span>
                  <h2 id="process-heading" className="display-title how-we-work__main-title">
                    Three calm steps to{' '}
                    <span className="how-we-work__accent-word">effortless</span> bridal radiance.
                  </h2>
                  <p className="how-we-work__lead">
                    Skin-first preparation, breathable layering, and all-night comfort.
                  </p>
                </div>

                <div
                  className="how-we-work__bento-steps"
                  role="tablist"
                  aria-label="Makeup Process Steps"
                >
                  {PROCESS_STEPS.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`how-we-work__step ${
                          isActive ? 'how-we-work__step--active' : ''
                        }`}
                        onClick={() => selectIndex(idx)}
                      >
                        {isActive && (
                          <span className="how-we-work__step-watermark" aria-hidden="true">
                            {STEP_WATERMARKS[step.id]}
                          </span>
                        )}

                        <div className="how-we-work__step-head">
                          <span className="how-we-work__step-num">{step.index}</span>
                          <span className="how-we-work__step-title">{step.title}</span>
                          <span className="how-we-work__step-icon" aria-hidden="true">
                            <StepLuxuryIcon id={step.id} />
                          </span>
                        </div>

                        {isActive && (
                          <div className="how-we-work__step-body">
                            <p className="how-we-work__desc">{step.description}</p>
                            <ul className="how-we-work__highlights">
                              {step.highlights.map((item) => (
                                <li key={item} className="how-we-work__highlight">
                                  <Check size={13} strokeWidth={2.2} className="how-we-work__check" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Centered Swipeable 3D Portrait */}
              <div
                className="how-we-work__bento-media"
                role="tabpanel"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                onMouseMove={handleMouseMove}
                onMouseLeave={resetTilt}
              >
                <div
                  className="how-we-work__card-3d"
                  style={{
                    transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  }}
                >
                  <div className="how-we-work__back-wire" aria-hidden="true" />

                  <div className="how-we-work__frame">
                    <img
                      key={activeStep.id}
                      src={activeStep.image}
                      alt={activeStep.imageAlt}
                      className="how-we-work__img"
                      style={
                        activeStep.imagePosition
                          ? { objectPosition: activeStep.imagePosition }
                          : undefined
                      }
                      loading="lazy"
                    />
                    <div className="how-we-work__vignette" aria-hidden="true" />
                  </div>

                  <div className="how-we-work__float-top" aria-hidden="true">
                    <span className="how-we-work__float-dot" />
                    <span>{activeStep.metrics[0]?.value}</span>
                  </div>

                  <div className="how-we-work__caption">
                    <span className="how-we-work__caption-num">{activeStep.index}</span>
                    <span>{activeStep.subtitle}</span>
                  </div>
                </div>

                <div className="how-we-work__controls">
                  <div className="how-we-work__dots" role="tablist" aria-label="Select step slide">
                    {PROCESS_STEPS.map((step, idx) => (
                      <button
                        key={step.id}
                        type="button"
                        aria-label={`Show ${step.title}`}
                        aria-selected={idx === activeIndex}
                        className={`how-we-work__dot ${
                          idx === activeIndex ? 'how-we-work__dot--active' : ''
                        }`}
                        onClick={() => selectIndex(idx)}
                      />
                    ))}
                  </div>
                  <div className="how-we-work__arrows">
                    <button
                      type="button"
                      className="how-we-work__arrow-btn"
                      aria-label="Previous step"
                      onClick={() => stepRelative(-1)}
                    >
                      <ChevronLeft size={16} strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      className="how-we-work__arrow-btn"
                      aria-label="Next step"
                      onClick={() => stepRelative(1)}
                    >
                      <ChevronRight size={16} strokeWidth={1.8} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
