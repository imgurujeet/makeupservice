import { WHATSAPP_CONFIG } from '../data/makeupData';

export function whatsappLink(message = WHATSAPP_CONFIG.message) {
  return `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(message)}`;
}
