/**
 * Submits booking inquiries to VITE_SENDMYFORM_ENDPOINT if configured,
 * or resolves cleanly in local preview mode.
 */
export async function submitBookingRequest(payload) {
  const endpoint = import.meta.env.VITE_SENDMYFORM_ENDPOINT;
  const isConfigured =
    endpoint && !endpoint.includes('YOUR_FORM_ID') && endpoint.startsWith('http');

  if (!isConfigured) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, mode: 'preview' };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Could not send your request. Please try again.');
  }

  return { ok: true, mode: 'live' };
}
