// @vitest-environment jsdom
import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import '@testing-library/jest-dom/vitest';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, cleanup, render, screen } from '@testing-library/react';
import * as glassEngine from '../../src/components/liquid-glass/engine';
import { GlassButton, GlassExpandButton } from '../../src/components/liquid-glass';
import { Input } from '../../src/components/primitives/Input/Input';
import { LiquidGlassProvider } from '../../src/providers/LiquidGlassContext';
import { ThemeProvider } from '../../src/providers/ThemeProvider';

class NoopObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

const originalResizeObserver = globalThis.ResizeObserver;
const originalIntersectionObserver = globalThis.IntersectionObserver;
const originalGetContext = HTMLCanvasElement.prototype.getContext;

beforeAll(() => {
  if (typeof globalThis.ResizeObserver === 'undefined') {
    globalThis.ResizeObserver = NoopObserver as unknown as typeof ResizeObserver;
  }
  if (typeof globalThis.IntersectionObserver === 'undefined') {
    globalThis.IntersectionObserver = NoopObserver as unknown as typeof IntersectionObserver;
  }
  HTMLCanvasElement.prototype.getContext = function mockGetContext(contextId: string) {
    if (contextId === 'webgl2') {
      return { getExtension: () => ({ loseContext: () => {} }) } as unknown as WebGL2RenderingContext;
    }
    if (contextId === '2d') {
      return { clearRect: () => {} } as unknown as CanvasRenderingContext2D;
    }
    return null;
  } as typeof HTMLCanvasElement.prototype.getContext;
});

beforeEach(() => {
  vi.restoreAllMocks();
  vi.spyOn(glassEngine, 'getGlassEngine').mockReturnValue(null);
});

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute('data-webgl');
  document.documentElement.removeAttribute('data-reduced-motion');
});

afterAll(() => {
  globalThis.ResizeObserver = originalResizeObserver;
  globalThis.IntersectionObserver = originalIntersectionObserver;
  HTMLCanvasElement.prototype.getContext = originalGetContext;
});

describe('Performance Mode parity: GlassButton, GlassExpandButton & .uxu-input-box--glass', () => {
  it('renders GlassButton & GlassExpandButton with 0 [data-glass-host], 0 <canvas>, and 0 backdrop-blur in Performance Mode', () => {
    const { container } = render(
      <LiquidGlassProvider active={false}>
        <GlassButton>Kaydet</GlassButton>
        <GlassButton asChild>
          <a href="#docs">Belgeler</a>
        </GlassButton>
        <GlassExpandButton label="Geri Dön" tone="glass" />
      </LiquidGlassProvider>,
    );

    expect(container.querySelectorAll('[data-glass-host]')).toHaveLength(0);
    expect(container.querySelectorAll('canvas')).toHaveLength(0);
    expect(container.querySelectorAll('[data-glass-off]')).toHaveLength(3);

    const btn = screen.getByRole('button', { name: 'Kaydet' });
    expect(btn.className).not.toContain('backdrop-blur');
    expect(btn.className).not.toContain('shadow-sm');
    expect(btn.className).toContain('bg-white');
    expect(btn.className).toContain('dark:bg-neutral-800');

    const link = screen.getByRole('link', { name: 'Belgeler' });
    expect(link).toHaveAttribute('data-glass-off', '');
    expect(link.className).not.toContain('backdrop-blur');

    const expandHost = container.querySelector<HTMLElement>('[aria-label="Geri Dön"]');
    expect(expandHost).toHaveAttribute('data-glass-off', '');
    expect(expandHost?.className).not.toContain('backdrop-blur');
    expect(expandHost?.className).not.toContain('shadow-sm');
  });

  it('preserves full Quality Mode [data-glass-host], <canvas>, and glass classes when active={true}', async () => {
    const { container } = await act(async () =>
      render(
        <LiquidGlassProvider active={true}>
          <GlassButton>Kalite CTA</GlassButton>
          <GlassExpandButton label="Genişlet" tone="glass" />
        </LiquidGlassProvider>,
      ),
    );

    expect(container.querySelectorAll('[data-glass-host]')).toHaveLength(2);
    expect(container.querySelectorAll('canvas')).toHaveLength(2);
    expect(container.querySelectorAll('[data-glass-off]')).toHaveLength(0);

    const btn = screen.getByRole('button', { name: 'Kalite CTA' });
    expect(btn.className).toContain('backdrop-blur-md');
    expect(btn.className).toContain('shadow-sm');
  });

  it('disables backdrop-filter and specular shadow on .uxu-input-box--glass in Performance Mode while keeping Quality Mode intact', async () => {
    const inputCss = readFileSync(resolve(process.cwd(), 'src/styles/uxu/primitive-input-core.css'), 'utf8');
    const selectCss = readFileSync(resolve(process.cwd(), 'src/styles/uxu/primitive-select.css'), 'utf8');

    // Quality Mode base rules remain intact
    expect(inputCss).toMatch(/\.uxu-input-box--glass\s*\{[\s\S]*?backdrop-filter:\s*blur\(var\(--uxu-glass-blur\)\);[\s\S]*?box-shadow:\s*var\(--uxu-specular-inset\);/);
    // Performance Mode disables blur & specular inset cleanly
    expect(inputCss).toMatch(/:root\[data-webgl='false'\]\s+\.uxu-input-box--glass[\s\S]*?backdrop-filter:\s*none;[\s\S]*?box-shadow:\s*none;/);
    expect(inputCss).toContain('[data-glass-off] .uxu-input-box--glass');
    expect(selectCss).toMatch(/:root\[data-webgl='false'\]\s+\.uxu-select-popover[\s\S]*?backdrop-filter:\s*none;/);

    // Live ThemeProvider toggling sets root data-webgl="false" in Performance Mode and "true" in Quality Mode
    const { rerender } = await act(async () =>
      render(
        <ThemeProvider initialPreferences={{ webglEnabled: false, reducedMotion: false }}>
          <Input label="Ara" variant="glass" />
        </ThemeProvider>,
      ),
    );
    expect(document.documentElement.getAttribute('data-webgl')).toBe('false');
    expect(document.querySelector('.uxu-input-box--glass')).toBeTruthy();

    await act(async () => {
      rerender(
        <ThemeProvider initialPreferences={{ webglEnabled: true, reducedMotion: false }}>
          <Input label="Ara" variant="glass" />
        </ThemeProvider>,
      );
    });
    expect(document.querySelector('.uxu-input-box--glass')).toBeTruthy();
  });
});
