import type { SemanticTone } from '../../core/contracts/ComponentContracts';

export interface DemoCollectionItem {
  id: string;
  testId?: string;
  title: string;
  href: string;
  sectionId: string;
  subItemId: string;
  badgeLabel: string;
  badgeTone: SemanticTone;
  description: string;
  ctaVariant: 'outlined' | 'filled';
  darkImageSrc: string;
  lightImageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  previewBgDark: string;
  previewBgLight: string;
}

export interface DemoCollectionColors {
  card: string;
  cardBorder: string;
  border: string;
  text: string;
  muted: string;
}

export interface DemoCollectionMarqueeProps {
  isTR: boolean;
  isDark: boolean;
  isMobile: boolean;
  currentRadiusPx: number;
  colors: DemoCollectionColors;
  onNavigate: (sectionId: string, subItemId?: string) => void;
}
