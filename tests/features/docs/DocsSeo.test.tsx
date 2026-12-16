// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import type { DocsLocale } from '../../../src/features/docs/i18n';
import {
  cleanupManagedSeoTags,
  DEFAULT_DOCS_SEO_ENTRY,
  JSON_LD_SCRIPT_ID,
  resolveDocsSeo,
  SEO_MANAGED_ATTR,
  useDocsSeo,
  UXIGL_SITE_URL,
} from '../../../src/features/docs/seo';

interface SeoProbeProps {
  topicId: string;
  locale: DocsLocale;
}

const SeoProbe: React.FC<SeoProbeProps> = ({ topicId, locale }) => {
  useDocsSeo(topicId, locale);
  return <div data-testid="seo-probe">{topicId}</div>;
};

describe('Docs SEO & GEO metadata and head manager', () => {
  const initialTitle = 'uxiGL Base App Title';

  beforeEach(() => {
    document.title = initialTitle;
    cleanupManagedSeoTags();
  });

  afterEach(() => {
    cleanup();
    cleanupManagedSeoTags();
    document.title = initialTitle;
    document
      .querySelectorAll('[data-test-static-seo="true"]')
      .forEach((el) => el.remove());
  });

  it('resolves accurate TR & EN metadata, canonical, hreflang, and unknown fallback', () => {
    const trSeo = resolveDocsSeo('osgl-workspace', 'tr');
    expect(trSeo.title).toContain('OSGL');
    expect(trSeo.canonicalUrl).toBe(
      `${UXIGL_SITE_URL}/docs/osgl-workspace?lang=tr`
    );
    expect(trSeo.alternateTrUrl).toBe(
      `${UXIGL_SITE_URL}/docs/osgl-workspace?lang=tr`
    );
    expect(trSeo.alternateEnUrl).toBe(
      `${UXIGL_SITE_URL}/docs/osgl-workspace?lang=en`
    );

    const enSeo = resolveDocsSeo('getting-started', 'en');
    expect(enSeo.title).toContain('Quick Start');
    expect(enSeo.description).toContain('truncgil-uxigl');
    expect(enSeo.canonicalUrl).toBe(
      `${UXIGL_SITE_URL}/docs/getting-started?lang=en`
    );

    const fallbackSeo = resolveDocsSeo('non-existent-topic', 'en');
    expect(fallbackSeo.title).toBe(DEFAULT_DOCS_SEO_ENTRY.titleEn);
    expect(fallbackSeo.description).toBe(DEFAULT_DOCS_SEO_ENTRY.descriptionEn);
  });

  it('injects managed SEO, OG, Twitter, canonical, hreflang, and TechArticle JSON-LD tags', () => {
    render(<SeoProbe topicId="getting-started" locale="en" />);

    expect(document.title).toContain('Quick Start');

    const desc = document.head.querySelector(
      `meta[name="description"][${SEO_MANAGED_ATTR}="true"]`
    );
    const ogTitle = document.head.querySelector(
      `meta[property="og:title"][${SEO_MANAGED_ATTR}="true"]`
    );
    const ogDesc = document.head.querySelector(
      `meta[property="og:description"][${SEO_MANAGED_ATTR}="true"]`
    );
    const twTitle = document.head.querySelector(
      `meta[name="twitter:title"][${SEO_MANAGED_ATTR}="true"]`
    );
    const canonical = document.head.querySelector(
      `link[rel="canonical"][${SEO_MANAGED_ATTR}="true"]`
    );
    const altTr = document.head.querySelector(
      `link[rel="alternate"][hreflang="tr"][${SEO_MANAGED_ATTR}="true"]`
    );
    const altEn = document.head.querySelector(
      `link[rel="alternate"][hreflang="en"][${SEO_MANAGED_ATTR}="true"]`
    );
    const altDefault = document.head.querySelector(
      `link[rel="alternate"][hreflang="x-default"][${SEO_MANAGED_ATTR}="true"]`
    );

    expect(desc?.getAttribute('content')).toContain('truncgil-uxigl');
    expect(ogTitle?.getAttribute('content')).toContain('Quick Start');
    expect(ogDesc?.getAttribute('content')).toContain('truncgil-uxigl');
    expect(twTitle?.getAttribute('content')).toContain('Quick Start');
    expect(canonical?.getAttribute('href')).toBe(
      `${UXIGL_SITE_URL}/docs/getting-started?lang=en`
    );
    expect(altTr?.getAttribute('href')).toBe(
      `${UXIGL_SITE_URL}/docs/getting-started?lang=tr`
    );
    expect(altEn?.getAttribute('href')).toBe(
      `${UXIGL_SITE_URL}/docs/getting-started?lang=en`
    );
    expect(altDefault?.getAttribute('href')).toBe(
      `${UXIGL_SITE_URL}/docs/getting-started?lang=tr`
    );

    const script = document.getElementById(JSON_LD_SCRIPT_ID);
    expect(script).not.toBeNull();
    expect(script?.getAttribute('type')).toBe('application/ld+json');
    const parsed = JSON.parse(script?.textContent ?? '{}') as {
      '@type': string;
      inLanguage: string;
      about: { '@type': string; name: string };
    };
    expect(parsed['@type']).toBe('TechArticle');
    expect(parsed.inLanguage).toBe('en');
    expect(parsed.about['@type']).toBe('SoftwareSourceCode');
    expect(parsed.about.name).toBe('uxiGL');
  });

  it('updates managed tags in-place without duplicating elements across topic/locale changes', () => {
    const { rerender } = render(
      <SeoProbe topicId="getting-started" locale="tr" />
    );

    rerender(<SeoProbe topicId="theming-tokens" locale="en" />);

    expect(document.title).toContain('Theming');
    expect(
      document.head.querySelectorAll(
        `meta[name="description"][${SEO_MANAGED_ATTR}="true"]`
      )
    ).toHaveLength(1);
    expect(
      document.head.querySelectorAll(
        `link[rel="canonical"][${SEO_MANAGED_ATTR}="true"]`
      )
    ).toHaveLength(1);
    expect(
      document.head.querySelectorAll(
        `script[type="application/ld+json"][${SEO_MANAGED_ATTR}="true"]`
      )
    ).toHaveLength(1);
  });

  it('cleans up managed tags, restores previous title, and preserves static <head> tags on unmount', () => {
    const staticMeta = document.createElement('meta');
    staticMeta.setAttribute('name', 'description');
    staticMeta.setAttribute('content', 'Static index.html description');
    staticMeta.setAttribute('data-test-static-seo', 'true');
    document.head.appendChild(staticMeta);

    const { unmount } = render(
      <SeoProbe topicId="form-controls" locale="tr" />
    );
    expect(document.title).toContain('Form');
    expect(
      document.head.querySelectorAll(`[${SEO_MANAGED_ATTR}="true"]`).length
    ).toBeGreaterThan(0);

    unmount();

    expect(
      document.head.querySelectorAll(`[${SEO_MANAGED_ATTR}="true"]`)
    ).toHaveLength(0);
    expect(document.title).toBe(initialTitle);
    expect(
      document.head.querySelector('meta[data-test-static-seo="true"]')
    ).toBeInTheDocument();
  });
});
