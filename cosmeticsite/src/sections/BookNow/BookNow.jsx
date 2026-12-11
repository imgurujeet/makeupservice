import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { submitBookingRequest } from '../../services/bookingService';
import './BookNow.css';

const INITIAL_FORM = {
  fullName: '',
  phoneOrEmail: '',
  eventDateCity: '',
  notes: '',
};

export default function BookNow() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.fullName.trim() || !form.phoneOrEmail.trim() || !form.notes.trim()) {
      setError('Please enter your name, phone or email, and your enquiry message.');
      return;
    }

    setSubmitting(true);
    try {
      await submitBookingRequest({
        enquiryType: 'General Enquiry',
        fullName: form.fullName.trim(),
        phoneOrEmail: form.phoneOrEmail.trim(),
        eventDateCity: form.eventDateCity.trim() || 'Patna',
        notes: form.notes.trim(),
      });
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message || 'Could not send your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="book" className="section book-now" aria-labelledby="book-heading">
      <div className="container book-now__grid">
        <div className="book-now__info">
          <span className="eyebrow">General Enquiry</span>
          <h2 id="book-heading" className="display-title book-now__title">
            Planning a wedding or{' '}
            <span className="book-now__title-accent">custom celebration?</span>
          </h2>
          <p className="book-now__desc">
            Share your dates or questions for multi-day bridal combos, trial sessions,
            family makeup, or wedding reception &amp; hospitality crew across Patna.
          </p>

          <ul className="book-now__highlights">
            <li>
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>On-location visits across all homes, hotels &amp; halls in Patna</span>
            </li>
            <li>
              <Clock size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Personal callback &amp; availability check within 24 hours</span>
            </li>
            <li>
              <Phone size={16} strokeWidth={1.6} aria-hidden="true" />
              <a href="https://wa.me/918228946317" target="_blank" rel="noreferrer">
                Direct WhatsApp: +91 82289 46317
              </a>
            </li>
            <li>
              <Mail size={16} strokeWidth={1.6} aria-hidden="true" />
              <a href="mailto:hello@thebridaldiva.com">hello@thebridaldiva.com</a>
            </li>
          </ul>
        </div>

        <div className="book-now__card">
          {submitted ? (
            <div className="book-now__success" role="status">
              <CheckCircle2 size={32} strokeWidth={1.5} className="book-now__success-icon" />
              <h3 className="display-title book-now__success-title">
                Enquiry received!
              </h3>
              <p className="book-now__success-text">
                Thank you for writing to us. Our Patna team will get back to you within 24
                hours.
              </p>
              <button
                type="button"
                className="book-now__reset"
                onClick={() => setSubmitted(false)}
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form className="book-now__form" onSubmit={handleSubmit} noValidate>
              <div className="book-now__row">
                <label className="book-now__field">
                  <span>Your Name</span>
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Ananya Sharma"
                    required
                  />
                </label>

                <label className="book-now__field">
                  <span>Phone / WhatsApp or Email</span>
                  <input
                    type="text"
                    name="phoneOrEmail"
                    value={form.phoneOrEmail}
                    onChange={handleChange}
                    placeholder="+91 82289 46317"
                    required
                  />
                </label>
              </div>

              <label className="book-now__field">
                <span>Event Date &amp; Venue Area (Optional)</span>
                <input
                  type="text"
                  name="eventDateCity"
                  value={form.eventDateCity}
                  onChange={handleChange}
                  placeholder="24 Nov 2026 · Boring Road, Patna"
                />
              </label>

              <label className="book-now__field">
                <span>Your Message / Enquiry</span>
                <textarea
                  name="notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Tell us about your bridal look, number of family members, or wedding crew..."
                  required
                />
              </label>

              {error && (
                <p className="book-now__error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="book-now__submit" disabled={submitting}>
                <span>{submitting ? 'Sending...' : 'Send General Enquiry'}</span>
                <ArrowUpRight size={16} strokeWidth={1.85} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
