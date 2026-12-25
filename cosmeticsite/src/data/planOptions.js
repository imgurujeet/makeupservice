import { SERVICES_LIST } from './makeupData';
import { EVENT_GROUPS, EVENT_SERVICES } from './eventsData';

/** Everything a visitor can add to their plan, in one list. */
export const PLAN_SERVICES = [
  ...SERVICES_LIST.map((service) => ({ ...service, group: 'makeup', startQty: 1 })),
  ...EVENT_SERVICES,
];

export const PLAN_GROUPS = [{ id: 'makeup', title: 'Makeup' }, ...EVENT_GROUPS];

export const findService = (id) => PLAN_SERVICES.find((service) => service.id === id);

export const EVENT_TYPES = ['Wedding', 'Reception', 'Haldi / Sangeet', 'Birthday', 'Corporate', 'Other'];

/** Optional questions, asked only when that makeup service is in the plan. */
export const MAKEUP_QUESTIONS = {
  bridal: [
    { name: 'finishPreference', label: 'Bridal finish', options: ['HD', 'Airbrush', 'Suggest for my skin'] },
    { name: 'trialNeeded', label: 'Trial before the wedding?', options: ['Yes, schedule a trial', 'No trial'] },
  ],
  haldi: [
    { name: 'floralStyling', label: 'Haldi floral hair & jewellery?', options: ['Yes', 'Makeup & hair only'] },
  ],
  'haldi-sangeet': [
    { name: 'functionScope', label: 'Which function?', options: ['Mehendi', 'Sangeet', 'Both'] },
  ],
  'party-family': [
    { name: 'guestCount', label: 'How many people for party makeup?', options: ['1', '2–3', '4–6', '7+'] },
  ],
};
