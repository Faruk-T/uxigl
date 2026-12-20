export type DwellioThemeMode = 'light' | 'dark';

export type PropertyTypeFilter = 'all' | 'villa' | 'family' | 'apartment';

export type PriceRangeFilter = 'all' | 'under-500k' | '500k-750k' | 'over-750k';

export interface DwellioSearchFilter {
  query: string;
  propertyType: PropertyTypeFilter;
  priceRange: PriceRangeFilter;
}

export interface DwellioNavLink {
  id: string;
  label: string;
  href: string;
}

export interface DwellioStatItem {
  value: string;
  label: string;
}

export type DwellioFeatureIcon = 'home' | 'shield' | 'headphones' | 'pin';

export interface DwellioFeatureItem {
  id: string;
  icon: DwellioFeatureIcon;
  title: string;
  description: string;
}

export interface DwellioResidenceItem {
  id: string;
  title: string;
  location: string;
  price: number;
  priceFormatted: string;
  type: Exclude<PropertyTypeFilter, 'all'>;
  beds: number;
  baths: number;
  areaSqft: string;
  imageSrc: string;
  imageAlt: string;
  featured: boolean;
  summary: string;
}

export interface DwellioTestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatarSrc: string;
}

export interface DwellioFaqItem {
  id: string;
  question: string;
  answer: string;
  isPrimary: boolean;
}
