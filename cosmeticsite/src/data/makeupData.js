/**
 * Centralized content & photography for The Bridal Diva.
 * Swap any `image` URL here to use your own studio photography globally.
 */

export const HERO_DATA = {
  eyebrow: 'Patna · Bridal Beauty & Hospitality',
  headline: 'Timeless Bridal Glow.',
  headlineAccent: 'Crafted for Your Big Day.',
  subheadline:
    'Bespoke bridal makeup, soft party glam, and poised wedding hospitality—delivered to your home or venue anywhere in Patna.',
  primaryCta: 'Book Your Date',
  secondaryCta: 'View Packages',
  videoUrl: '/videos/hero-bridal.mp4',
  posterImage: '/images/hero-bridal.jpg',
  imageAlt: 'Indian bride in gold saree with timeless bridal makeup',
  highlights: [
    { label: 'Service Area', value: 'All Patna' },
    { label: 'Finish', value: 'Skin-First' },
    { label: 'Occasions', value: 'Bridal & Crew' },
  ],
};

export const BRIDAL_SHOWCASE = {
  eyebrow: 'Signature Bridal Craft',
  title: 'Gold-Lit Skin. Weightless Comfort.',
  description:
    'Designed for Indian wedding lighting—from bright morning Haldi courtyards to warm mandap flames. Every layer breathes with your skin while holding its glow all night.',
  cta: 'Reserve Bridal Trial',
  bgImage: '/images/hero-bg.png',
  modelImage: '/images/hero-model.png',
  imageAlt: 'Indian bride in gold saree with couture bridal makeup',
};

export const WHATSAPP_CONFIG = {
  phone: '918228946317',
  message:
    'Hi The Bridal Diva, I would like to check availability for bridal makeup / wedding crew in Patna.',
  label: 'WhatsApp',
};

export const WEDDING_OCCASIONS = [
  { id: 'bridal', title: 'Bridal Pheras', note: 'HD & Airbrush', href: '#services' },
  { id: 'haldi', title: 'Haldi & Mehendi', note: 'Dewy Floral Glow', href: '#services' },
  { id: 'sangeet', title: 'Sangeet Night', note: 'Evening Glam', href: '#services' },
  { id: 'crew', title: 'Reception Crew', note: 'Welcome Girls & Staff', href: '#services' },
  { id: 'family', title: 'Family & Guests', note: 'Home & Hotel Visits', href: '#services' },
];

export const PROCESS_STEPS = [
  {
    id: 'skin-prep',
    index: '01',
    title: 'Skin Prep First',
    subtitle: 'Hydration & Undertone Match',
    description:
      'Gentle barrier hydration and exact Indian undertone matching so your base stays natural and never grey or cakey.',
    metrics: [
      { label: 'Focus', value: 'Natural Skin' },
      { label: 'Feel', value: 'Weightless' },
    ],
    highlights: [
      'Cooling hydration & skin-safe luxury primers',
      'Custom shades blended for warm & golden tones',
    ],
    image: '/images/skin-prep.jpg',
    imagePosition: 'center 35%',
    imageAlt: 'Dewy hydrated glass skin close-up during skin prep',
  },
  {
    id: 'soft-glam',
    index: '02',
    title: 'Soft, Radiant Layering',
    subtitle: 'Daylight & Flash Ready',
    description:
      'Thin, breathable layers that enhance your real features—from soft dewy Haldi looks to classic bridal elegance.',
    metrics: [
      { label: 'Finish', value: 'Soft Matte' },
      { label: 'Camera', value: 'Day & Night' },
    ],
    highlights: [
      'Soft kohl eyes, fluttery lashes & warm gold glow',
      'Hairstyling & dupatta pinning done seamlessly',
    ],
    image: '/images/soft-layering.jpg',
    imagePosition: 'center 25%',
    imageAlt: 'Indian bride with soft luminous blush, shimmer eyes, and emerald-gold jewellery',
  },
  {
    id: 'long-wear',
    index: '03',
    title: 'Long-Wear Setting',
    subtitle: 'Comfortable All Night',
    description:
      'Built to stay fresh through pheras, tears, and Sangeet dancing without creasing or feeling heavy.',
    metrics: [
      { label: 'Comfort', value: 'Breathable' },
      { label: 'Touch-Up', value: 'Mini Kit' },
    ],
    highlights: [
      'Smudge-resistant eyes & transfer-proof lip colour',
      'Complimentary mini touch-up pouch included',
    ],
    image: '/images/long-wear.jpg',
    imagePosition: 'center 25%',
    imageAlt: 'Finished Indian bridal look with matte lip, temple jewellery, and flowers',
  },
];

export const PROMISE_ITEMS = [
  {
    id: 'hygiene',
    num: '01',
    title: 'Sanitized Brushes',
    description: 'Deep-cleaned tools and single-use applicators for every bride.',
  },
  {
    id: 'brands',
    num: '02',
    title: 'Original Luxury Kits',
    description: 'Genuine MAC, Dior, Charlotte Tilbury & NARS gentle on Indian skin.',
  },
  {
    id: 'lighting',
    num: '03',
    title: 'True-Tone Lighting',
    description: 'Portable studio lights for exact shade matching anywhere in Patna.',
  },
  {
    id: 'staff',
    num: '04',
    title: 'Poised Wedding Crew',
    description: 'Trained reception girls and uniformed male & female service staff.',
  },
];

export const SERVICES_LIST = [
  {
    id: 'bridal',
    tag: 'Signature Bridal · Starting ₹24,999',
    title: 'Bridal & Groom Makeup',
    description:
      'A calm, personalized wedding-day look with skin prep, HD or Airbrush finish, hairstyling, lashes, and dupatta setting at your home or venue.',
    capabilities: [
      'Pre-wedding look consultation & undertone matching',
      'HD or Airbrush finish tailored to your skin type',
      'Hairstyling, floral setting & dupatta pinning included',
    ],
    image: '/images/bridal-category.jpg',
    imagePosition: 'center 62%',
    imageAlt: 'Indian bridal makeup look with traditional jewellery',
  },
  {
    id: 'haldi',
    tag: 'Morning Ritual · Starting ₹12,999',
    title: 'Haldi Ceremony Glow',
    description:
      'Fresh, dewy, sweat-resistant daytime makeup with real floral hair & jewellery styling made to shine in natural morning sunlight.',
    capabilities: [
      'Water-resistant dewy base & soft natural eyes',
      'Fresh marigold & jasmine floral hair styling',
      'Quick touch-up & transition before Mehendi',
    ],
    image: '/images/haldi-ceremony.jpg',
    imagePosition: 'center 35%',
    imageAlt: 'Smiling Indian bride in yellow saree with floral jewellery during Haldi ceremony',
  },
  {
    id: 'haldi-sangeet',
    tag: 'Pre-Wedding · Starting ₹14,999',
    title: 'Mehendi & Sangeet Glam',
    description:
      'Vibrant daytime radiance for Mehendi, or sculpted smokey eyes and rich glam for high-energy Sangeet and Reception celebrations.',
    capabilities: [
      'Light floral hair & glowing skin for Mehendi functions',
      'Soft smokey eyes & rich lip tones for Sangeet nights',
      'Custom pricing for multi-function wedding bookings',
    ],
    image: '/images/mehndi-art.jpg',
    imageAlt: 'Intricate bridal mehndi with lotus motifs and traditional artistry',
  },
  {
    id: 'party-family',
    tag: 'Home Visit · Starting ₹6,999',
    title: 'Party & Family Makeup',
    description:
      'Graceful, age-appropriate makeup for mothers, sisters, bridesmaids, and wedding guests—done comfortably at your home or hotel.',
    capabilities: [
      'Soft, breathable coverage that feels natural',
      'Group bookings available for families & bridesmaids',
      'On-location readiness anywhere across Patna',
    ],
    image: '/images/family-makeup.jpg',
    imageAlt: 'Indian bride with parents and family in traditional wedding attire',
  },
  {
    id: 'wedding-crew',
    tag: 'Wedding Crew · Custom Team',
    title: 'Reception Girls & Service Staff',
    description:
      'Complete your wedding hospitality with poised reception welcome girls and uniformed male & female waiters for VIP guest care and dining.',
    capabilities: [
      'Warm, uniformed reception girls for guest welcome',
      'Trained male & female waiters for VIP table service',
      'Attire coordinated with your wedding theme',
    ],
    image:
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Luxury wedding reception table and hospitality setup',
  },
];
