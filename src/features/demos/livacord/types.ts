export type ThemeMode = 'dark' | 'light';
export type LocaleCode = 'tr' | 'en';
export type AccentTone = 'cyan' | 'magenta' | 'purple' | 'blue' | 'emerald';

export type FeatureIconKey =
  | 'radio'
  | 'shield'
  | 'layers'
  | 'users'
  | 'monitor'
  | 'phoneCall';

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface MetricBadge {
  readonly label: string;
  readonly value: string;
  readonly tone: AccentTone;
}

export interface FeatureItem {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly description: string;
  readonly icon: FeatureIconKey;
  readonly tone: AccentTone;
}

export interface DeploymentModeSpec {
  readonly id: 'standalone' | 'embedded';
  readonly tabLabel: string;
  readonly badge: string;
  readonly title: string;
  readonly subtitle: string;
  readonly highlights: readonly string[];
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly codeTitle: string;
  readonly codeSnippet: string;
}

export interface MockupSlide {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly requirements: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly tone: AccentTone;
}

export interface ArchitectureLayer {
  readonly id: string;
  readonly name: string;
  readonly direction: string;
  readonly summary: string;
  readonly modules: readonly string[];
  readonly tone: AccentTone;
}

export interface TechBadge {
  readonly name: string;
  readonly category: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface SeoMeta {
  readonly title: string;
  readonly description: string;
}

export interface SectionHeading {
  readonly badge: string;
  readonly title: string;
  readonly highlight: string;
  readonly subtitle: string;
}

export interface UiCopy {
  readonly navQuickStart: string;
  readonly themeToLight: string;
  readonly themeToDark: string;
  readonly heroTitleLead: string;
  readonly heroTitleHighlight: string;
  readonly heroSubtitle: string;
  readonly heroPrimaryCta: string;
  readonly heroSecondaryCta: string;
  readonly featuresHeading: SectionHeading;
  readonly modesHeading: SectionHeading;
  readonly galleryHeading: SectionHeading;
  readonly galleryFullscreen: string;
  readonly archHeading: SectionHeading;
  readonly faqHeading: SectionHeading;
  readonly copyLabel: string;
  readonly copiedLabel: string;
  readonly copyCommandLabel: string;
  readonly copyToastTitle: string;
  readonly ctaBadge: string;
  readonly ctaTitleLead: string;
  readonly ctaTitleHighlight: string;
  readonly ctaTitleTail: string;
  readonly ctaSubtitle: string;
  readonly ctaGithub: string;
  readonly ctaPrd: string;
  readonly footerTagline: string;
  readonly footerPortal: string;
  readonly footerRepo: string;
}

export interface LandingContent {
  readonly locale: LocaleCode;
  readonly seo: SeoMeta;
  readonly ui: UiCopy;
  readonly navLinks: readonly NavLinkItem[];
  readonly heroMetrics: readonly MetricBadge[];
  readonly features: readonly FeatureItem[];
  readonly deploymentModes: readonly DeploymentModeSpec[];
  readonly mockupSlides: readonly MockupSlide[];
  readonly architectureLayers: readonly ArchitectureLayer[];
  readonly techStack: readonly TechBadge[];
  readonly faqItems: readonly FaqItem[];
  readonly quickStartCommand: string;
}
