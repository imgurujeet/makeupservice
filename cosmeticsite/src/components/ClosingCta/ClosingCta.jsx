import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import { usePlan } from '../../plan/planContext';
import { whatsappLink } from '../../utils/whatsapp';
import './ClosingCta.css';

export default function ClosingCta({ title, text }) {
  const { openPlan, count } = usePlan();

  return (
    <section className="closing" aria-label="Book now">
      <div className="container closing__inner">
        <div>
          <h2 className="display-title closing__title">{title}</h2>
          <p className="closing__text">{text}</p>
        </div>
        <div className="closing__actions">
          <button
            type="button"
            className="btn btn--dark"
            onClick={() => openPlan(count ? 'details' : 'pick')}
          >
            Check my date
          </button>
          <a className="btn btn--whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
