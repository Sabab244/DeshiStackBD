export interface PricingTier {
  id: 'starter' | 'promo' | 'custom';
  name: string;
  tagline: string;
  priceRange: string;
  advanceEstimate: string;
  delivery: string;
  popular?: boolean;
  features: string[];
  bestFor: string;
  globeColorHex: string;
  globeSpeed: number;
  globeIntensity: number;
}

export const BRAND = {
  name: 'DeshiStack BD',
  location: 'Bangladesh',
  flagshipUrl: 'https://www.glacier-craft.fun',
  flagshipLabel: 'glacier-craft.fun',
  // Replace with your real contact endpoints before going live:
  bkashDisplay: 'bKash (50% advance — shared on confirmation)',
  contactNote: 'Replace contact links in src/data/brand.ts before deploy.',
  whatsappPlaceholder: 'https://wa.me/8801XXXXXXXXX',
  discordPlaceholder: 'https://discord.gg/YOUR_INVITE',
  emailPlaceholder: 'hello@deshistack.bd',
} as const;

export const DIFFERENCES = [
  {
    id: 'speed',
    eyebrow: '01 // Performance',
    title: 'Edge-hosted for BD mobile data',
    description:
      'Zero bloated WordPress themes or slow plugins. Hand-coded bundles deployed on Cloudflare Pages & Workers load almost instantly across 4G and rural connections.',
  },
  {
    id: 'local',
    eyebrow: '02 // Local Payments',
    title: 'bKash, Nagad & COD built in',
    description:
      'Direct order forms tailored for Bangladeshi F-commerce workflows—customers order straight from mobile without confusing international checkout walls.',
  },
  {
    id: 'craft',
    eyebrow: '03 // Motion & 3D',
    title: 'GSAP scroll & interactive 3D',
    description:
      'Smooth scroll choreography, Fresnel shader visuals, and lightweight 3D showcases that make your brand feel like a serious studio instead of a template.',
  },
] as const;

export const INCLUDED_FEATURES = [
  'Custom domain setup (.com, .shop, .fun)',
  'Mobile-first responsive layout',
  'Direct bKash / Nagad / COD forms',
  'Interactive 3D & media showcases',
  'Live chat & Discord integrations',
  'Cloudflare Pages / Workers hosting',
  '2 revisions included per launch',
  'Full post-delivery support',
] as const;

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Landing Page',
    tagline: 'Clean, ultra-fast single-page launch for new F-commerce sellers and local brands.',
    priceRange: '৳1,999 – ৳2,500',
    advanceEstimate: '50% advance: ৳1,000 – ৳1,250',
    delivery: 'Fast launch',
    bestFor: 'F-commerce & Small Business',
    features: [
      'Custom-coded single landing page',
      'Mobile-first layout for BD traffic',
      'bKash / Nagad / COD direct order form',
      'Custom domain setup (.com / .shop / .fun)',
      'Cloudflare Pages edge deployment',
      '2 revisions included',
    ],
    globeColorHex: '#38bdf8',
    globeSpeed: 0.14,
    globeIntensity: 0.65,
  },
  {
    id: 'promo',
    name: 'Interactive Promo Site',
    tagline: 'Motion-driven showcase with GSAP scroll animations and standout visual polish.',
    priceRange: '৳4,500 – ৳6,000',
    advanceEstimate: '50% advance: ৳2,250 – ৳3,000',
    delivery: 'Priority build',
    popular: true,
    bestFor: 'Growing Brands & Launches',
    features: [
      'Multi-section custom animated website',
      'GSAP ScrollTrigger & micro-interactions',
      'Interactive media / lightweight 3D showcase',
      'bKash / Nagad / COD + live chat widget',
      'Cloudflare Pages / Workers edge hosting',
      '2 revisions + post-delivery support',
    ],
    globeColorHex: '#22d3ee',
    globeSpeed: 0.24,
    globeIntensity: 0.95,
  },
  {
    id: 'custom',
    name: 'Custom Store / Gaming Site',
    tagline: 'Full custom digital experience built for serious stores and gaming communities.',
    priceRange: '৳7,500 – ৳12,000',
    advanceEstimate: '50% advance: ৳3,750 – ৳6,000',
    delivery: 'Custom scope',
    bestFor: 'Stores & Gaming Servers',
    features: [
      'Custom storefront or gaming community portal',
      '3D model showcase & custom shader hero',
      'Discord integration & live support tools',
      'Direct bKash / Nagad / COD checkout flow',
      'Cloudflare Workers API & edge optimization',
      '2 revisions + full post-delivery support',
    ],
    globeColorHex: '#0ea5e9',
    globeSpeed: 0.34,
    globeIntensity: 1.15,
  },
];

export const TOPOLOGY_BADGES = [
  {
    label: '< 1s Edge Load',
    top: '20%',
    left: '58%',
    offset: 0,
    pulse: true,
  },
  {
    label: 'bKash · Nagad · COD',
    top: '15%',
    left: '74%',
    offset: 1.2,
    pulse: true,
  },
  {
    label: 'Cloudflare Workers',
    top: '38%',
    left: '81%',
    offset: 2.3,
    pulse: false,
  },
  {
    label: 'GSAP + 3D WebGL',
    top: '56%',
    left: '61%',
    offset: 3.1,
    pulse: true,
  },
  {
    label: '.com · .shop · .fun',
    top: '74%',
    left: '75%',
    offset: 4.4,
    pulse: true,
  },
] as const;

export const PRICING_TERMS = [
  'Client pays for their own domain',
  '50% advance via bKash to start',
  '2 revisions included',
  'Full post-delivery support',
] as const;
