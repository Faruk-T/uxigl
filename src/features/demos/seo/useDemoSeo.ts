import { useEffect } from 'react';
import {
  cleanupManagedSeoTags,
  upsertJsonLd,
  upsertLinkTag,
  upsertMetaTag,
} from '../../docs/seo/headDomManager';
import { findDemoRouteBySection } from '../../../core/registry/demoRoutes';
import type { DemoRegistryItem } from '../demoRegistry';

const SITE_ORIGIN = 'https://uxigl.truncgil.com';
const DEMO_JSON_LD_ID = 'uxigl-demo-json-ld';

const PREVIEW_IMAGE_OVERRIDES: Record<string, string> = {
  agentman: '/demos/agoragl-dark.jpg',
};

export interface ResolvedDemoSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl: string;
  keywords: string[];
  jsonLd: Record<string, unknown>;
}

export function resolveDemoSeo(demo: DemoRegistryItem): ResolvedDemoSeo {
  const route = findDemoRouteBySection(demo.sectionId);
  const path = route?.path ?? `/demos/${demo.id}`;
  const canonicalUrl = `${SITE_ORIGIN}${path}`;
  const previewPath = PREVIEW_IMAGE_OVERRIDES[demo.id] ?? `/demos/${demo.id}-dark.jpg`;
  const imageUrl = `${SITE_ORIGIN}${previewPath}`;
  const shortName = demo.commandTitle.split('—')[0]?.trim() || demo.id;
  const title = `${demo.commandTitle} | uxiGL`;
  const description = demo.commandSubtitle;
  const keywords = [
    shortName,
    'uxiGL',
    'Trunçgil',
    'React UI',
    'Liquid Glass',
    'Dark Light Mode',
    'Design System',
  ];

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: shortName,
    headline: demo.commandTitle,
    description,
    url: canonicalUrl,
    image: imageUrl,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    inLanguage: ['tr', 'en'],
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

  return { title, description, canonicalUrl, imageUrl, keywords, jsonLd };
}

/**
 * Applies dynamic GEO & SEO `<head>` metadata (title, description, keywords,
 * canonical, Open Graph, Twitter Card, and Schema.org JSON-LD) whenever an
 * active showcase demo is mounted.
 */
export function useDemoSeo(demo?: DemoRegistryItem): void {
  useEffect(() => {
    if (!demo || typeof document === 'undefined') return;

    const prevTitle = document.title;
    const seo = resolveDemoSeo(demo);

    document.title = seo.title;
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords.join(', '));
    upsertMetaTag('name', 'robots', 'index, follow');
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', seo.canonicalUrl);
    upsertMetaTag('property', 'og:image', seo.imageUrl);
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:image', seo.imageUrl);
    upsertLinkTag('canonical', seo.canonicalUrl);
    upsertJsonLd(DEMO_JSON_LD_ID, seo.jsonLd);

    return () => {
      document.title = prevTitle;
      cleanupManagedSeoTags();
    };
  }, [demo]);
}
