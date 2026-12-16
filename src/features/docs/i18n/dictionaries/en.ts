import type { DocsDictionary } from '../types';

/** English (`en`) translation dictionary for the uxiGL documentation portal. */
export const enDictionary = {
  // Docs portal chrome
  'portal.eyebrow':
    'UXIGL COMPREHENSIVE DOCUMENTATION PORTAL (ALL COMPONENTS, DESIGN TYPES & THEMES)',
  'portal.title':
    'uxiGL Architecture, Component, Design System & Theme Documentation',
  'portal.subtitle':
    '9 chapters, 40+ component and engine guides, design types, theme settings, Props API tables, and 8 ready-made page templates.',
  'nav.searchPlaceholder': 'Search chapters or components...',
  'nav.searchAriaLabel': 'Search documentation',
  'nav.chaptersAriaLabel': 'Documentation chapters',
  'nav.emptySearch': 'No documentation chapters match your search.',
  'nav.previousChapter': 'Previous Chapter',
  'nav.nextChapter': 'Next Chapter',
  'nav.openPlayground': 'Open in Playground',

  // Language switcher labels & accessibility
  'lang.switcherAriaLabel': 'Documentation language switcher',
  'lang.trLabel': '🇹🇷 TR',
  'lang.enLabel': '🇬🇧 EN',
  'lang.switchToTr': 'Switch language to Turkish',
  'lang.switchToEn': 'Switch language to English',

  // Common documentation usage labels
  'common.overview': 'Overview',
  'common.propsApi': 'Props API',
  'common.usageExample': 'Usage Example',
  'common.liveDemo': 'Live Preview',
  'common.copyCode': 'Copy Code',
  'common.copied': 'Copied',
  'common.stepProgress': 'Chapter',

  // Base SEO copy
  'seo.siteName': 'uxiGL Design System',
  'seo.defaultTitle': 'uxiGL — Liquid Glass & Dynamic Tonal React Design System',
  'seo.defaultDescription':
    'Modular Liquid Glass and Dynamic Tonal design system for React featuring OSGL desktop workspace, SheetGL, FileManGL, and 40+ accessible components.',
  'seo.docsTitleSuffix': 'uxiGL Documentation',
} satisfies DocsDictionary;
