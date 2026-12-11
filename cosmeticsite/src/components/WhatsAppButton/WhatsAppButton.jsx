import { WHATSAPP_CONFIG } from '../../data/makeupData';
import './WhatsAppButton.css';

export default function WhatsAppButton() {
  const href = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(
    WHATSAPP_CONFIG.message
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat on WhatsApp with The Bridal Diva"
    >
      <span className="wa-float__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.39-.14-.19-1.19-1.58-1.19-3.02 0-1.44.75-2.15 1.02-2.44.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.08.12.08.7-.16 1.38z" />
        </svg>
      </span>
      <span className="wa-float__label">{WHATSAPP_CONFIG.label}</span>
    </a>
  );
}
