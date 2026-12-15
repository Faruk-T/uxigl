import { JSON_LD_SCRIPT_ID, SEO_MANAGED_ATTR } from './constants';
import type { ResolvedDocsSeo } from './types';

/**
 * Inserts or updates a managed `<meta>` tag in `document.head` without mutating
 * static tags rendered by `index.html`.
 */
export function upsertMetaTag(
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  if (typeof document === 'undefined') return;

  const selector = `meta[${attrName}="${attrValue}"][${SEO_MANAGED_ATTR}="true"]`;
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attrName, attrValue);
    meta.setAttribute(SEO_MANAGED_ATTR, 'true');
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

/**
 * Inserts or updates a managed `<link>` tag (`canonical` or `alternate` with
 * optional `hreflang`) in `document.head`.
 */
export function upsertLinkTag(
  rel: string,
  href: string,
  hreflang?: string
): void {
  if (typeof document === 'undefined') return;

  const hreflangSelector = hreflang ? `[hreflang="${hreflang}"]` : ':not([hreflang])';
  const selector = `link[rel="${rel}"]${hreflangSelector}[${SEO_MANAGED_ATTR}="true"]`;
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) {
      link.setAttribute('hreflang', hreflang);
    }
    link.setAttribute(SEO_MANAGED_ATTR, 'true');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Inserts or updates a managed `<script type="application/ld+json">` element
 * in `document.head`.
 */
export function upsertJsonLd(
  id: string,
  payload: Record<string, unknown>
): void {
  if (typeof document === 'undefined') return;

  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.setAttribute(SEO_MANAGED_ATTR, 'true');
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

/**
 * Applies resolved documentation SEO tags, Open Graph, Twitter cards,
 * canonical/hreflang links, and JSON-LD structured data to `document.head`.
 */
export function applyDocsSeoToHead(
  seo: ResolvedDocsSeo,
  jsonLd: Record<string, unknown>
): void {
  if (typeof document === 'undefined') return;

  document.title = seo.title;

  upsertMetaTag('name', 'description', seo.description);
  upsertMetaTag('name', 'keywords', seo.keywords.join(', '));
  upsertMetaTag('property', 'og:type', 'article');
  upsertMetaTag('property', 'og:title', seo.title);
  upsertMetaTag('property', 'og:description', seo.description);
  upsertMetaTag('property', 'og:url', seo.canonicalUrl);
  upsertMetaTag('property', 'og:locale', seo.locale === 'tr' ? 'tr_TR' : 'en_US');
  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', seo.title);
  upsertMetaTag('name', 'twitter:description', seo.description);

  upsertLinkTag('canonical', seo.canonicalUrl);
  upsertLinkTag('alternate', seo.alternateTrUrl, 'tr');
  upsertLinkTag('alternate', seo.alternateEnUrl, 'en');
  upsertLinkTag('alternate', seo.alternateTrUrl, 'x-default');

  upsertJsonLd(JSON_LD_SCRIPT_ID, jsonLd);
}

/**
 * Removes all dynamically injected `<head>` tags marked with `data-uxigl-seo="true"`
 * while leaving static `index.html` tags completely untouched.
 */
export function cleanupManagedSeoTags(): void {
  if (typeof document === 'undefined') return;

  const managedNodes = document.head.querySelectorAll(
    `[${SEO_MANAGED_ATTR}="true"]`
  );
  managedNodes.forEach((node) => node.remove());
}
