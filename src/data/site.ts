/**
 * Content and configuration for the HAVEN landing page.
 * One source of truth for copy, navigation and the booking form options.
 */

export const site = {
  name: 'HAVEN',
  tagline: 'Where serenity awaits',
  founded: 1939,
  location: 'Lake Geneva, Switzerland',
  address: 'Route de Lavaux 12, 1096 Cully, Switzerland',
  phone: '+41 321 456 7890',
  phoneHref: 'tel:+41321456789',
  email: 'reservations@haven-lakegeneva.ch',
  coordinates: '46°29′N 6°40′E',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cully,+Lake+Geneva,+Switzerland',
} as const

export const nav = [
  { label: 'Rooms', href: '#suites' },
  { label: 'Experience', href: '#experience' },
  { label: 'Gallery', href: '#gallery' },
] as const

export type IconName =
  | 'mountain'
  | 'wave'
  | 'dining'
  | 'spa'
  | 'plane'
  | 'award'
  | 'star'
  | 'leaf'

export const amenities: { icon: IconName; label: string }[] = [
  { icon: 'mountain', label: 'Alpine Views' },
  { icon: 'wave', label: 'Lakeside Serenity' },
  { icon: 'dining', label: 'Michelin Dining' },
  { icon: 'spa', label: 'World-Class Spa' },
  { icon: 'plane', label: 'Private Transfers' },
]

export const credentials: { icon: IconName; label: string; accent?: boolean }[] = [
  { icon: 'award', label: 'Condé Nast Top 10' },
  { icon: 'star', label: 'Forbes Five Star 2026' },
  { icon: 'leaf', label: 'Green Key Certified', accent: true },
]

export const stats = [
  { value: 100, label: 'Years of heritage' },
  { value: 48, label: 'Private suites' },
  { value: 3, label: 'Michelin stars' },
] as const

export type Suite = {
  slug: string
  image: string
  category: string
  name: string
  description: string
  price: string
  unit: string
  features: string[]
}

export const suites: Suite[] = [
  {
    slug: 'alpine',
    image: 'suite-alpine',
    category: 'Deluxe Suite · Lake View',
    name: 'The Alpine Suite',
    description:
      'Floor-to-ceiling windows frame an uninterrupted view of Lake Geneva and the surrounding Alpine peaks.',
    price: '1,300',
    unit: 'night',
    features: ['80m²', 'King', 'Spa'],
  },
  {
    slug: 'garden',
    image: 'suite-garden',
    category: 'Presidential Suite · Garden',
    name: 'The Garden Manor',
    description:
      'Private garden terrace with heated pool, butler service, and exclusive access to our wine cellar.',
    price: '3,900',
    unit: 'night',
    features: ['180m²', 'Pool', 'Butler'],
  },
  {
    slug: 'penthouse',
    image: 'suite-penthouse',
    category: 'Penthouse · Panoramic',
    name: 'The Lake Penthouse',
    description:
      'Two-level penthouse with wraparound terrace, private chef, and helipad access upon request.',
    price: '8,500',
    unit: 'night',
    features: ['320m²', 'Chef', 'Heli'],
  },
  {
    slug: 'founders',
    image: 'story-lobby',
    category: 'Heritage Wing · Est. 1939',
    name: "The Founders' Suite",
    description:
      'Original 1939 wing with period furnishings, a private library, and a quiet balcony over the lake.',
    price: '2,400',
    unit: 'night',
    features: ['140m²', 'Library', 'Lake'],
  },
]

export const experienceIntro = {
  eyebrow: 'The experience',
  title: ['Beyond the', 'Ordinary'],
  description:
    'Four seasons of Alpine ritual — a three-star table, the thermal baths, first tracks above Cully, and celebrations that stay with you. Every day composed around the rhythm of the lake.',
} as const

export type Experience = {
  tag: string
  title: string
  description: string
  image: string
}

export const experiences: Experience[] = [
  {
    tag: 'Culinary',
    title: 'Three-Star Dining',
    description:
      "Chef Laurent Morel's kitchen has held three Michelin stars for fifteen consecutive years.",
    image: 'experience-dining',
  },
  {
    tag: 'Wellness',
    title: 'Alpine Spa & Thermal',
    description:
      '2,400m² of pure restoration. Thermal pools, Swiss herbal treatments, and panoramic saunas.',
    image: 'experience-spa',
  },
  {
    tag: 'Adventure',
    title: 'Alpine Pursuits',
    description:
      'Private ski instruction, heli-skiing, ice climbing, and guided glacier walks arranged exclusively for guests.',
    image: 'experience-pursuits',
  },
  {
    tag: 'Events',
    title: 'Private Celebrations',
    description:
      'From intimate proposals to royal weddings. Our events team has orchestrated 2,000+ extraordinary moments.',
    image: 'experience-celebrations',
  },
]

export type Accent = 'plum' | 'gold' | 'teal' | 'clay'

export type Testimonial = {
  tag: string
  accent: Accent
  quote: string
  name: string
  location: string
}

export const testimonials: Testimonial[] = [
  {
    tag: 'Deluxe Suite',
    accent: 'plum',
    quote:
      'We arrived for three nights and stayed for nine. HAVEN is not a hotel — it is a state of mind you carry with you long after the mountains disappear from your rear-view mirror.',
    name: 'Isabella Rhonda',
    location: 'Vienna, Austria',
  },
  {
    tag: 'Presidential Suite',
    accent: 'gold',
    quote:
      'Every detail was anticipated before we thought to ask. The garden suite, the cellar dinner, the silent transfer — a masterclass in discretion.',
    name: 'James & Clara Whitfield',
    location: 'London, United Kingdom',
  },
  {
    tag: 'Penthouse',
    accent: 'teal',
    quote:
      'Sunrise over the lake from the terrace, coffee already poured. I have stayed in the finest hotels in the world; none felt this much like home.',
    name: 'Aiko Tanaka',
    location: 'Tokyo, Japan',
  },
  {
    tag: 'Heritage Wing',
    accent: 'clay',
    quote:
      'My grandparents honeymooned here in 1961. Sixty-five years later, the same desk, the same hush. Some places keep their promises.',
    name: 'Élodie Marchand',
    location: 'Geneva, Switzerland',
  },
  {
    tag: 'Lake View',
    accent: 'teal',
    quote:
      'The lake changes colour every hour and the suite was built to watch it. We cancelled our plans and stayed on the terrace instead.',
    name: 'Sofia Marchetti',
    location: 'Milan, Italy',
  },
  {
    tag: 'Garden Manor',
    accent: 'gold',
    quote:
      'Breakfast in the garden, the fire lit before we returned, and not a single request repeated. HAVEN remembers everything so you can forget the world.',
    name: 'Henrik & Maja Lindqvist',
    location: 'Stockholm, Sweden',
  },
]

export const ratings = [
  { score: 9.8, decimals: 1, label: 'Booking.com' },
  { score: 9.6, decimals: 1, label: 'Tripadvisor' },
  { score: 9.9, decimals: 1, label: 'Google' },
  { score: 5, decimals: 0, suffix: '/5', label: 'Forbes Travel' },
] as const

export type GalleryItem = {
  image: string
  caption: string
}

export const gallery: GalleryItem[] = [
  { image: 'life-lake-room', caption: 'A lake-facing room at first light' },
  { image: 'life-thermal', caption: 'The thermal baths in autumn' },
  { image: 'life-kitchen', caption: 'Service at the three-star kitchen' },
  { image: 'life-night-pool', caption: 'Midnight at the infinity pool' },
  { image: 'life-lake-sunset', caption: 'Lake Geneva at golden hour' },
  { image: 'life-ski', caption: 'First tracks above Cully' },
]

export const journey = [
  'Route de Lavaux 12, 1096 Cully, Switzerland',
  '45 min from Geneva International Airport',
  'Private helicopter transfers available',
  'Direct train from Lausanne — 12 minutes',
] as const
