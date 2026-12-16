// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DocsI18nProvider } from '../../../src/features/docs/i18n';
import { ThemingDesignTypesSection } from '../../../src/features/docs/sections/ThemingDesignTypesSection';
import { ThemeProvider } from '../../../src/providers/ThemeProvider';

const EXPECTED_ANCHOR_IDS = [
  'doc-sec-design-types',
  'doc-sec-theme-selection',
  'doc-sec-theme-settings',
] as const;

function resetEnvironment(): void {
  localStorage.clear();
  document.documentElement.lang = '';
  window.history.replaceState({}, '', '/docs/theming-tokens');
}

describe('ThemingDesignTypesSection — modular cards & WAI-ARIA controls', () => {
  beforeEach(() => {
    resetEnvironment();
  });

  afterEach(() => {
    cleanup();
    resetEnvironment();
  });

  it('renders all 3 section anchors in both TR and EN via DocsI18nProvider', () => {
    const { container, unmount } = render(
      <ThemeProvider>
        <DocsI18nProvider initialLocale="tr">
          <ThemingDesignTypesSection />
        </DocsI18nProvider>
      </ThemeProvider>
    );

    for (const id of EXPECTED_ANCHOR_IDS) {
      expect(container.querySelector(`#${id}`)).toBeInTheDocument();
    }
    expect(
      screen.getByText('3 Tasarım Türü & Bileşen Yüzey Varyantları')
    ).toBeInTheDocument();
    unmount();

    const enRender = render(
      <ThemeProvider>
        <DocsI18nProvider initialLocale="en">
          <ThemingDesignTypesSection />
        </DocsI18nProvider>
      </ThemeProvider>
    );

    for (const id of EXPECTED_ANCHOR_IDS) {
      expect(enRender.container.querySelector(`#${id}`)).toBeInTheDocument();
    }
    expect(
      screen.getByText('3 Design Types & Surface Variants')
    ).toBeInTheDocument();
  });

  it('exposes aria-pressed on seed palettes and updates active palette on click', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <ThemeProvider>
        <DocsI18nProvider initialLocale="en">
          <ThemingDesignTypesSection />
        </DocsI18nProvider>
      </ThemeProvider>
    );

    const paletteButtons = Array.from(
      container.querySelectorAll<HTMLButtonElement>('.uxu-palette-card')
    );
    expect(paletteButtons.length).toBeGreaterThanOrEqual(2);

    const initialPressed = paletteButtons.find(
      (btn) => btn.getAttribute('aria-pressed') === 'true'
    );
    const targetPalette = paletteButtons.find(
      (btn) => btn.getAttribute('aria-pressed') === 'false'
    );
    expect(initialPressed).toBeDefined();
    expect(targetPalette).toBeDefined();

    await user.click(targetPalette!);
    expect(targetPalette).toHaveAttribute('aria-pressed', 'true');
    expect(initialPressed).toHaveAttribute('aria-pressed', 'false');
  });

  it('exposes descriptive aria-label and aria-pressed on custom HEX swatches', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DocsI18nProvider initialLocale="en">
          <ThemingDesignTypesSection />
        </DocsI18nProvider>
      </ThemeProvider>
    );

    const swatch = screen.getByRole('button', {
      name: /Custom brand color #10B981/i,
    });
    expect(swatch).toHaveAttribute('aria-pressed', 'false');

    await user.click(swatch);
    expect(swatch).toHaveAttribute('aria-pressed', 'true');
  });

  it('exposes an accessible name on the WebGL shader preset SegmentedControl', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DocsI18nProvider initialLocale="en">
          <ThemingDesignTypesSection />
        </DocsI18nProvider>
      </ThemeProvider>
    );

    const webglSwitch = screen.getByRole('switch', {
      name: /WebGL Spatial Shader/i,
    });
    await user.click(webglSwitch);

    const presetControl = screen.getByRole('tablist', {
      name: /WebGL Shader Preset/i,
    });
    expect(presetControl).toBeInTheDocument();
  });
});
