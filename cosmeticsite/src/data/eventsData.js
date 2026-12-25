/**
 * Event crew and entertainers. Prices depend on date, hours and team size,
 * so these are quoted. `art` is a file in src/assets/lottie.
 */
export const EVENT_GROUPS = [
  { id: 'crew', title: 'Welcome & staff' },
  { id: 'entertainers', title: 'Entertainers' },
  { id: 'music', title: 'Music, host & photos' },
];

export const EVENT_SERVICES = [
  {
    id: 'welcome-girls',
    group: 'crew',
    art: 'diya',
    title: 'Welcome Girls',
    description: 'Greet your guests at the gate with flowers, tilak and a smile.',
    startQty: 2,
  },
  {
    id: 'receptionist',
    group: 'crew',
    art: 'bell',
    title: 'Receptionist',
    description: 'Runs the guest desk, answers questions and guides people in.',
    startQty: 1,
  },
  {
    id: 'waiters',
    group: 'crew',
    art: 'tray',
    title: 'Waiters & Service Staff',
    description: 'Uniformed men and women for drinks, starters and dining.',
    startQty: 4,
  },
  {
    id: 'monkey-man',
    group: 'entertainers',
    art: 'monkey',
    title: 'Monkey Man',
    description: 'A performer in full costume who jokes, dances and poses for photos.',
    startQty: 1,
  },
  {
    id: 'joker',
    group: 'entertainers',
    art: 'joker',
    title: 'Joker',
    description: 'Tricks, games and silly fun that keeps children busy.',
    startQty: 1,
  },
  {
    id: 'magician',
    group: 'entertainers',
    art: 'magician',
    title: 'Magician',
    description: 'A stage show, or close-up magic from table to table.',
    startQty: 1,
  },
  {
    id: 'mascot',
    group: 'entertainers',
    art: 'mascot',
    title: 'Cartoon & Teddy Mascots',
    description: 'Big, huggable characters for entries, dancing and photos.',
    startQty: 1,
  },
  {
    id: 'balloon-artist',
    group: 'entertainers',
    art: 'balloons',
    title: 'Balloon Artist',
    description: 'Twists swords, flowers and animals for every child.',
    startQty: 1,
  },
  {
    id: 'dhol',
    group: 'music',
    art: 'dhol',
    title: 'Dhol Players',
    description: 'For the baraat, the couple’s entry and the dance floor.',
    startQty: 2,
  },
  {
    id: 'dj',
    group: 'music',
    art: 'dj',
    title: 'DJ',
    description: 'Bollywood, Bhojpuri and Punjabi sets that keep people dancing.',
    startQty: 1,
  },
  {
    id: 'anchor',
    group: 'music',
    art: 'mic',
    title: 'Anchor / Host',
    description: 'Keeps the evening moving, with games and announcements.',
    startQty: 1,
  },
  {
    id: 'photo-booth',
    group: 'music',
    art: 'camera',
    title: 'Photo Booth',
    description: 'A props corner where guests take home a memory.',
    startQty: 1,
  },
];

/** Ready-made teams. `items` is { serviceId: quantity }. */
export const LINEUPS = [
  {
    id: 'baraat',
    title: 'Baraat',
    description: 'Make the whole street look up.',
    items: { dhol: 4, 'monkey-man': 1, joker: 1 },
  },
  {
    id: 'reception',
    title: 'Wedding reception',
    description: 'Every guest greeted, served and looked after.',
    items: { 'welcome-girls': 4, receptionist: 1, waiters: 6, anchor: 1 },
  },
  {
    id: 'birthday',
    title: 'Birthday party',
    description: 'Children busy. Parents finally sitting down.',
    items: { joker: 1, magician: 1, mascot: 1, 'balloon-artist': 1 },
  },
];

export const EVENT_FAQ = [
  {
    question: 'How much do entertainers and staff cost?',
    answer:
      'It depends on your date, the number of hours and the size of the team. Add who you need to your plan and send it. We reply with one quote for everything.',
  },
  {
    question: 'Is the monkey man a real monkey?',
    answer:
      'No. It is a trained performer in a costume. We do not use live animals at any event.',
  },
  {
    question: 'Can I book just one person?',
    answer: 'Yes. Add a single performer or a full team. You can change the numbers any time in your plan.',
  },
  {
    question: 'Can I book makeup and event staff together?',
    answer:
      'Yes. Everything you add goes into the same plan, so one message covers your makeup, staff and entertainers.',
  },
];
