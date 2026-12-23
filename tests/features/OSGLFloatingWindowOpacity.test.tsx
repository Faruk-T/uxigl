// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React from 'react';
import { render, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { FloatingWindows as CoreFloatingWindows } from '../../src/features/osgl/FloatingWindows';
import { FloatingWindows as DemoFloatingWindows } from '../../src/features/demos/osgl/FloatingWindows';
import { ENTERPRISE_APPS } from '../../src/features/demos/osgl/types';
import type { FloatingWindowState, OSWorkspaceApp } from '../../src/features/osgl/types';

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
