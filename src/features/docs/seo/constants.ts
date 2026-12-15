import type { DocsSeoEntry, OrganizationJsonLd } from './types';

/** Canonical production origin for the uxiGL documentation portal. */
export const UXIGL_SITE_URL = 'https://uxigl.truncgil.com';

/** Public GitHub repository URL for uxiGL. */
export const UXIGL_REPO_URL = 'https://github.com/umitunc/uxigl';

/** Canonical brand name used in titles and structured data. */
export const UXIGL_BRAND_NAME = 'uxiGL';

/** Publisher organization metadata for JSON-LD structured data. */
export const UXIGL_PUBLISHER: OrganizationJsonLd = {
  '@type': 'Organization',
  name: 'Trunçgil Teknoloji',
  url: 'https://www.truncgil.com',
};

/** Attribute marking `<head>` tags managed dynamically by `headDomManager`. */
export const SEO_MANAGED_ATTR = 'data-uxigl-seo';

/** DOM element ID for the dynamically managed documentation JSON-LD script. */
export const JSON_LD_SCRIPT_ID = 'uxigl-docs-jsonld';

/** Default fallback SEO metadata when a topic ID is not mapped explicitly. */
export const DEFAULT_DOCS_SEO_ENTRY: DocsSeoEntry = {
  titleTr: 'uxiGL Dokümantasyon — Liquid Glass & Dinamik Tonal Tasarım Sistemi',
  titleEn: 'uxiGL Documentation — Liquid Glass & Dynamic Tonal Design System',
  descriptionTr:
    'React için modüler Liquid Glass ve Dinamik Tonal tasarım sistemi dokümantasyonu: bileşenler, tema motoru, SheetGL, FileManGL ve OSGL.',
  descriptionEn:
    'Modular Liquid Glass and Dynamic Tonal React design system documentation covering components, theming, SheetGL, FileManGL, and OSGL.',
  keywords: ['uxigl', 'react', 'design-system', 'liquid-glass', 'documentation'],
};
