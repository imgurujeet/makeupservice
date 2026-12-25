import { useEffect, useState } from 'react';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import { usePlan } from '../../plan/planContext';
import { whatsappLink } from '../../utils/whatsapp';
import './MobileActionBar.css';

/** Phone-only bar. Steps aside for the hero buttons and the enquiry form. */
export default function MobileActionBar() {
  const { openPlan, count } = usePlan();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const inView = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) inView.add(target);
        else inView.delete(target);
      });
      setShown(inView.size === 0);
    });
    document.querySelectorAll('[data-hides-bar]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`action-bar ${shown ? 'action-bar--shown' : ''}`} inert={!shown}>
      <a
        className="btn btn--whatsapp"
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
        <span>WhatsApp</span>
      </a>
      <button type="button" className="btn btn--gold" onClick={() => openPlan()}>
        {count > 0 ? `My plan (${count})` : 'Plan my event'}
      </button>
    </div>
  );
}
