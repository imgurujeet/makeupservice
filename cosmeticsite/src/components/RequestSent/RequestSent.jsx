import LottieArt from '../LottieArt/LottieArt';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import './RequestSent.css';

/** Shown after either form. `result` comes from submitBookingRequest. */
export default function RequestSent({ result, subject, closeLabel, onClose }) {
  const needsWhatsApp = result.mode === 'whatsapp';

  return (
    <div className="request-sent" role="status">
      <LottieArt
        name={needsWhatsApp ? 'chat' : 'success'}
        className={`request-sent__art ${needsWhatsApp ? 'request-sent__art--chat' : ''}`}
      />
      <h3 className="display-title request-sent__title">
        {needsWhatsApp ? 'One tap left' : 'Request sent'}
      </h3>
      <p className="request-sent__text">
        {needsWhatsApp
          ? 'Your details are filled in. Send them to us on WhatsApp and we will check your date.'
          : `Thank you. Our Patna team will contact you within 24 hours about ${subject}.`}
      </p>
      <a
        className="btn btn--whatsapp request-sent__primary"
        href={result.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
        <span>{needsWhatsApp ? 'Send on WhatsApp' : 'Message us on WhatsApp too'}</span>
      </a>
      <button type="button" className="request-sent__close" onClick={onClose}>
        {closeLabel}
      </button>
    </div>
  );
}
