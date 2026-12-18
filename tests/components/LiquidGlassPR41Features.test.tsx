// @vitest-environment jsdom
import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  GlassPopover,
  GlassPopoverTrigger,
  GlassPopoverContent,
  GlassTabs,
  GlassRefractionStage,
  GlassRefractionGlow,
  GLASS_TONE_COLORS,
} from '../../src/components/liquid-glass';
import { lightSurfaceShadowScale } from '../../src/components/liquid-glass/glass-shadow';

describe('Liquid Glass PR #41 features', () => {
  it('renders GlassPopover trigger without letter-by-letter spelling when hideTrigger={false}', () => {
    const { container } = render(
      <GlassPopover hideTrigger={false}>
        <GlassPopoverTrigger>Open Filters</GlassPopoverTrigger>
        <GlassPopoverContent>Filter Body</GlassPopoverContent>
      </GlassPopover>,
    );

    const trigger = screen.getByRole('button', { name: 'Open Filters' });
    expect(trigger).toBeTruthy();
    expect(container.querySelectorAll('[data-glass-char]').length).toBe(0);
  });

  it('splits GlassPopover trigger label into [data-glass-char] spans when hideTrigger defaults to true', () => {
    const { container } = render(
      <GlassPopover>
        <GlassPopoverTrigger>Open</GlassPopoverTrigger>
        <GlassPopoverContent>Body</GlassPopoverContent>
      </GlassPopover>,
    );

    expect(container.querySelectorAll('[data-glass-char]').length).toBe(4);
  });

  it('renders GlassTabs with appearance="glass" and activeTone="violet" cleanly without inline padding', () => {
    const { container } = render(
      <GlassTabs
        appearance="glass"
        activeTone="violet"
        value="overview"
        onValueChange={() => {}}
        options={[
          { value: 'overview', label: 'Overview' },
          { value: 'billing', label: 'Billing' },
        ]}
      />,
    );

    const host = container.querySelector('[data-glass-host]') as HTMLElement | null;
    expect(host).toBeTruthy();
    expect(host?.style.padding).toBe('');
    expect(host?.className).toContain('backdrop-blur-md');

    const activeHighlight = container.querySelector('[data-glass-highlight]') as HTMLElement | null;
    expect(activeHighlight).toBeTruthy();
    expect(activeHighlight?.className).toContain('bg-[#5B46E8]');
  });

  it('renders GlassRefractionStage and GlassRefractionGlow and handles empty colours safely', () => {
    const { container } = render(
      <GlassRefractionStage colours={[]}>
        <GlassRefractionGlow variant="right" />
        <span>Refraction Content</span>
      </GlassRefractionStage>,
    );

    expect(screen.getByText('Refraction Content')).toBeTruthy();
    expect(container.querySelectorAll('[data-glass-marquee]').length).toBe(0);
    expect(GLASS_TONE_COLORS.brand).toBe('#bf5af2');
  });

  it('scales shadows lighter for light surfaces and full strength for dark surfaces', () => {
    const light = lightSurfaceShadowScale([0.96, 0.96, 0.98]);
    const dark = lightSurfaceShadowScale([0.07, 0.08, 0.09]);

    expect(light).toEqual({ shadow: 0.32, softness: 0.72, offset: 0.68 });
    expect(dark).toEqual({ shadow: 1, softness: 1, offset: 1 });
  });
});
