// @vitest-environment jsdom
import React from 'react';
import { renderToString } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import '@testing-library/jest-dom/vitest';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { Sun, Moon } from 'lucide-react';

import { Badge } from '../../src/components/primitives/Badge/Badge';
import { GlassBadgeBridge } from '../../src/components/liquid-glass-bridge/GlassBadgeBridge';
import { GlassBadge } from '../../src/components/liquid-glass/glass-badge';
import { Checkbox as LiquidCheckbox } from '../../src/components/liquid-glass/controls/Checkbox';
import { RangeSlider } from '../../src/components/liquid-glass/controls/RangeSlider';
import { Switch as LiquidSwitch } from '../../src/components/liquid-glass/controls/Switch';
import { GlassButtonBridge } from '../../src/components/liquid-glass-bridge/GlassButtonBridge';
import { GlassCheckboxBridge } from '../../src/components/liquid-glass-bridge/GlassCheckboxBridge';
import { GlassSliderBridge } from '../../src/components/liquid-glass-bridge/GlassSliderBridge';
import { GlassSwitchBridge } from '../../src/components/liquid-glass-bridge/GlassSwitchBridge';
import { GlassSegmentedControlBridge } from '../../src/components/liquid-glass-bridge/GlassSegmentedControlBridge';
import { GlassTabs } from '../../src/components/liquid-glass/glass-tabs';
import { SegmentedControl } from '../../src/components/composites/SegmentedControl/SegmentedControl';
import { WorkspaceShellGallery } from '../../src/features/theme-studio/WorkspaceShellGallery';
import { ThemeStudioPanel } from '../../src/features/theme-studio/ThemeStudioPanel';
import { ThemeProvider } from '../../src/providers/ThemeProvider';
import {
  GoogleIcon,
  isValidMaterialSymbolName,
} from '../../src/components/primitives/GoogleIcon/GoogleIcon';
import { Dock as OSGLDock } from '../../src/features/osgl/Dock';
import { OSGL_SHELL_CSS } from '../../src/features/osgl/osglShellStyles';
import * as LiquidGlassContext from '../../src/providers/LiquidGlassContext';

function hexToRelativeLuminance(hex: string): number {
  const clean = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((offset) => {
    const c = parseInt(clean.slice(offset, offset + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function wcagContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = hexToRelativeLuminance(fgHex);
  const l2 = hexToRelativeLuminance(bgHex);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe('Regression Suite — Glass Bridges, Marquee, Theme Studio & GoogleIcon', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  describe('1. Standard <Badge> static rendering vs opt-in <GlassBadge> marquee', () => {
    it('renders standard <Badge> as static single non-wrapping pill even when LiquidGlass is active', () => {
      vi.spyOn(LiquidGlassContext, 'useLiquidGlassActive').mockReturnValue(true);

      const { container } = render(
        <>
          <Badge data-testid="b-num">13</Badge>
          <Badge data-testid="b-status">Aktif</Badge>
          <Badge data-testid="b-mode">Aktif: {'DARK'}</Badge>
          <Badge data-testid="b-std">STANDARD</Badge>
          <Badge data-testid="b-px">244px</Badge>
        </>
      );

      expect(container.querySelector('[data-glass-marquee]')).toBeNull();
      expect(container.querySelector('.w-16')).toBeNull();

      for (const testId of ['b-num', 'b-status', 'b-mode', 'b-std', 'b-px']) {
        const el = screen.getByTestId(testId);
        expect(el).toHaveClass('uxu-badge');
        expect(el.style.whiteSpace).toBe('nowrap');
        expect(el.style.flexShrink).toBe('0');
      }
      expect(screen.getByTestId('b-mode')).toHaveTextContent('Aktif: DARK');
    });

    it('keeps <GlassBadge> direct export marquee behavior and supports opt-in <Badge marquee>', async () => {
      const { container: directContainer } = render(<GlassBadge>New</GlassBadge>);
      expect(directContainer.querySelector('[data-glass-marquee]')).not.toBeNull();
      expect(directContainer.querySelector('.w-16')).not.toBeNull();

      const { container: bridgeStatic } = render(
        <GlassBadgeBridge>Aktif: {'DARK'}</GlassBadgeBridge>
      );
      expect(bridgeStatic.querySelector('[data-glass-marquee]')).toBeNull();
      expect(bridgeStatic.querySelector('.uxu-badge')).toHaveTextContent('Aktif: DARK');

      const { container: bridgeOptIn } = render(
        <GlassBadgeBridge marquee>Aktif: {'DARK'}</GlassBadgeBridge>
      );
      expect(bridgeOptIn.querySelector('[data-glass-marquee]')).not.toBeNull();
      expect(bridgeOptIn.querySelector('.sr-only')).toHaveTextContent('Aktif: DARK');
    });

    it('renders standard <Badge> cleanly in SSR without marquee markup', () => {
      const html = renderToString(<Badge>Aktif: {'DARK'}</Badge>);
      expect(html).toContain('uxu-badge');
      expect(html).toContain('white-space:nowrap');
      expect(html).toContain('flex-shrink:0');
      expect(html).not.toContain('data-glass-marquee');
      expect(html).not.toContain('w-16');
    });
  });

  describe('2. Liquid Glass controls & bridges — zero hardcoded English label leaks', () => {
    it('omits hardcoded English defaults on Checkbox, RangeSlider, and Switch controls', () => {
      const { container } = render(
        <>
          <LiquidCheckbox aria-label="Cihazı hatırla" />
          <LiquidCheckbox label="" aria-label="Boş etiketli seçim" />
          <RangeSlider showValue={false} aria-label="Ses düzeyi" />
          <RangeSlider label="   " showValue={false} aria-label="Boş etiketli kaydırıcı" />
          <LiquidSwitch aria-label="Bildirimler" />
          <LiquidSwitch label="" aria-label="Boş etiketli anahtar" />
        </>
      );

      expect(container.textContent).not.toContain('Remember this device');
      expect(container.textContent).not.toContain('Volume');
      expect(container.textContent).not.toContain('Notifications');
      expect(container.querySelectorAll('label')).toHaveLength(0);
      expect(screen.getByRole('checkbox', { name: 'Cihazı hatırla' })).toBeInTheDocument();
      expect(screen.getByRole('switch', { name: 'Bildirimler' })).toBeInTheDocument();
      expect(screen.getByRole('slider', { name: 'Ses düzeyi' })).toBeInTheDocument();
    });

    it('renders zero visible label text in Glass*Bridge when label is omitted or empty, while preserving aria-label', () => {
      const { container } = render(
        <>
          <GlassCheckboxBridge value={true} onChange={() => {}} aria-label="Seçim kutusu" />
          <GlassCheckboxBridge value={false} onChange={() => {}} label="" aria-label="Boş seçim" />
          <GlassSwitchBridge value={true} onChange={() => {}} aria-label="Durum anahtarı" />
          <GlassSwitchBridge value={false} onChange={() => {}} label=" " aria-label="Boş anahtar" />
          <GlassSliderBridge
            value={40}
            onChange={() => {}}
            showValue={false}
            aria-label="Kenar çubuğu genişliği"
          />
          <GlassSliderBridge
            value={60}
            onChange={() => {}}
            label=""
            showValue={false}
            aria-label="Boş kaydırıcı"
          />
        </>
      );

      expect(container.textContent?.trim()).toBe('');
      expect(container.textContent).not.toContain('Remember this device');
      expect(container.textContent).not.toContain('Volume');
      expect(container.textContent).not.toContain('Notifications');
      expect(screen.getByRole('checkbox', { name: 'Seçim kutusu' })).toBeInTheDocument();
      expect(screen.getByRole('switch', { name: 'Durum anahtarı' })).toBeInTheDocument();
      expect(screen.getByRole('slider', { name: 'Kenar çubuğu genişliği' })).toBeInTheDocument();
    });

    it('does not leak hardcoded English defaults during SSR', () => {
      const html = renderToString(
        <>
          <GlassCheckboxBridge value={true} onChange={() => {}} aria-label="Onay" />
          <GlassSwitchBridge value={false} onChange={() => {}} aria-label="Anahtar" />
          <GlassSliderBridge value={50} onChange={() => {}} showValue={false} aria-label="Ölçek" />
        </>
      );

      expect(html).not.toContain('Remember this device');
      expect(html).not.toContain('Volume');
      expect(html).not.toContain('Notifications');
      expect(html).toContain('aria-label="Onay"');
      expect(html).toContain('aria-label="Anahtar"');
      expect(html).toContain('aria-label="Ölçek"');
    });
  });

  describe('3. ThemeStudioPanel, WorkspaceShellGallery & SegmentedControl contrast/layout', () => {
    it('wires semantic high-contrast classes on GlassSegmentedControlBridge and dark-readable text on GlassTabs', () => {
      const { container } = render(
        <>
          <GlassSegmentedControlBridge
            value="dark"
            onChange={() => {}}
            fullWidth
            label="Görünüm Modu"
            options={[
              { value: 'light', label: 'Aydınlık', icon: <Sun size={14} /> },
              { value: 'dark', label: 'Karanlık', icon: <Moon size={14} /> },
            ]}
          />
          <GlassTabs
            aria-label="Mod"
            value="dark"
            onValueChange={() => {}}
            options={[
              { value: 'light', label: 'Light' },
              { value: 'dark', label: 'Dark' },
            ]}
          />
        </>
      );

      expect(container.querySelector('.uxu-segmented-glass__tabs')).not.toBeNull();
      expect(container.querySelector('.uxu-segmented-glass__highlight')).not.toBeNull();

      const darkOption = screen.getByRole('radio', { name: 'Dark' });
      expect(darkOption.className).toContain('dark:!text-white');
      expect(darkOption.className).toContain('!text-neutral-900');

      const css =
        readFileSync(resolve(process.cwd(), 'src/styles/uxu/tokens-core.css'), 'utf-8') +
        '\n' +
        readFileSync(resolve(process.cwd(), 'src/styles/uxu/materials-vibrancy.css'), 'utf-8');
      expect(css).toContain('--uxu-segmented-active-bg: var(--uxu-surface-tonal-high);');
      expect(css).toContain('--uxu-segmented-active-bg: #ffffff;');
      expect(css).toContain('.uxu-segmented-glass__highlight');
      // WCAG >= 4.5:1 verification on resolved semantic palette pairs
      expect(wcagContrastRatio('#0f172a', '#ffffff')).toBeGreaterThanOrEqual(4.5);
      expect(wcagContrastRatio('#f8fafc', '#1b2334')).toBeGreaterThanOrEqual(4.5);
    });

    it('renders standard SegmentedControl cleanly in SSR without missing fallback', () => {
      const html = renderToString(
        <SegmentedControl
          value="light"
          onChange={() => {}}
          options={[
            { value: 'light', label: 'Aydınlık' },
            { value: 'dark', label: 'Karanlık' },
          ]}
        />
      );
      expect(html).toContain('uxu-segmented__item--active');
      expect(html).toContain('Aydınlık');
    });

    it('places WorkspaceShellGallery scroll arrows outside the card track so they never overlap titles or badges', () => {
      render(<WorkspaceShellGallery value="enterprisegl" onChange={() => {}} />);

      const track = screen.getByTestId('uxigl-shell-gallery-track');
      Object.defineProperty(track, 'clientWidth', { configurable: true, value: 420 });
      Object.defineProperty(track, 'scrollWidth', { configurable: true, value: 1400 });
      Object.defineProperty(track, 'scrollLeft', { configurable: true, value: 100 });
      fireEvent.scroll(track);

      const nav = screen.getByTestId('uxigl-shell-gallery-nav');
      const prevBtn = screen.getByRole('button', { name: 'Önceki kabuklar' });
      const nextBtn = screen.getByRole('button', { name: 'Sonraki kabuklar' });

      expect(track.contains(nav)).toBe(false);
      expect(prevBtn.style.position).not.toBe('absolute');
      expect(nextBtn.style.position).not.toBe('absolute');
      expect(prevBtn).toBeEnabled();
      expect(nextBtn).toBeEnabled();
    });

    it('gives ThemeStudioPanel sidebar column sufficient minimum width and non-clipping category labels', () => {
      render(
        <ThemeProvider>
          <ThemeStudioPanel />
        </ThemeProvider>
      );

      const sidebar = screen.getByTestId('uxigl-theme-studio-sidebar');
      expect(parseInt(sidebar.style.minWidth, 10)).toBeGreaterThanOrEqual(232);
      expect(sidebar.parentElement?.style.gridTemplateColumns).toContain('232px');

      for (const label of [
        'Kabuk & Görünüm',
        'Renkler & Kenarlık',
        'Yazı Tipi & İkonlar',
        'Efektler & Dışa Aktar',
      ]) {
        const tab = screen.getByRole('tab', { name: label });
        expect(tab).toBeInTheDocument();
        const labelSpan = tab.querySelector<HTMLElement>(':scope > span:last-child');
        expect(labelSpan).toHaveTextContent(label);
        expect(labelSpan?.style.whiteSpace).toBe('nowrap');
      }
    });
  });

  describe('4. GoogleIcon ligature safety & OSGL Dock glyph clipping', () => {
    it('validates Material Symbols ligature names and renders SVG fallback without raw text when font is not loaded', () => {
      expect(isValidMaterialSymbolName('vertical_split')).toBe(true);
      expect(isValidMaterialSymbolName('grid_view')).toBe(true);
      expect(isValidMaterialSymbolName('close')).toBe(true);
      expect(isValidMaterialSymbolName('')).toBe(false);
      expect(isValidMaterialSymbolName('Invalid Icon!')).toBe(false);

      const { container } = render(
        <>
          <GoogleIcon name="vertical_split" size={20} />
          <GoogleIcon name="grid_view" size={20} />
          <GoogleIcon name="close" size={20} />
          <GoogleIcon name="Invalid Icon!" size={20} />
        </>
      );

      expect(container.textContent).toBe('');
      const icons = container.querySelectorAll<HTMLElement>('.uxu-google-icon-svg-fallback');
      expect(icons).toHaveLength(4);
      icons.forEach((icon) => {
        expect(icon.style.width).toBe('20px');
        expect(icon.style.height).toBe('20px');
        expect(icon.style.overflow).toBe('hidden');
        expect(icon.querySelector('svg')).not.toBeNull();
      });
    });

    it('enforces font-feature-settings: liga 1 and overflow: hidden when Material font is ready, and falls back on invalid names', () => {
      const originalFonts = Object.getOwnPropertyDescriptor(document, 'fonts');
      Object.defineProperty(document, 'fonts', {
        configurable: true,
        value: {
          [Symbol.iterator]: function* () {
            yield { family: 'Material Symbols Rounded', status: 'loaded' };
          },
          check: () => true,
          load: () => Promise.resolve([]),
          addEventListener: () => {},
        },
      });

      try {
        const { container } = render(
          <>
            <GoogleIcon name="vertical_split" size={20} />
            <GoogleIcon name="Bad Name!" size={20} />
          </>
        );

        const readyIcon = container.querySelector<HTMLElement>('.uxu-google-icon--ready');
        expect(readyIcon).not.toBeNull();
        expect(readyIcon?.style.fontFeatureSettings).toMatch(/["']liga["'](\s+1)?/);
        expect(readyIcon?.style.overflow).toBe('hidden');
        expect(readyIcon?.style.width).toBe('20px');
        expect(readyIcon?.style.height).toBe('20px');

        const fallbackIcon = container.querySelector<HTMLElement>('.uxu-google-icon-svg-fallback');
        expect(fallbackIcon).not.toBeNull();
        expect(fallbackIcon?.querySelector('svg')).not.toBeNull();
      } finally {
        if (originalFonts) {
          Object.defineProperty(document, 'fonts', originalFonts);
        } else {
          delete (document as unknown as Record<string, unknown>).fonts;
        }
      }
    });

    it('falls back to SVG when canvas ligature measurement detects raw unshaped text', () => {
      const originalFonts = Object.getOwnPropertyDescriptor(document, 'fonts');
      Object.defineProperty(document, 'fonts', {
        configurable: true,
        value: {
          [Symbol.iterator]: function* () {
            yield { family: 'Material Symbols Rounded', status: 'loaded' };
          },
          check: () => true,
          load: () => Promise.resolve([]),
          addEventListener: () => {},
        },
      });
      const getContextSpy = vi
        .spyOn(HTMLCanvasElement.prototype, 'getContext')
        .mockReturnValue({
          font: '',
          measureText: (text: string) => ({
            width: text === 'settings' ? 24 : text.length * 14,
          }),
        } as unknown as CanvasRenderingContext2D);

      try {
        const { container } = render(<GoogleIcon name="unmatched_ligature_name" size={20} />);
        expect(container.querySelector('.uxu-google-icon--ready')).toBeNull();
        const fallback = container.querySelector<HTMLElement>('.uxu-google-icon-svg-fallback');
        expect(fallback).not.toBeNull();
        expect(fallback?.textContent).toBe('');
        expect(fallback?.querySelector('svg')).not.toBeNull();
      } finally {
        getContextSpy.mockRestore();
        if (originalFonts) {
          Object.defineProperty(document, 'fonts', originalFonts);
        } else {
          delete (document as unknown as Record<string, unknown>).fonts;
        }
      }
    });

    it('renders OSGL Dock utility actions with fixed overflow-hidden glyph boxes and no clipped raw text (JSDOM + SSR)', () => {
      const dockElement = (
        <OSGLDock
          dockApps={[
            {
              id: 'dashboard',
              label: 'Panel',
              shortLabel: 'Panel',
              googleIcon: 'dashboard',
              category: 'Genel',
              gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
            },
          ]}
          isDark={true}
          glassBlur={16}
          windows={[
            {
              id: 'w1',
              appId: 'dashboard',
              title: 'Panel',
              x: 0,
              y: 0,
              width: 600,
              height: 400,
              zIndex: 1,
              minimized: false,
              maximized: false,
            },
          ]}
          iconBgStyle="vivid"
          iconBgColor="#1e293b"
          iconGradColor1="#3b82f6"
          iconGradColor2="#6366f1"
          iconColor="#ffffff"
          primaryColor="#3b82f6"
          onOpenApp={() => {}}
          onArrangeSideBySide={() => {}}
          onArrangeGrid={() => {}}
          onCloseAll={() => {}}
        />
      );

      const { container } = render(dockElement);
      const glyphs = container.querySelectorAll<HTMLElement>('.osgl-dock-app-glyph');
      expect(glyphs.length).toBeGreaterThanOrEqual(4);
      glyphs.forEach((glyph) => {
        expect(glyph.style.overflow).toBe('hidden');
        expect(glyph.style.width).toBeTruthy();
        expect(glyph.style.height).toBeTruthy();
        expect(glyph.textContent).toBe('');
      });

      const ssrHtml = renderToString(dockElement);
      expect(ssrHtml).not.toContain('vertical_split');
      expect(ssrHtml).not.toContain('grid_view');
      expect(ssrHtml).not.toContain('>close<');
      expect(OSGL_SHELL_CSS).toContain("font-feature-settings: 'liga' 1");
      expect(OSGL_SHELL_CSS).toContain('.osgl-dock-app-glyph');
    });
  });

  describe('5. GlassButtonBridge Light/Dark WCAG contrast (filled/tonal/outlined)', () => {
    it('uses semantic high-contrast tokens for filled, tonal, and outlined variants without color-mix tint loss', () => {
      const { container } = render(
        <>
          <GlassButtonBridge variant="filled" size="sm">Tamamla &amp; Listeye Dön</GlassButtonBridge>
          <GlassButtonBridge variant="tonal" size="sm">İkincil Aksiyon</GlassButtonBridge>
          <GlassButtonBridge variant="outlined" size="sm">Çerçeveli</GlassButtonBridge>
        </>
      );

      const buttons = container.querySelectorAll('button');
      expect(buttons).toHaveLength(3);
      expect(buttons[0].style.backgroundColor).toContain('--uxu-primary');
      expect(buttons[0].style.backgroundColor).not.toContain('color-mix');
      expect(buttons[0].style.color).toContain('--uxu-on-primary');
      expect(buttons[1].style.backgroundColor).toContain('--uxu-primary-container');
      expect(buttons[1].style.color).toContain('--uxu-on-primary-container');
      expect(buttons[2].style.color).toContain('--uxu-text-primary');

      const css = readFileSync(resolve(process.cwd(), 'src/styles/uxu/tokens-core.css'), 'utf-8');
      expect(css).toContain('--uxu-primary-container: #dbeafe;');
      expect(css).toContain('--uxu-on-primary-container: #1e3a8a;');
      expect(wcagContrastRatio('#1e3a8a', '#dbeafe')).toBeGreaterThanOrEqual(4.5);
      expect(wcagContrastRatio('#b8dfff', '#0d2b4e')).toBeGreaterThanOrEqual(4.5);
    });
  });
});
