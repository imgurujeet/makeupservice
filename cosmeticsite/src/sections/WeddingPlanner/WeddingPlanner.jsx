import { Link } from 'react-router';
import { Check, Plus } from 'lucide-react';
import LottieArt from '../../components/LottieArt/LottieArt';
import WhatsAppIcon from '../../components/WhatsAppIcon/WhatsAppIcon';
import { SERVICES_LIST } from '../../data/makeupData';
import { formatPrice } from '../../utils/price';
import { usePlan } from '../../plan/planContext';
import { whatsappLink } from '../../utils/whatsapp';
import './WeddingPlanner.css';

const FRAMES_PER_BLOOM = 40;

export default function WeddingPlanner() {
  const { quantities, items, count, total, needsQuote, summary, setQty, openPlan } = usePlan();
  const teamSize = items.filter((item) => item.group !== 'makeup').length;
  const isEmpty = count === 0;
  // One ring of petals per makeup function, and one for the event team
  const blooms = count - teamSize + (teamSize ? 1 : 0);

  let totalLabel = formatPrice(total);
  if (isEmpty) totalLabel = 'Pick a function';
  else if (total === 0) totalLabel = 'Custom quote';

  const message = `Hi The Bridal Diva, I am planning: ${summary}.${
    total ? ` Your site shows a starting total of ${formatPrice(total)}.` : ''
  } Please share availability and a final quote.`;

  return (
    <section id="plan" className="section planner" aria-labelledby="planner-heading">
      <div className="container planner__grid">
        <div>
          <h2 id="planner-heading" className="display-title planner__title">
            Which functions are you planning?
          </h2>
          <p className="planner__lead">
            Tap each one you need. Your starting total adds up as you go.
          </p>

          <div className="planner__options">
            {SERVICES_LIST.map((service) => {
              const isOn = Boolean(quantities[service.id]);
              return (
                <button
                  key={service.id}
                  type="button"
                  className={`planner__option ${isOn ? 'planner__option--on' : ''}`}
                  aria-pressed={isOn}
                  onClick={() => setQty(service.id, isOn ? 0 : 1)}
                >
                  <span className="planner__tick" aria-hidden="true">
                    {isOn ? <Check size={16} strokeWidth={2.5} /> : <Plus size={16} />}
                  </span>
                  <span className="planner__option-title">{service.title}</span>
                  <span className="planner__option-price">
                    {formatPrice(service.startingPrice)}
                  </span>
                </button>
              );
            })}
            <Link
              to="/events"
              className={`planner__option ${teamSize ? 'planner__option--on' : ''}`}
            >
              <span className="planner__tick" aria-hidden="true">
                {teamSize ? <Check size={16} strokeWidth={2.5} /> : <Plus size={16} />}
              </span>
              <span className="planner__option-title">Staff &amp; entertainers</span>
              <span className="planner__option-price">
                {teamSize ? `${teamSize} added` : 'Choose team'}
              </span>
            </Link>
          </div>
        </div>

        <div className="planner__summary">
          <LottieArt
            name="lotus"
            className={`planner__lotus ${isEmpty ? 'planner__lotus--bud' : ''}`}
            frame={Math.max(1, blooms) * FRAMES_PER_BLOOM}
          />
          <div aria-live="polite">
            <p className="planner__total-label">Starting total</p>
            <p className="planner__total">{totalLabel}</p>
            {needsQuote && total > 0 && (
              <p className="planner__extra">plus a custom quote for your team</p>
            )}
          </div>
          <div className="planner__actions">
            <button
              type="button"
              className="btn btn--gold"
              disabled={isEmpty}
              onClick={() => openPlan('details')}
            >
              Check my date
            </button>
            {!isEmpty && (
              <a
                className="btn btn--ghost-light"
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>Send this plan</span>
              </a>
            )}
          </div>
          <p className="planner__note">
            Your final quote depends on the date, venue and number of people. Ask us about pricing
            for several functions together.
          </p>
        </div>
      </div>
    </section>
  );
}
