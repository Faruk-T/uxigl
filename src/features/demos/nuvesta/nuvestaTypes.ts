export type NuvestaNavMode = 'buy' | 'rent' | 'favorites';

export type NuvestaPlaceType =
  | 'Single Family Home'
  | 'Condo/Townhouse'
  | 'Apartment'
  | 'Bungalow';

export type NuvestaAmenity = 'Garden' | 'Gym' | 'Garage' | 'Pool';

export type NuvestaSortKey =
  | 'recommended'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc';

export type NuvestaViewMode = 'grid' | 'list';

export type NuvestaDetailTab = 'overview' | 'reviews' | 'about';

export type NuvestaMapLayer = 'all' | 'transit' | 'comps';

export type NuvestaPricePreset = 'all' | 'under-1k' | '1k-15k' | 'over-15k' | 'custom';

export interface NuvestaReview {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  comment: string;
}

export interface NuvestaMapPin {
  id: string;
  label: string;
  priceLabel: string;
  xPercent: number;
  yPercent: number;
  layer: 'transit' | 'comps';
}

export interface NuvestaProperty {
  id: string;
  title: string;
  typeBadge: 'Villa' | 'House' | 'Apartment';
  placeType: NuvestaPlaceType;
  location: string;
  cityKey: string;
  district: string;
  priceMonthly: number;
  priceLabel: string;
  priceUnit: string;
  rating: number;
  reviewCount: number;
  beds: number;
  baths: number;
  sqft: number;
  rooms: number;
  parking: number;
  verified: boolean;
  availableNow: boolean;
  statusTag?: string;
  featured?: boolean;
  photoCount: number;
  has3DTour: boolean;
  image: string;
  gallery: string[];
  summary: string;
  architecturalBrief: string;
  highlightTags: string[];
  specHighlights: string;
  amenities: NuvestaAmenity[];
  advisorName: string;
  advisorRole: string;
  advisorAvatar: string;
  deposit: string;
  moveIn: string;
  energyRating: string;
  walkScore: number;
  transitScore: number;
  nearestTransit: string;
  walkMinutes: number;
  reviews: NuvestaReview[];
  mapPins: NuvestaMapPin[];
  mode: 'buy' | 'rent' | 'both';
}

export interface NuvestaFilterState {
  locations: string[];
  pricePreset: NuvestaPricePreset;
  priceMin: number;
  priceMax: number;
  minBeds: number | null;
  minBaths: number | null;
  minSqft: string;
  maxSqft: string;
  placeTypes: NuvestaPlaceType[];
  amenities: NuvestaAmenity[];
  verifiedOnly: boolean;
}
