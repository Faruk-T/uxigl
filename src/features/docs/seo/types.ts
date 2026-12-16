import type { DocsLocale } from '../i18n';

/** Bilingual SEO metadata entry for a single documentation topic. */
export interface DocsSeoEntry {
  titleTr: string;
  titleEn: string;
  descriptionTr: string;
  descriptionEn: string;
  keywords: readonly string[];
}

/** Fully resolved per-route SEO metadata ready for `<head>` injection. */
export interface ResolvedDocsSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  alternateTrUrl: string;
  alternateEnUrl: string;
  locale: DocsLocale;
  keywords: readonly string[];
}

/** Typed schema.org `Organization` node for JSON-LD structured data. */
export type OrganizationJsonLd = {
  '@type': 'Organization';
  name: string;
  url: string;
};

/** Typed schema.org `SoftwareSourceCode` node for uxiGL JSON-LD metadata. */
export type SoftwareSourceCodeJsonLd = {
  '@context'?: 'https://schema.org';
  '@type': 'SoftwareSourceCode';
  name: string;
  alternateName: string;
  description: string;
  url: string;
  codeRepository: string;
  programmingLanguage: readonly string[];
  runtimePlatform: string;
  license: string;
  author: OrganizationJsonLd;
};

/** Typed schema.org `TechArticle` node for documentation chapter JSON-LD. */
export type TechArticleJsonLd = {
  '@context': 'https://schema.org';
  '@type': 'TechArticle';
  headline: string;
  description: string;
  inLanguage: DocsLocale;
  url: string;
  keywords: string;
  publisher: OrganizationJsonLd;
  about: SoftwareSourceCodeJsonLd;
};
