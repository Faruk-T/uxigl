import type { ReactNode } from 'react';

/** Supported documentation locales for the uxiGL docs portal. */
export type DocsLocale = 'tr' | 'en';

/**
 * Strongly-typed translation dictionary contract for the documentation portal,
 * covering portal chrome, language switcher accessibility, common labels, and
 * base SEO copy.
 */
export interface DocsDictionary {
  // Docs portal chrome
  'portal.eyebrow': string;
  'portal.title': string;
  'portal.subtitle': string;
  'nav.searchPlaceholder': string;
  'nav.searchAriaLabel': string;
  'nav.chaptersAriaLabel': string;
  'nav.emptySearch': string;
  'nav.previousChapter': string;
  'nav.nextChapter': string;
  'nav.openPlayground': string;

  // Language switcher labels & accessibility
  'lang.switcherAriaLabel': string;
  'lang.trLabel': string;
  'lang.enLabel': string;
  'lang.switchToTr': string;
  'lang.switchToEn': string;

  // Common documentation usage labels
  'common.overview': string;
  'common.propsApi': string;
  'common.usageExample': string;
  'common.liveDemo': string;
  'common.copyCode': string;
  'common.copied': string;
  'common.stepProgress': string;

  // Base SEO copy
  'seo.siteName': string;
  'seo.defaultTitle': string;
  'seo.defaultDescription': string;
  'seo.docsTitleSuffix': string;
}

/** Valid translation key union derived from `DocsDictionary`. */
export type DocsTranslationKey = keyof DocsDictionary;

/** Context value exposed by `DocsI18nProvider` and `useDocsI18n`. */
export interface DocsI18nContextValue {
  locale: DocsLocale;
  isTR: boolean;
  setLocale: (locale: DocsLocale) => void;
  toggleLocale: () => void;
  t: (key: DocsTranslationKey) => string;
}

/** Props accepted by `DocsI18nProvider`. */
export interface DocsI18nProviderProps {
  children: ReactNode;
  /** Optional explicit initial locale (useful for deterministic tests or overrides). */
  initialLocale?: DocsLocale;
}
