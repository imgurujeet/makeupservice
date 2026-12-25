import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import LottieArt from '../LottieArt/LottieArt';
import PlanControl from '../PlanControl/PlanControl';
import RequestSent from '../RequestSent/RequestSent';
import WhatsAppIcon from '../WhatsAppIcon/WhatsAppIcon';
import { PAGES } from '../../data/pages';
import { EVENT_TYPES, MAKEUP_QUESTIONS, PLAN_GROUPS, PLAN_SERVICES } from '../../data/planOptions';
import { usePlan } from '../../plan/planContext';
import { submitBookingRequest } from '../../services/bookingService';
import { formatPrice } from '../../utils/price';
import { whatsappLink } from '../../utils/whatsapp';
import './PlanDrawer.css';

const EMPTY_FORM = { fullName: '', phoneOrEmail: '', eventDate: '', area: '', notes: '' };

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
const todayIso = () => new Date().toLocaleDateString('en-CA');

function Chips({ label, options, value, onChange }) {
  return (
    <div className="pdrawer__question" role="group" aria-label={label}>
      <span className="pdrawer__question-label">{label}</span>
      <div className="pdrawer__chips">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={`pdrawer__chip ${value === option ? 'pdrawer__chip--on' : ''}`}
            aria-pressed={value === option}
            onClick={() => onChange(value === option ? '' : option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function PickStep({ onNavigate }) {
  const { quantities } = usePlan();
  const onEventsPage = useLocation().pathname.startsWith('/events');
  const [group, setGroup] = useState(onEventsPage ? 'crew' : 'makeup');

  return (
    <>
      <nav className="pdrawer__pages" aria-label="Pages">
        {PAGES.map((page) => (
          <NavLink key={page.path} to={page.path} end className="pdrawer__page" onClick={onNavigate}>
            {page.label}
          </NavLink>
        ))}
      </nav>

      <div className="pdrawer__groups" role="group" aria-label="Service type">
        {PLAN_GROUPS.map((item) => {
          const picked = PLAN_SERVICES.filter((s) => s.group === item.id && quantities[s.id]).length;
          return (
            <button
              key={item.id}
              type="button"
              className={`pdrawer__group ${group === item.id ? 'pdrawer__group--on' : ''}`}
              aria-pressed={group === item.id}
              onClick={() => setGroup(item.id)}
            >
              {item.title}
              {picked > 0 && <span className="pdrawer__group-count">{picked}</span>}
            </button>
          );
        })}
      </div>

      <ul key={group} className="pdrawer__list">
        {PLAN_SERVICES.filter((s) => s.group === group).map((service, idx) => (
          <li key={service.id} className="pdrawer__row" style={{ '--i': idx }}>
            {service.art ? (
              <LottieArt name={service.art} loop className="pdrawer__thumb" />
            ) : (
              <img src={service.image} alt="" className="pdrawer__thumb" />
            )}
            <div className="pdrawer__row-text">
              <h3>{service.title}</h3>
              <p>{service.startingPrice ? `from ${formatPrice(service.startingPrice)}` : 'Price on request'}</p>
            </div>
            <PlanControl service={service} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default function PlanDrawer() {
  const plan = usePlan();
  const { isOpen, step, setStep, closePlan, clearPlan, items, count, total, needsQuote } = plan;
  const [form, setForm] = useState(EMPTY_FORM);
  const [eventType, setEventType] = useState('');
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const panelRef = useRef(null);
  const scrollRef = useRef(null);

  // Reset only after a request went out; a half-filled form is kept.
  const close = () => {
    if (result) {
      setResult(null);
      setForm(EMPTY_FORM);
      setEventType('');
      setAnswers({});
      clearPlan();
    }
    setError('');
    closePlan();
  };
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  });

  useEffect(() => {
    if (!isOpen) return undefined;
    const site = document.getElementById('site');
    const opener = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') closeRef.current();
    };
    document.body.style.overflow = 'hidden';
    site.inert = true;
    panelRef.current.focus();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      site.inert = false;
      window.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current.scrollTop = 0;
  }, [step, result]);

  const showDetails = step === 'details' && count > 0;
  const questions = items.flatMap((item) => MAKEUP_QUESTIONS[item.id] || []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const values = Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()]));
    if (!values.fullName || !values.phoneOrEmail || !values.eventDate || !values.area) {
      setError('Please add your name, phone or email, event date and area.');
      return;
    }

    setSubmitting(true);
    try {
      const asked = Object.fromEntries(
        questions.filter((q) => answers[q.name]).map((q) => [q.name, answers[q.name]])
      );
      setResult(
        await submitBookingRequest({
          enquiryType: 'Event plan',
          fullName: values.fullName,
          phoneOrEmail: values.phoneOrEmail,
          eventDateCity: `${formatDate(values.eventDate)}, ${values.area}`,
          eventType,
          eventPlan: plan.summary,
          startingTotal: total ? formatPrice(total) : '',
          ...asked,
          notes: values.notes,
        })
      );
    } catch (err) {
      setError(err.message || 'Could not send your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  let title = 'Plan your event';
  if (result) title = 'Your plan';
  else if (showDetails) title = 'When and where?';

  let totalLabel = 'Nothing added yet';
  if (total > 0) totalLabel = `from ${formatPrice(total)}`;
  else if (count > 0) totalLabel = 'Price on request';

  return (
    <div className={`pdrawer ${isOpen ? 'pdrawer--open' : ''}`} inert={!isOpen}>
      <div className="pdrawer__backdrop" onClick={close} />

      <aside
        ref={panelRef}
        className="pdrawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pdrawer-title"
        tabIndex={-1}
      >
        <header className="pdrawer__header">
          {showDetails && !result && (
            <button
              type="button"
              className="pdrawer__icon-btn"
              aria-label="Back to services"
              onClick={() => setStep('pick')}
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h2 id="pdrawer-title" className="display-title pdrawer__title">
            {title}
          </h2>
          <button type="button" className="pdrawer__icon-btn" aria-label="Close" onClick={close}>
            <X size={20} />
          </button>
        </header>

        <div ref={scrollRef} className="pdrawer__scroll">
          {result && (
            <RequestSent result={result} subject="your event" closeLabel="Done" onClose={close} />
          )}

          {!result && !showDetails && isOpen && <PickStep onNavigate={close} />}

          {!result && showDetails && (
            <form id="plan-form" className="pdrawer__form" onSubmit={handleSubmit} noValidate>
              <ul className="pdrawer__picked">
                {items.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.group !== 'makeup' && <strong>{item.qty} × </strong>}
                      {item.title}
                    </span>
                    <button
                      type="button"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => plan.setQty(item.id, 0)}
                    >
                      <X size={16} />
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className="pdrawer__add-more" onClick={() => setStep('pick')}>
                Add makeup, staff or entertainers
              </button>

              <div className="pdrawer__pair">
                <label className="pdrawer__field">
                  <span>Event date</span>
                  <input
                    type="date"
                    name="eventDate"
                    min={todayIso()}
                    value={form.eventDate}
                    onChange={handleChange}
                    required
                  />
                </label>
                <label className="pdrawer__field">
                  <span>Area in Patna</span>
                  <input
                    type="text"
                    name="area"
                    placeholder="Boring Road"
                    value={form.area}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>
              <label className="pdrawer__field">
                <span>Your name</span>
                <input
                  type="text"
                  name="fullName"
                  autoComplete="name"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />
              </label>
              <label className="pdrawer__field">
                <span>Phone / WhatsApp or email</span>
                <input
                  type="text"
                  name="phoneOrEmail"
                  autoComplete="tel"
                  value={form.phoneOrEmail}
                  onChange={handleChange}
                  required
                />
              </label>

              <Chips
                label="What are you celebrating? (optional)"
                options={EVENT_TYPES}
                value={eventType}
                onChange={setEventType}
              />
              {questions.map((q) => (
                <Chips
                  key={q.name}
                  label={`${q.label} (optional)`}
                  options={q.options}
                  value={answers[q.name] || ''}
                  onChange={(value) => setAnswers((prev) => ({ ...prev, [q.name]: value }))}
                />
              ))}

              <label className="pdrawer__field">
                <span>Anything else? (optional)</span>
                <textarea
                  name="notes"
                  rows={2}
                  placeholder="Timing, theme or special requests"
                  value={form.notes}
                  onChange={handleChange}
                />
              </label>
            </form>
          )}
        </div>

        {!result && (
          <footer className="pdrawer__footer">
            {error && (
              <p className="pdrawer__error" role="alert">
                {error}
              </p>
            )}
            <div className="pdrawer__total" aria-live="polite">
              <strong>{totalLabel}</strong>
              {total > 0 && needsQuote && <span>+ quote for your team</span>}
            </div>
            {showDetails ? (
              <button type="submit" form="plan-form" className="btn btn--gold" disabled={submitting}>
                {submitting ? 'Sending…' : 'Check my date'}
              </button>
            ) : (
              <button
                type="button"
                className="btn btn--gold"
                disabled={count === 0}
                onClick={() => setStep('details')}
              >
                <span>Continue</span>
                <ArrowRight size={17} />
              </button>
            )}
            <p className="pdrawer__note">
              {showDetails ? (
                'Checking is free. No advance needed.'
              ) : (
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={16} /> Not sure? Ask on WhatsApp
                </a>
              )}
            </p>
          </footer>
        )}
      </aside>
    </div>
  );
}
