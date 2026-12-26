// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { useDemoSeo, resolveDemoSeo } from '../../src/features/demos/seo/useDemoSeo';
import { getDemoRegistryItem } from '../../src/features/demos/demoRegistry';
import type { DemoRegistryItem } from '../../src/features/demos/demoRegistry';

const SeoHarness: React.FC<{ demo?: DemoRegistryItem }> = ({ demo }) => {
  useDemoSeo(demo);
  return null;
};

describe('useDemoSeo (GEO & SEO for all demos)', () => {
  it('resolves AgentMan canonical URL, OG image, and Schema.org SoftwareApplication JSON-LD', () => {
    const demo = getDemoRegistryItem('demo-agora');
    expect(demo).toBeDefined();

    const seo = resolveDemoSeo(demo!);
    expect(seo.title).toContain('AgentMan');
    expect(seo.description).toContain('AgentMan');
    expect(seo.canonicalUrl).toBe('https://uxigl.truncgil.com/demos/agentman');
    expect(seo.imageUrl).toBe('https://uxigl.truncgil.com/demos/agoragl-dark.jpg');
    expect(seo.jsonLd['@type']).toBe('SoftwareApplication');
    expect(seo.jsonLd.name).toBe('AgentMan');
  });

  it('injects and cleans up managed head tags on mount and unmount', () => {
    const prevTitle = document.title;
    const demo = getDemoRegistryItem('demo-agora');

    const { unmount } = render(<SeoHarness demo={demo} />);
    expect(document.title).toContain('AgentMan');
    expect(
      document.head.querySelector('meta[name="description"][data-uxigl-seo="true"]'),
    ).toHaveAttribute('content', demo!.commandSubtitle);
    expect(
      document.head.querySelector('link[rel="canonical"][data-uxigl-seo="true"]'),
    ).toHaveAttribute('href', 'https://uxigl.truncgil.com/demos/agentman');
    expect(document.getElementById('uxigl-demo-json-ld')).not.toBeNull();

    unmount();
    expect(document.title).toBe(prevTitle);
    expect(document.getElementById('uxigl-demo-json-ld')).toBeNull();
  });
});
