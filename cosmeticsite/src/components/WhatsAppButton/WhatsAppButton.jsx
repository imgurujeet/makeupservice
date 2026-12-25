import { WHATSAPP_CONFIG } from '../../data/makeupData';
import { whatsappLink } from '../../utils/whatsapp';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat on WhatsApp with The Bridal Diva"
    >
      <span className="wa-float__icon" aria-hidden="true">
        <WhatsAppIcon size={19} />
      </span>
      <span className="wa-float__label">{WHATSAPP_CONFIG.label}</span>
    </a>
  );
}
