import type { SemanticTone } from '../../core/contracts/ComponentContracts';

export type DemoCategoryId =
  | 'all'
  | 'enterprise'
  | 'project'
  | 'ai-creative'
  | 'agent-ops'
  | 'specialized'
  | 'landing';

export interface DemoCategoryDef {
  id: DemoCategoryId;
  label: string;
}

export interface DemoCollectionItem {
  id: string;
  testId?: string;
  title: string;
  category: Exclude<DemoCategoryId, 'all'>;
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
  /** When total demos exceed 20, controls whether this item stays in the featured marquee */
  featured?: boolean;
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
