import type {
  DwellioFaqItem,
  DwellioFeatureItem,
  DwellioNavLink,
  DwellioResidenceItem,
  DwellioStatItem,
  DwellioTestimonialItem,
} from './types';

export const DWELLIO_NAV_LINKS: DwellioNavLink[] = [
  { id: 'home', label: 'Home', href: '#dwellio-hero' },
  { id: 'properties', label: 'Properties', href: '#dwellio-residences' },
  { id: 'about', label: 'About', href: '#dwellio-about' },
  { id: 'services', label: 'Services', href: '#dwellio-features' },
  { id: 'contact', label: 'Contact', href: '#dwellio-footer' },
];

export const DWELLIO_STATS: DwellioStatItem[] = [
  { value: '10K+', label: 'Happy Clients' },
  { value: '5K+', label: 'Properties Listed' },
  { value: '98%', label: 'Satisfaction Rate' },
];

export const DWELLIO_FEATURES: DwellioFeatureItem[] = [
  {
    id: 'verified',
    icon: 'home',
    title: 'Verified Properties',
    description: '100% verified and trusted listings.',
  },
  {
    id: 'secure',
    icon: 'shield',
    title: 'Secure Transactions',
    description: 'Your safety is our priority.',
  },
  {
    id: 'support',
    icon: 'headphones',
    title: '24/7 Support',
    description: "We're always here to help.",
  },
  {
    id: 'locations',
    icon: 'pin',
    title: 'Prime Locations',
    description: 'Find homes in the best areas.',
  },
];

export const DWELLIO_RESIDENCES: DwellioResidenceItem[] = [
  {
    id: 'modern-luxury-villa',
    title: 'Modern Luxury Villa',
    location: 'Lekki, Lagos',
    price: 850000,
    priceFormatted: '$850,000',
    type: 'villa',
    beds: 5,
    baths: 6,
    areaSqft: '4,850 sq ft',
    imageSrc: '/demos/dwellio/residence-villa.jpg',
    imageAlt: 'Modern Luxury Villa in Lekki, Lagos',
    featured: true,
    summary:
      'Architectural two-story villa featuring panoramic glazing, warm timber louvers, landscaped courtyard, and private smart climate control.',
  },
  {
    id: 'elegant-family-home',
    title: 'Elegant Family Home',
    location: 'Ikoyi, Lagos',
    price: 620000,
    priceFormatted: '$620,000',
    type: 'family',
    beds: 4,
    baths: 4,
    areaSqft: '3,600 sq ft',
    imageSrc: '/demos/dwellio/residence-family.jpg',
    imageAlt: 'Elegant Family Home in Ikoyi, Lagos',
    featured: true,
    summary:
      'Spacious modern residence with wrap-around glass balconies, open-plan chef kitchen, double garage, and tranquil neighborhood access.',
  },
  {
    id: 'smart-apartments',
    title: 'Smart Apartments',
    location: 'Victoria Island, Lagos',
    price: 420000,
    priceFormatted: '$420,000',
    type: 'apartment',
    beds: 3,
    baths: 3,
    areaSqft: '2,250 sq ft',
    imageSrc: '/demos/dwellio/residence-apartment.jpg',
    imageAlt: 'Smart Apartments in Victoria Island, Lagos',
    featured: true,
    summary:
      'Connected luxury suites with biometric entry, solar backup, floor-to-ceiling natural light, and concierge-managed amenities.',
  },
  {
    id: 'waterfront-pool-estate',
    title: 'Waterfront Pool Estate',
    location: 'Banana Island, Lagos',
    price: 980000,
    priceFormatted: '$980,000',
    type: 'villa',
    beds: 6,
    baths: 6,
    areaSqft: '5,900 sq ft',
    imageSrc: '/demos/dwellio/about-pool-villa.jpg',
    imageAlt: 'Waterfront Pool Estate in Banana Island, Lagos',
    featured: false,
    summary:
      'Signature infinity-pool residence designed for indoor-outdoor entertaining, complete with private deck and twilight architectural lighting.',
  },
  {
    id: 'oakwood-glass-pavilion',
    title: 'Oakwood Glass Pavilion',
    location: 'Lekki Phase 1, Lagos',
    price: 740000,
    priceFormatted: '$740,000',
    type: 'family',
    beds: 4,
    baths: 5,
    areaSqft: '4,100 sq ft',
    imageSrc: '/demos/dwellio/hero-villa.jpg',
    imageAlt: 'Oakwood Glass Pavilion in Lekki Phase 1, Lagos',
    featured: false,
    summary:
      'Cantilevered contemporary family residence blending warm natural oak, floating terraces, and a manicured corner garden.',
  },
  {
    id: 'sunlit-garden-loft',
    title: 'Sunlit Garden Loft',
    location: 'Eko Atlantic, Lagos',
    price: 485000,
    priceFormatted: '$485,000',
    type: 'apartment',
    beds: 3,
    baths: 3,
    areaSqft: '2,480 sq ft',
    imageSrc: '/demos/dwellio/faq-interior.jpg',
    imageAlt: 'Sunlit Garden Loft in Eko Atlantic, Lagos',
    featured: false,
    summary:
      'Warm minimalist residence bathed in morning light with bespoke cream interiors, acoustic glazing, and private resident lounge.',
  },
];

export const DWELLIO_TESTIMONIALS: DwellioTestimonialItem[] = [
  {
    id: 'sarah',
    name: 'Sarah Johnson',
    role: 'Happy Homeowner',
    quote: 'Dwellio made our home buying journey so easy. Excellent service!',
    rating: 5,
    avatarSrc: '/demos/dwellio/avatar-sarah.jpg',
  },
  {
    id: 'michael',
    name: 'Michael Brown',
    role: 'Property Investor',
    quote: 'Professional, reliable and very responsive. Highly recommended!',
    rating: 5,
    avatarSrc: '/demos/dwellio/avatar-michael.jpg',
  },
  {
    id: 'amina',
    name: 'Amina Yusuf',
    role: 'Happy Client',
    quote: "The best real estate platform I've ever used. Thank you!",
    rating: 5,
    avatarSrc: '/demos/dwellio/avatar-amina.jpg',
  },
];

export const DWELLIO_FAQS: DwellioFaqItem[] = [
  {
    id: 'tour',
    question: 'Can I schedule a property tour online?',
    answer:
      'Yes. Select any verified residence and click View Details to book an instant in-person walkthrough or live 4K video tour with a dedicated Dwellio advisor.',
    isPrimary: true,
  },
  {
    id: 'documents',
    question: 'What documents are required to buy a property?',
    answer:
      'You will need a valid government-issued ID, proof of funds or mortgage pre-approval, and signed offer documentation. Our legal desk verifies title deeds and C of O records before closing.',
    isPrimary: true,
  },
  {
    id: 'financing',
    question: 'Do you offer financing options?',
    answer:
      'We partner with leading mortgage banks and flexible installment developers to offer competitive fixed-rate plans starting from 20% down payment.',
    isPrimary: true,
  },
  {
    id: 'verification',
    question: 'How does Dwellio verify every listing?',
    answer:
      'Every property undergoes a 24-point physical inspection, land registry title verification, and direct developer or owner identity audit before appearing on Dwellio.',
    isPrimary: false,
  },
  {
    id: 'closing-time',
    question: 'How long does the closing process take?',
    answer:
      'Standard cash purchases close in 7 to 14 business days, while mortgage-backed acquisitions typically complete within 21 to 30 days with full escrow protection.',
    isPrimary: false,
  },
];
