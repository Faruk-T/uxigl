// @vitest-environment jsdom
import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { ThemeProvider } from '../src/providers/ThemeProvider';
import { ToastProvider } from '../src/providers/ToastProvider';
import { TopHeader } from '../src/components/composites/TopHeader/TopHeader';
import { ThemeStudioDrawer } from '../src/features/theme-studio/ThemeStudioDrawer';

const readText = (relPath: string) =>
  readFileSync(resolve(process.cwd(), relPath), 'utf-8');

describe('Mobile Studio, TopHeader, ThemeStudio & Demo responsiveness', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('TopHeader renders a single Dark/Light toggle button and hides kbd shortcut on mobile', () => {
    const { container } = render(
      <ThemeProvider>
        <ToastProvider>
          <TopHeader
            breadcrumbs={[{ id: 'home', label: 'Ana Sayfa' }]}
            onOpenMobileMenu={() => {}}
            onOpenCommandPalette={() => {}}
            onOpenThemeStudio={() => {}}
          />
        </ToastProvider>
      </ThemeProvider>
    );

    const modeToggles = container.querySelectorAll(
      'button[aria-label*="Karanlık"], button[aria-label*="Dark"]'
    );
    expect(modeToggles.length).toBe(1);

    const kbd = container.querySelector('.uxu-spotlight-trigger__kbd');
    expect(kbd).toHaveClass('uxu-hide-mobile');
  });

  it('ThemeStudioDrawer switches to horizontal tabs layout on compact mobile viewports', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes('max-width: 768px'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      render(
        <ThemeProvider>
          <ThemeStudioDrawer open={true} onClose={() => {}} />
        </ThemeProvider>
      );

      const tablist = screen.getByTestId('uxigl-theme-studio-sidebar');
      expect(tablist).toHaveAttribute('aria-orientation', 'horizontal');
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('responsive-breakpoints.css preserves floating header clearance on mobile viewport', () => {
    const css = readText('src/styles/uxu/responsive-breakpoints.css');
    expect(css).toContain('padding: 72px 12px 24px 12px;');
    expect(css).toContain('.uxu-hide-xs');
  });

  it('theme-studio-drawer.css avoids 100vw on mobile modal', () => {
    const css = readText('src/styles/uxu/theme-studio-drawer.css');
    expect(css).not.toContain('100vw');
    expect(css).toContain('100dvh');
  });

  it('Showcase and Demo views do not keep rigid overflow minmax(420px/340px) grids', () => {
    const adlume = readText('src/features/demos/AdlumeGLDemo.tsx');
    const ppro = readText('src/features/demos/ProjectProGLDemo.tsx');
    const invoice = readText('src/features/showcase/pages/InvoicePage.tsx');
    const login = readText('src/features/showcase/pages/LoginPage.tsx');

    expect(adlume).not.toContain('minmax(420px, 1fr)');
    expect(adlume).toContain('.adlume-sales-card');
    expect(ppro).toContain('.ppro-shell');
    expect(invoice).not.toContain('minmax(340px, 1fr)');
    expect(login).not.toContain('minmax(340px, 1fr)');
  });
});
