import { useState } from 'react';
import { Check, Droplets, Sparkles, ShieldCheck } from 'lucide-react';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { PROCESS_STEPS } from '../../data/makeupData';
import './HowWeWork.css';

const STEP_ICONS = {
  'skin-prep': Droplets,
  'soft-glam': Sparkles,
  'long-wear': ShieldCheck,
};

export default function HowWeWork() {
  const [activeId, setActiveId] = useState(PROCESS_STEPS[0].id);
  const activeStep =
    PROCESS_STEPS.find((step) => step.id === activeId) || PROCESS_STEPS[0];

  return (
    <section id="process" className="section how-we-work" aria-labelledby="process-heading">
      <div className="container">
        <SectionHeader
          eyebrow="How We Work"
          title="Three calm steps to effortless bridal radiance."
          description="Skin-first preparation, breathable layering, and all-night comfort."
        />

        <div className="how-we-work__tabs" role="tablist" aria-label="Makeup Process Steps">
          {PROCESS_STEPS.map((step) => {
            const Icon = STEP_ICONS[step.id] || Sparkles;
            const isActive = step.id === activeId;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`how-we-work__tab ${isActive ? 'how-we-work__tab--active' : ''}`}
                onClick={() => setActiveId(step.id)}
              >
                <span className="how-we-work__tab-index">{step.index}</span>
                <Icon size={17} strokeWidth={1.6} />
                <span className="how-we-work__tab-title">{step.title}</span>
              </button>
            );
          })}
        </div>

        <div className="how-we-work__panel" role="tabpanel">
          <div className="how-we-work__copy">
            <p className="how-we-work__subtitle">{activeStep.subtitle}</p>
            <h3 className="display-title how-we-work__heading">{activeStep.title}</h3>
            <p className="how-we-work__desc">{activeStep.description}</p>

            <ul className="how-we-work__highlights">
              {activeStep.highlights.map((item) => (
                <li key={item} className="how-we-work__highlight">
                  <span className="how-we-work__check" aria-hidden="true">
                    <Check size={13} strokeWidth={2.2} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <dl className="how-we-work__metrics">
              {activeStep.metrics.map((metric) => (
                <div key={metric.label} className="how-we-work__metric">
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="how-we-work__media">
            <img
              src={activeStep.image}
              alt={activeStep.imageAlt}
              className="how-we-work__img"
              style={
                activeStep.imagePosition ? { objectPosition: activeStep.imagePosition } : undefined
              }
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
