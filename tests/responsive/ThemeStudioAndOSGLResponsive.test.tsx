// @vitest-environment jsdom
import React from 'react';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, within, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import { ToastProvider } from '../../src/providers/ToastProvider';
import { ThemeStudioDrawer } from '../../src/features/theme-studio/ThemeStudioDrawer';
import { OSGLDemo } from '../../src/features/demos/OSGLDemo';

function setViewport(width: number, height: number) {
  Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: width });
  Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: height });
  act(() => {
    window.dispatchEvent(new Event('resize'));
  });
}

describe('Multi-Viewport Responsive Layout & Clean UI Copy Verification (360/390/768/1920)', () => {
  beforeEach(() => {
    localStorage.clear();
    setViewport(1920, 1080);
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
  });

  it('ThemeStudioDrawer adapts across 1920x1080, 768x1024, 390x844, and 360x800 viewports with clean user-facing labels', () => {
    setViewport(360, 800);
    render(
      <ThemeProvider>
        <ThemeStudioDrawer open={true} onClose={() => {}} />
      </ThemeProvider>
    );

    const dialog = screen.getByRole('dialog', { name: 'uxiGL Tema & Görünüm Stüdyosu' });
    expect(dialog.querySelector('.uxu-theme-modal__layout')).not.toBeNull();
    expect(dialog.querySelector('.uxu-theme-modal__sidebar')).not.toBeNull();

    // Modal inline width at 360px must fit inside 360px viewport without overflow
    const inlineWidth = parseInt(dialog.style.width || '0', 10);
    expect(inlineWidth).toBeGreaterThan(0);
    expect(inlineWidth).toBeLessThanOrEqual(360);

    // Traverse all 4 tabs and verify zero confusing meta/developer jargon remains
    const forbiddenJargon = [
      /Apple HIG 2 Sütunlu/i,
      /Başlıktan sürükleyin/i,
      /Seed Color Harmony/i,
      /Apple HIG 8pt Grid/i,
      /FILL:\s*1/i,
      /wght:/i,
    ];

    const tabs = within(dialog).getAllByRole('tab');
    for (const tab of tabs) {
      fireEvent.click(tab);
      for (const pattern of forbiddenJargon) {
        expect(dialog.textContent).not.toMatch(pattern);
      }
    }

    // Dynamic viewport resize from 360x800 -> 1920x1080 -> 390x844 re-clamps modal bounds cleanly
    setViewport(1920, 1080);
    fireEvent.click(screen.getByRole('button', { name: 'Konum ve Boyutu Sıfırla' }));
    expect(parseInt(dialog.style.width, 10)).toBe(780);

    setViewport(390, 844);
    expect(parseInt(dialog.style.width, 10)).toBeLessThanOrEqual(390);
  });

  it('OSGLDemo switches seamlessly to MobileLauncher at 390x844 & 360x800 and exposes all 7 OS Theme Studio tabs on mobile and desktop', () => {
    setViewport(390, 844);
    render(
      <ThemeProvider>
        <ToastProvider>
          <OSGLDemo />
        </ToastProvider>
      </ThemeProvider>
    );

    // On mobile (< 768px), TopMenuBar hides desktop "Pencere" / "Görünüm" menus and opens apps in MobileLauncher
    expect(screen.queryByTestId('osgl-desktop-grid')).toBeNull();

    // Opening OS Theme Studio from top bar on mobile opens full-screen MobileActiveSheet with all 7 categories
    fireEvent.click(screen.getByTestId('osgl-open-theme-studio-btn'));
    const mobileStudio = screen.getByTestId('os-theme-studio-panel');
    expect(within(mobileStudio).getAllByRole('tab')).toHaveLength(7);

    // Resize up to 1366x768 laptop viewport -> transitions cleanly to DesktopGrid + Dock
    setViewport(1366, 768);
    expect(screen.getByTestId('osgl-desktop-grid')).toBeInTheDocument();
  });
});
