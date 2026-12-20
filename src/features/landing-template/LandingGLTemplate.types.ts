import type React from 'react';

export interface LandingNavLink {
  label: string;
  href: string;
}

export interface LandingMetricItem {
  value: string;
  label: string;
}

export interface LandingFeatureItem {
  id: string;
  title: string;
  description: string;
  badge?: string;
  icon?: React.ReactNode;
}

export interface LandingPricingTier {
  id: string;
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
  onSelect?: () => void;
}

export interface LandingFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface LandingHeroConfig {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryCtaLabel: string;
  secondaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  onSecondaryCta?: () => void;
  mediaSlot?: React.ReactNode;
}

export interface LandingGLTemplateProps {
  brandName?: string;
  brandTagline?: string;
  logo?: React.ReactNode;
  navLinks?: LandingNavLink[];
  showThemeToggle?: boolean;
  hero?: Partial<LandingHeroConfig>;
  metrics?: LandingMetricItem[];
  featuresTitle?: string;
  featuresSubtitle?: string;
  features?: LandingFeatureItem[];
  pricingTitle?: string;
  pricingSubtitle?: string;
  pricingTiers?: LandingPricingTier[];
  faqTitle?: string;
  faqItems?: LandingFaqItem[];
  ctaTitle?: string;
  ctaSubtitle?: string;
  ctaButtonLabel?: string;
  onFinalCta?: () => void;
  footerNote?: string;
  className?: string;
}
