import { useEffect } from 'react';
import {
  cleanupManagedSeoTags,
  upsertJsonLd,
  upsertLinkTag,
  upsertMetaTag,
} from '../../docs/seo/headDomManager';
import { findDemoRouteBySection } from '../../../core/registry/demoRoutes';
import { buildDemoCollectionItems } from '../../landing/DemoCollectionData';
import type { DemoRegistryItem } from '../demoRegistry';

const SITE_ORIGIN = 'https://uxigl.truncgil.com';
const DEMO_JSON_LD_ID = 'uxigl-demo-json-ld';

const PREVIEW_IMAGE_OVERRIDES: Record<string, string> = {
  agentman: '/demos/agoragl-dark.jpg',
};

export type DemoLocale = 'tr' | 'en';

export interface ResolvedDemoSeo {
  locale: DemoLocale;
  title: string;
  description: string;
  canonicalUrl: string;
  alternateTrUrl: string;
  alternateEnUrl: string;
  imageUrl: string;
  keywords: string[];
  jsonLd: Record<string, unknown>;
}

export function resolveDemoLocale(explicitLocale?: DemoLocale): DemoLocale {
  if (explicitLocale === 'tr' || explicitLocale === 'en') return explicitLocale;

  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('lang')?.toLowerCase();
    if (param === 'en' || param === 'tr') return param;
  }

  if (typeof document !== 'undefined') {
    const docLang = document.documentElement.lang?.toLowerCase() ?? '';
    if (docLang.startsWith('en')) return 'en';
    if (docLang.startsWith('tr')) return 'tr';
  }

  if (typeof navigator !== 'undefined') {
    const navLang = navigator.language?.toLowerCase() ?? '';
    if (navLang.startsWith('tr')) return 'tr';
    if (navLang.startsWith('en')) return 'en';
  }

  return 'tr';
}

export function resolveDemoSeo(
  demo: DemoRegistryItem,
  explicitLocale?: DemoLocale,
): ResolvedDemoSeo {
  const locale = resolveDemoLocale(explicitLocale);
  const isTR = locale === 'tr';
  const route = findDemoRouteBySection(demo.sectionId);
  const path = route?.path ?? `/demos/${demo.id}`;
  const canonicalUrl = `${SITE_ORIGIN}${path}`;
  const alternateTrUrl = `${canonicalUrl}?lang=tr`;
  const alternateEnUrl = `${canonicalUrl}?lang=en`;

  const localizedItem = buildDemoCollectionItems(isTR).find(
    (entry) => entry.sectionId === demo.sectionId,
  );

  const shortName =
    localizedItem?.title || demo.commandTitle.split('—')[0]?.trim() || demo.id;
  const title = localizedItem
    ? `${localizedItem.title} — ${localizedItem.badgeLabel} | uxiGL`
    : `${demo.commandTitle} | uxiGL`;
  const description = localizedItem?.description || demo.commandSubtitle;

  const previewPath =
    localizedItem?.darkImageSrc ??
    PREVIEW_IMAGE_OVERRIDES[demo.id] ??
    `/demos/${demo.id}-dark.jpg`;
  const imageUrl = `${SITE_ORIGIN}${previewPath}`;

  const keywords = [
    shortName,
    ...(localizedItem ? [localizedItem.badgeLabel] : []),
    'uxiGL',
    'Trunçgil',
    'React UI',
    'Liquid Glass',
    isTR ? 'Koyu ve Açık Tema' : 'Dark & Light Mode',
    'Design System',
  ];

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: shortName,
    headline: title,
    description,
    url: canonicalUrl,
    image: imageUrl,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    inLanguage: locale,
    author: {
      '@type': 'Organization',
      name: 'Trunçgil Teknoloji',
      url: 'https://www.truncgil.com',
    },
    isPartOf: {
      '@type': 'WebSite',
      name: 'uxiGL Design System',
      url: SITE_ORIGIN,
    },
  };

  return {
    locale,
    title,
    description,
    canonicalUrl,
    alternateTrUrl,
    alternateEnUrl,
    imageUrl,
    keywords,
    jsonLd,
  };
}

/**
 * Applies i18n-aware GEO & SEO `<head>` metadata (localized title, description,
 * keywords, canonical, hreflang alternates, Open Graph, Twitter Card, and
 * Schema.org JSON-LD) whenever an active showcase demo is mounted.
 */
export function useDemoSeo(
  demo?: DemoRegistryItem,
  explicitLocale?: DemoLocale,
): void {
  useEffect(() => {
    if (!demo || typeof document === 'undefined') return;

    const prevTitle = document.title;
    const seo = resolveDemoSeo(demo, explicitLocale);

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords.join(', '));
    upsertMetaTag('name', 'robots', 'index, follow');
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:image', seo.imageUrl);
    upsertMetaTag('property', 'og:locale', seo.locale === 'tr' ? 'tr_TR' : 'en_US');
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.imageUrl);
    upsertLinkTag('canonical', seo.canonicalUrl);
    upsertLinkTag('alternate', seo.alternateTrUrl, 'tr');
    upsertLinkTag('alternate', seo.alternateEnUrl, 'en');
    upsertLinkTag('alternate', seo.alternateTrUrl, 'x-default');
    upsertJsonLd(DEMO_JSON_LD_ID, seo.jsonLd);

    return () => {
      document.title = prevTitle;
      cleanupManagedSeoTags();
    };
  }, [demo, explicitLocale]);
}
