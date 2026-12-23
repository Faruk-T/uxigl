// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { FloatingWindows as CoreFloatingWindows } from '../../src/features/osgl/FloatingWindows';
import { FloatingWindows as DemoFloatingWindows } from '../../src/features/demos/osgl/FloatingWindows';
import { DesktopWidgetsHost } from '../../src/features/osgl/DesktopWidgetsHost';
import { createWidgetBaseTheme } from '../../src/features/demos/osgl/widgets/renderWidgetCard';
import { computeDesktopAppearance as computeDemoDesktopAppearance } from '../../src/features/demos/osgl/useDesktopPersistence';
import { ENTERPRISE_APPS } from '../../src/features/demos/osgl/types';
import type { FloatingWindowState, OSDesktopWidgetDefinition, OSWorkspaceApp } from '../../src/features/osgl/types';

const PALETTE_TOKENS = {
  primary: '#2563eb',
  bgElevated: 'rgb(15, 23, 42)',
  borderStrong: 'rgba(148, 163, 184, 0.35)',
  borderSubtle: 'rgba(148, 163, 184, 0.18)',
  surfaceTonal: 'rgba(148, 163, 184, 0.08)',
  textPrimary: '#f8fafc',
};

const CORE_APPS: OSWorkspaceApp[] = [
  {
    id: 'crm',
    label: 'CRM',
    shortLabel: 'CRM',
    googleIcon: 'groups',
    gradient: 'linear-gradient(135deg,#2563eb,#1d4ed8)',
    category: 'Sales',
    defaultSize: { width: 800, height: 540 },
  },
];

const CORE_WINDOWS: FloatingWindowState[] = [
  {
    id: 'win-crm',
    appId: 'crm',
    x: 40,
    y: 40,
    width: 800,
    height: 540,
    zIndex: 20,
    minimized: false,
    maximized: false,
  },
];

describe('OSGL main floating windows stay opaque', () => {
  afterEach(() => {
    cleanup();
  });

  it.each(['quality', 'performance'] as const)(
    'core FloatingWindows renders opaque bgElevated without data-glass-host in %s mode even at low glassOpacity',
    (qualityMode) => {
      const { container } = render(
        <CoreFloatingWindows
          apps={CORE_APPS}
          windows={CORE_WINDOWS}
          setWindows={vi.fn()}
          closingWindowIds={[]}
          highlightedWindowId={null}
          windowAnimation={false}
          qualityMode={qualityMode}
          glassOpacity={0.25}
          glassBlur={16}
          paletteTokens={PALETTE_TOKENS}
          isDark
          onFocus={vi.fn()}
          onClose={vi.fn()}
          onMinimize={vi.fn()}
          onMaximize={vi.fn()}
          onFullscreen={vi.fn()}
          onSnapWindow={vi.fn()}
          renderWindowContent={() => <div>Window Content</div>}
          renderThemeStudio={() => <div>Theme Studio</div>}
        />
      );

      const winEl = container.querySelector('[data-macos-window="true"]') as HTMLElement | null;
      expect(winEl).not.toBeNull();
      expect(winEl).not.toHaveAttribute('data-glass-host');
      expect(winEl!.style.backgroundColor).toBe(PALETTE_TOKENS.bgElevated);
      expect(container.querySelector('[data-glass-host]')).toBeNull();
    }
  );

  it.each(['quality', 'performance'] as const)(
    'demo FloatingWindows renders opaque bgElevated without data-glass-host in %s mode even at low glassOpacity',
    (qualityMode) => {
      const demoApp = ENTERPRISE_APPS[0];
      const demoWindows = [
        {
          id: 'demo-win-1',
          appId: demoApp.id,
          x: 40,
          y: 40,
          width: 800,
          height: 540,
          zIndex: 20,
          minimized: false,
          maximized: false,
        },
      ];

      const { container } = render(
        <DemoFloatingWindows
          windows={demoWindows}
          setWindows={vi.fn()}
          closingWindowIds={[]}
          highlightedWindowId={null}
          windowAnimation={false}
          qualityMode={qualityMode}
          glassOpacity={0.25}
          glassBlur={16}
          paletteTokens={PALETTE_TOKENS}
          isDark
          onFocus={vi.fn()}
          onClose={vi.fn()}
          onMinimize={vi.fn()}
          onMaximize={vi.fn()}
          renderWindowContent={() => <div>Demo Content</div>}
          sharedStudioProps={{} as never}
        />
      );

      const winEl = container.querySelector('[data-macos-window="true"]') as HTMLElement | null;
      expect(winEl).not.toBeNull();
      expect(winEl).not.toHaveAttribute('data-glass-host');
      expect(winEl!.style.backgroundColor).toBe(PALETTE_TOKENS.bgElevated);
      expect(container.querySelector('[data-glass-host]')).toBeNull();
    }
  );
});

describe('OSGL desktop widgets respect glassOpacity and glassBlur', () => {
  afterEach(() => {
    cleanup();
  });

  const WIDGETS: OSDesktopWidgetDefinition[] = [
    {
      id: 'clock',
      label: { tr: 'Saat', en: 'Clock', ru: 'Часы' },
      defaultSize: { width: 280, height: 140 },
      render: () => <div>Clock Widget</div>,
    },
  ];

  it('DesktopWidgetsHost applies glassOpacity and glassBlur to glass widgets and keeps solid widgets opaque', () => {
    const { container, rerender } = render(
      <DesktopWidgetsHost
        widgets={WIDGETS}
        locale="tr"
        isDark
        glassOpacity={0.42}
        glassBlur={12}
        primaryColor="#2563eb"
        enabledWidgets={{ clock: true }}
        widgetPositions={{ clock: { x: 20, y: 20 } }}
        onMoveWidget={vi.fn()}
        widgetSizes={{}}
        onResizeWidget={vi.fn()}
        viewportSize={{ w: 1280, h: 800 }}
        onOpenApp={vi.fn()}
        onOpenSideBySide={vi.fn()}
      />
    );

    const card = container.querySelector('[data-desktop-widget="clock"] > div') as HTMLElement | null;
    expect(card).not.toBeNull();
    expect(card!.style.backgroundColor).toBe('rgba(13, 19, 34, 0.42)');
    expect(card!.style.backdropFilter).toBe('blur(12px) saturate(165%)');

    rerender(
      <DesktopWidgetsHost
        widgets={WIDGETS}
        locale="tr"
        isDark={false}
        glassOpacity={0.55}
        glassBlur={8}
        primaryColor="#2563eb"
        enabledWidgets={{ clock: true }}
        widgetPositions={{ clock: { x: 20, y: 20 } }}
        onMoveWidget={vi.fn()}
        widgetSizes={{}}
        onResizeWidget={vi.fn()}
        widgetUserPrefs={{ clock: { surfaceStyle: 'solid' } }}
        viewportSize={{ w: 1280, h: 800 }}
        onOpenApp={vi.fn()}
        onOpenSideBySide={vi.fn()}
      />
    );

    const solidCard = container.querySelector('[data-desktop-widget="clock"] > div') as HTMLElement | null;
    expect(solidCard!.style.backgroundColor).toBe('rgb(255, 255, 255)');
    expect(solidCard!.style.backdropFilter).toBe('none');
  });

  it('createWidgetBaseTheme allows full dark opacity (1.0) without capping at 0.84', () => {
    const theme = createWidgetBaseTheme({
      locale: 'tr',
      isDark: true,
      glassOpacity: 1,
      glassBlur: 10,
      primaryColor: '#2563eb',
    });

    expect(theme.cardStyle.backgroundColor).toBe('rgba(13, 19, 34, 1)');
    expect(theme.cardStyle.backdropFilter).toBe('blur(10px) saturate(165%)');
  });

  it('demo computeDesktopAppearance reflects glassIntensity in both performance and quality modes', () => {
    const base = {
      wallpaper: 'sequoia' as const,
      bgMode: 'uxigl' as const,
      solidBgColor: '#0f172a',
      bgGradColor1: '#0f172a',
      bgGradColor2: '#4f46e5',
      customBgUrl: '',
      uploadedBgDataUrl: '',
      useWebGLAurora: false,
      isDark: false,
    };

    const perfLow = computeDemoDesktopAppearance({ ...base, glassIntensity: 20, qualityMode: 'performance' });
    const perfHigh = computeDemoDesktopAppearance({ ...base, glassIntensity: 100, qualityMode: 'performance' });

    expect(perfLow.glassOpacity).toBeLessThan(0.55);
    expect(perfHigh.glassOpacity).toBe(1);
    expect(perfLow.glassBlur).toBeGreaterThan(0);
    expect(perfHigh.glassBlur).toBeGreaterThan(perfLow.glassBlur);
  });
});
