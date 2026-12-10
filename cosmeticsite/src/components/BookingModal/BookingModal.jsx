import { useState, useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { SERVICES_LIST } from '../../data/makeupData';
import { submitBookingRequest } from '../../services/bookingService';
import './BookingModal.css';

const SERVICE_QUESTIONS = {
  bridal: [
    {
      name: 'finishPreference',
      label: 'Makeup Finish',
      options: ['HD Bridal Makeup', 'Airbrush Bridal Makeup', 'Suggest Best for My Skin'],
    },
    {
      name: 'trialNeeded',
      label: 'Pre-Wedding Trial?',
      options: ['Yes, schedule a trial', 'No, direct booking'],
    },
  ],
  haldi: [
    {
      name: 'floralStyling',
      label: 'Floral Hair & Jewellery Setting?',
      options: ['Yes, include floral styling', 'Makeup & hair only'],
    },
    {
      name: 'ceremonyTiming',
      label: 'Haldi Timing',
      options: ['Morning', 'Afternoon'],
    },
  ],
  'haldi-sangeet': [
    {
      name: 'functionScope',
      label: 'Which Function?',
      options: ['Mehendi Only', 'Sangeet / Cocktail Only', 'Both Mehendi & Sangeet'],
    },
    {
      name: 'lookStyle',
      label: 'Preferred Vibe',
      options: ['Soft Dewy & Floral', 'Bold Smokey & Glam'],
    },
  ],
  'party-family': [
    {
      name: 'guestCount',
      label: 'Number of People',
      options: ['1 Person', '2–3 People', '4–6 People', '7+ People (Group)'],
    },
    {
      name: 'drapingIncluded',
      label: 'Hair & Saree / Lehenga Draping?',
      options: ['Yes, include hair & draping', 'Makeup only'],
    },
  ],
  'wedding-crew': [
    {
      name: 'receptionGirlsCount',
      label: 'Number of Reception Welcome Girls',
      options: ['None', '2 Reception Girls', '4 Reception Girls', '6+ Reception Girls'],
    },
    {
      name: 'waitersCount',
      label: 'Service Waiters (Male / Female)',
      options: [
        '4 Male Waiters',
        '4 Female Waiters',
        '6 Mixed (Male & Female)',
        '10+ Full Banquet Crew',
      ],
    },
    {
      name: 'crewShift',
      label: 'Event Shift',
      options: ['Evening Reception (6–11 PM)', 'Day Ceremony', 'Full Day Wedding'],
    },
  ],
};

function getInitialExtras(serviceId) {
  const fields = SERVICE_QUESTIONS[serviceId] || [];
  return fields.reduce((acc, field) => {
    acc[field.name] = field.options[0];
    return acc;
  }, {});
}

export default function BookingModal({ serviceId, onChangeService, onClose }) {
  const isOpen = Boolean(serviceId);
  const activeService =
    SERVICES_LIST.find((s) => s.id === serviceId) || SERVICES_LIST[0];
  const dynamicFields = SERVICE_QUESTIONS[activeService.id] || [];

  const [fullName, setFullName] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [eventDateCity, setEventDateCity] = useState('');
  const [notes, setNotes] = useState('');
  const [extrasByService, setExtrasByService] = useState(() => ({
    bridal: getInitialExtras('bridal'),
    haldi: getInitialExtras('haldi'),
    'haldi-sangeet': getInitialExtras('haldi-sangeet'),
    'party-family': getInitialExtras('party-family'),
    'wedding-crew': getInitialExtras('wedding-crew'),
  }));
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentExtras = extrasByService[activeService.id] || {};

  const handleExtraChange = (name, value) => {
    setExtrasByService((prev) => ({
      ...prev,
      [activeService.id]: {
        ...(prev[activeService.id] || {}),
        [name]: value,
      },
    }));
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !phoneOrEmail.trim() || !eventDateCity.trim()) {
      setError('Please enter your name, phone or email, and event date & Patna area.');
      return;
    }

    setSubmitting(true);
    try {
      await submitBookingRequest({
        enquiryType: 'Package Booking',
        fullName: fullName.trim(),
        phoneOrEmail: phoneOrEmail.trim(),
        eventDateCity: eventDateCity.trim(),
        packageChoice: activeService.title,
        ...currentExtras,
        notes: notes.trim(),
      });
      setSubmitted(true);
      setFullName('');
      setPhoneOrEmail('');
      setEventDateCity('');
      setNotes('');
    } catch (err) {
      setError(err.message || 'Could not send your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bmodal-root" role="dialog" aria-modal="true" aria-labelledby="bmodal-title">
      <div className="bmodal-backdrop" onClick={handleClose} />

      <div className="bmodal-card">
        <div className="bmodal-header">
          <div>
            <span className="bmodal-eyebrow">Package Inquiry · Patna</span>
            <h2 id="bmodal-title" className="display-title bmodal-title">
              {activeService.title}
            </h2>
          </div>
          <button
            type="button"
            className="bmodal-close"
            onClick={handleClose}
            aria-label="Close booking form"
          >
            <X size={18} strokeWidth={1.7} />
          </button>
        </div>

        <div className="bmodal-body">
          {submitted ? (
            <div className="bmodal-success" role="status">
              <CheckCircle2 size={34} strokeWidth={1.5} className="bmodal-success-icon" />
              <h3 className="display-title bmodal-success-title">
                Request received!
              </h3>
              <p className="bmodal-success-text">
                Thank you. Our Patna team will reach out shortly with availability and
                pricing for <strong>{activeService.title}</strong>.
              </p>
              <button type="button" className="bmodal-done" onClick={handleClose}>
                Done
              </button>
            </div>
          ) : (
            <form className="bmodal-form" onSubmit={handleSubmit} noValidate>
              <label className="bmodal-field">
                <span>Selected Package</span>
                <select
                  name="packageChoice"
                  value={activeService.id}
                  onChange={(e) => onChangeService(e.target.value)}
                >
                  {SERVICES_LIST.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>

              <div className="bmodal-row">
                <label className="bmodal-field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Sharma"
                    required
                  />
                </label>

                <label className="bmodal-field">
                  <span>Phone / WhatsApp or Email</span>
                  <input
                    type="text"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="+91 82289 46317"
                    required
                  />
                </label>
              </div>

              <label className="bmodal-field">
                <span>Event Date &amp; Venue / Area in Patna</span>
                <input
                  type="text"
                  value={eventDateCity}
                  onChange={(e) => setEventDateCity(e.target.value)}
                  placeholder="24 Nov 2026 · Patna"
                  required
                />
              </label>

              {dynamicFields.length > 0 && (
                <div className="bmodal-dynamic">
                  <p className="bmodal-dynamic-label">{activeService.title} Details</p>
                  <div className="bmodal-row">
                    {dynamicFields.map((field) => (
                      <label key={field.name} className="bmodal-field">
                        <span>{field.label}</span>
                        <select
                          name={field.name}
                          value={currentExtras[field.name] || field.options[0]}
                          onChange={(e) => handleExtraChange(field.name, e.target.value)}
                        >
                          {field.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <label className="bmodal-field">
                <span>Extra Notes (Optional)</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share timing, outfit palette, or special requests..."
                />
              </label>

              {error && (
                <p className="bmodal-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="bmodal-submit" disabled={submitting}>
                <span>{submitting ? 'Sending...' : 'Check Date Availability'}</span>
                <ArrowUpRight size={16} strokeWidth={1.75} />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
