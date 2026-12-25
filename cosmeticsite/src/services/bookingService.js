import { whatsappLink } from '../utils/whatsapp';

const LABELS = {
  fullName: 'Name',
  phoneOrEmail: 'Contact',
  eventDateCity: 'Date & area',
  eventType: 'Occasion',
  eventPlan: 'Plan',
  startingTotal: 'Starting total on site',
  finishPreference: 'Finish',
  trialNeeded: 'Trial',
  floralStyling: 'Floral styling',
  functionScope: 'Function',
  guestCount: 'People',
  notes: 'Notes',
};

function toWhatsAppMessage(payload) {
  const lines = Object.entries(LABELS)
    .filter(([key]) => payload[key])
    .map(([key, label]) => `${label}: ${payload[key]}`);
  return ['Hi The Bridal Diva, please check my date.', '', ...lines].join('\n');
}

/**
 * Sends an enquiry to VITE_SENDMYFORM_ENDPOINT.
 *
 * Without an endpoint nothing can be delivered from here, so the result is
 * `mode: 'whatsapp'` and the caller must ask the visitor to send `whatsappUrl`.
 */
export async function submitBookingRequest(payload) {
  const endpoint = import.meta.env.VITE_SENDMYFORM_ENDPOINT;
  const isConfigured =
    endpoint && !endpoint.includes('YOUR_FORM_ID') && endpoint.startsWith('http');
  const whatsappUrl = whatsappLink(toWhatsAppMessage(payload));

  if (!isConfigured) return { mode: 'whatsapp', whatsappUrl };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Could not send your request. Please try again, or message us on WhatsApp.');
  }

  return { mode: 'live', whatsappUrl };
}
