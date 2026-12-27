// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import {
  useDemoSeo,
  resolveDemoSeo,
  type DemoLocale,
} from '../../src/features/demos/seo/useDemoSeo';
import { getDemoRegistryItem } from '../../src/features/demos/demoRegistry';
import type { DemoRegistryItem } from '../../src/features/demos/demoRegistry';

const SeoHarness: React.FC<{ demo?: DemoRegistryItem; locale?: DemoLocale }> = ({
  demo,
  locale,
}) => {
  useDemoSeo(demo, locale);
  return null;
};

describe('useDemoSeo (i18n GEO & SEO for all demos)', () => {
  it('resolves localized TR and EN titles, descriptions, hreflang, and JSON-LD', () => {
    const demo = getDemoRegistryItem('demo-agora');
    expect(demo).toBeDefined();

    const trSeo = resolveDemoSeo(demo!, 'tr');
    expect(trSeo.title).toBe('AgentMan — Ajan Orkestrasyon | uxiGL');
    expect(trSeo.description).toContain('çoklu ajan orkestrasyon merkezi');
    expect(trSeo.canonicalUrl).toBe('https://uxigl.truncgil.com/demos/agentman');
    expect(trSeo.alternateTrUrl).toBe('https://uxigl.truncgil.com/demos/agentman?lang=tr');
    expect(trSeo.alternateEnUrl).toBe('https://uxigl.truncgil.com/demos/agentman?lang=en');
    expect(trSeo.imageUrl).toBe('https://uxigl.truncgil.com/demos/agoragl-dark.jpg');
    expect(trSeo.jsonLd['@type']).toBe('SoftwareApplication');
    expect(trSeo.jsonLd.inLanguage).toBe('tr');

    const enSeo = resolveDemoSeo(demo!, 'en');
    expect(enSeo.title).toBe('AgentMan — Agent Orchestration | uxiGL');
    expect(enSeo.description).toContain('multi-agent orchestration workspace');
    expect(enSeo.jsonLd.inLanguage).toBe('en');
  });

  it('injects localized og:locale and hreflang links, then cleans up on unmount', () => {
    const prevTitle = document.title;
    const demo = getDemoRegistryItem('demo-agora');

    const { unmount } = render(<SeoHarness demo={demo} locale="en" />);
    expect(document.title).toBe('AgentMan — Agent Orchestration | uxiGL');
    expect(
      document.head.querySelector('meta[property="og:locale"][data-uxigl-seo="true"]'),
    ).toHaveAttribute('content', 'en_US');
    expect(
      document.head.querySelector('link[rel="alternate"][hreflang="tr"][data-uxigl-seo="true"]'),
    ).toHaveAttribute('href', 'https://uxigl.truncgil.com/demos/agentman?lang=tr');
    expect(
      document.head.querySelector('link[rel="alternate"][hreflang="en"][data-uxigl-seo="true"]'),
    ).toHaveAttribute('href', 'https://uxigl.truncgil.com/demos/agentman?lang=en');
    expect(document.getElementById('uxigl-demo-json-ld')).not.toBeNull();

    unmount();
    expect(document.title).toBe(prevTitle);
    expect(document.getElementById('uxigl-demo-json-ld')).toBeNull();
  });
});
