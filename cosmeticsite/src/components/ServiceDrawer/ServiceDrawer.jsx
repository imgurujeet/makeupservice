import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { SERVICES_LIST, WHATSAPP_CONFIG } from '../../data/makeupData';
import './ServiceDrawer.css';

const QUICK_LINKS = [
  { label: 'How We Work', href: '#process' },
  { label: 'Our Promise', href: '#promise' },
  { label: 'Packages', href: '#services' },
  { label: 'Common Questions', href: '#faq' },
];

export default function ServiceDrawer({ open, onClose, onSelectService }) {
  const handleServiceClick = (id) => {
    onClose();
    if (onSelectService) onSelectService(id);
  };
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const waHref = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(
    WHATSAPP_CONFIG.message
  )}`;

  return (
    <div
      className={`drawer-root ${open ? 'drawer-root--open' : ''}`}
      aria-hidden={!open}
    >
      <div className="drawer-backdrop" onClick={onClose} />

      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label="The Bridal Diva Services & Navigation"
      >
        <div className="drawer-header">
          <div className="drawer-brand">
            <span className="drawer-brand-dot" aria-hidden="true" />
            <span className="drawer-brand-text">The Bridal Diva</span>
          </div>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close services panel"
          >
            <X size={18} strokeWidth={1.6} />
          </button>
        </div>

        <div className="drawer-scroll">
          <div className="drawer-section">
            <p className="drawer-label">Signature Services</p>
            <div className="drawer-services">
              {SERVICES_LIST.map((service, idx) => (
                <a
                  key={service.id}
                  href="#book"
                  className="drawer-service-card"
                  onClick={(e) => {
                    e.preventDefault();
                    handleServiceClick(service.id);
                  }}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="drawer-service-img"
                    loading="lazy"
                  />
                  <div className="drawer-service-info">
                    <span className="drawer-service-num">0{idx + 1}</span>
                    <h3 className="drawer-service-title">{service.title}</h3>
                    <p className="drawer-service-tag">{service.tag}</p>
                  </div>
                  <ArrowUpRight size={15} strokeWidth={1.6} className="drawer-service-arrow" />
                </a>
              ))}
            </div>
          </div>

          <nav className="drawer-section" aria-label="Quick Section Links">
            <p className="drawer-label">Explore</p>
            <ul className="drawer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="drawer-link" onClick={onClose}>
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="drawer-footer">
          <button
            type="button"
            className="drawer-cta-primary"
            onClick={() => handleServiceClick('bridal')}
          >
            <span>Book Your Date</span>
            <ArrowUpRight size={16} strokeWidth={1.75} />
          </button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-cta-wa"
          >
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.83-.12-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.39-.14-.19-1.19-1.58-1.19-3.02 0-1.44.75-2.15 1.02-2.44.27-.29.59-.36.79-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.14.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.08.12.08.7-.16 1.38z" />
            </svg>
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </aside>
    </div>
  );
}
