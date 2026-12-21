// @vitest-environment jsdom
import { describe, it, expect, vi, afterEach } from 'vitest';
import React, { useState } from 'react';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import {
  buildOpenedWindowList,
  sanitizePersistedWindows,
  WINDOW_Z_BASE,
  WINDOW_Z_MAX,
} from '../../src/features/osgl/windowStateReducers';
import { resolveWindowHeaderStyle, shouldUseTrafficLightPill } from '../../src/features/osgl/windowHeaderStyle';
import { WindowBehaviorsTab } from '../../src/features/osgl/theme-studio/WindowBehaviorsTab';
import { useWindowManager } from '../../src/features/osgl/useWindowManager';
import { TrafficLights } from '../../src/features/osgl/WindowChrome';
import type {
  AppWindowOpenMode,
  FixedWindowSize,
  OSWorkspaceApp,
  WindowOpenMode,
} from '../../src/features/osgl/types';

const TEST_APPS: OSWorkspaceApp[] = [
  {
    id: 'crm',
    label: 'CRM',
    shortLabel: 'CRM',
    googleIcon: 'groups',
    gradient: 'linear-gradient(135deg,#2563eb,#1d4ed8)',
    category: 'Sales',
    defaultSize: { width: 800, height: 540 },
  },
  {
    id: 'notes',
    label: 'Notes',
    shortLabel: 'Notes',
    googleIcon: 'note',
    gradient: 'linear-gradient(135deg,#10b981,#059669)',
    category: 'Productivity',
    defaultSize: { width: 640, height: 480 },
  },
];

describe('OSGL Window Behaviors & Open Modes', () => {
  afterEach(() => {
    cleanup();
  });

  it('buildOpenedWindowList respects maximized, optimum, remember, fixed, and per-app overrides', () => {
    const base = {
      prev: [],
      appId: 'crm',
      apps: TEST_APPS,
      windowBoundsByApp: { crm: { x: 40, y: 50, width: 700, height: 500 } },
      nextZ: 20,
      vw: 1440,
      vh: 900,
    };

    const maximized = buildOpenedWindowList({ ...base, windowOpenMode: 'maximized' });
    expect(maximized[0].maximized).toBe(true);

    const optimum = buildOpenedWindowList({ ...base, windowOpenMode: 'optimum' });
    expect(optimum[0].maximized).toBe(false);
    expect(optimum[0].width).toBe(800);
    expect(optimum[0].height).toBe(540);

    const remembered = buildOpenedWindowList({ ...base, windowOpenMode: 'remember' });
    expect(remembered[0].x).toBe(40);
    expect(remembered[0].y).toBe(50);
    expect(remembered[0].width).toBe(700);
    expect(remembered[0].height).toBe(500);

    const fixed = buildOpenedWindowList({
      ...base,
      windowOpenMode: 'fixed',
      fixedWindowSize: { width: 960, height: 600 },
    });
    expect(fixed[0].maximized).toBe(false);
    expect(fixed[0].width).toBe(960);
    expect(fixed[0].height).toBe(600);

    const overridden = buildOpenedWindowList({
      ...base,
      windowOpenMode: 'fixed',
      fixedWindowSize: { width: 960, height: 600 },
      windowOpenModeByApp: { crm: 'maximized' },
    });
    expect(overridden[0].maximized).toBe(true);
  });

  it('WindowBehaviorsTab exposes aria-pressed states and clamps fixed size on blur/Enter without blocking typing', () => {
    const onModeChange = vi.fn();
    const onFixedSizeChange = vi.fn();

    render(
      <WindowBehaviorsTab
        windowControlsSide="right"
        setWindowControlsSide={vi.fn()}
        windowOpenMode="fixed"
        setWindowOpenMode={onModeChange}
        fixedWindowSize={{ width: 1080, height: 720 }}
        setFixedWindowSize={onFixedSizeChange}
      />
    );

    expect(screen.getByTestId('window-open-mode-fixed')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('window-open-mode-optimum')).toHaveAttribute('aria-pressed', 'false');

    const widthInput = screen.getByLabelText('Sabit Genişlik (px)') as HTMLInputElement;
    fireEvent.change(widthInput, { target: { value: '8' } });
    // Allows intermediate partial input without immediately snapping to 420
    expect(widthInput.value).toBe('8');
    expect(onFixedSizeChange).not.toHaveBeenCalled();

    fireEvent.blur(widthInput);
    expect(onFixedSizeChange).toHaveBeenCalledWith({ width: 420, height: 720 });
  });

  it('useWindowManager openApp uses updated windowOpenMode and fixedWindowSize without stale closure', () => {
    function Harness() {
      const [mode, setMode] = useState<WindowOpenMode>('optimum');
      const [fixedSize, setFixedSize] = useState<FixedWindowSize>({ width: 900, height: 550 });
      const [perApp, setPerApp] = useState<Record<string, AppWindowOpenMode>>({});

      const mgr = useWindowManager({
        apps: TEST_APPS,
        savedState: null,
        scopeKey: 'test-scope',
        showMobileLayout: false,
        setMobileOpenAppId: vi.fn(),
        windowAnimation: false,
        qualityMode: 'quality',
        windowOpenMode: mode,
        fixedWindowSize: fixedSize,
        windowOpenModeByApp: perApp,
        notify: vi.fn(),
      });

      return (
        <div>
          <button type="button" onClick={() => setMode('fixed')}>
            Set Fixed
          </button>
          <button type="button" onClick={() => setFixedSize({ width: 920, height: 610 })}>
            Set Size
          </button>
          <button type="button" onClick={() => setPerApp({ notes: 'maximized' })}>
            Override Notes
          </button>
          <button type="button" onClick={() => mgr.openApp('crm')}>
            Open CRM
          </button>
          <button type="button" onClick={() => mgr.openApp('notes')}>
            Open Notes
          </button>
          <div data-testid="win-summary">
            {mgr.windows
              .map((w) => `${w.appId}:${w.width}x${w.height}:max=${w.maximized}`)
              .join('|')}
          </div>
        </div>
      );
    }

    render(<Harness />);
    fireEvent.click(screen.getByText('Set Fixed'));
    fireEvent.click(screen.getByText('Set Size'));
    fireEvent.click(screen.getByText('Override Notes'));
    fireEvent.click(screen.getByText('Open CRM'));
    fireEvent.click(screen.getByText('Open Notes'));

    const summary = screen.getByTestId('win-summary').textContent ?? '';
    expect(summary).toContain('crm:920x610:max=false');
    expect(summary).toContain('notes:640x480:max=true');
  });

  it('resolveWindowHeaderStyle derives full, right-gradient, left-gradient, and soft-gradient from unique app icon bg', () => {
    const tokens = {
      surfaceTonal: '#f8fafc',
      borderSubtle: '#e2e8f0',
      textPrimary: '#0f172a',
    };

    const full = resolveWindowHeaderStyle({
      mode: 'full',
      app: TEST_APPS[0],
      iconBgStyle: 'vivid',
      primaryColor: '#3b82f6',
      isDark: false,
      isFocused: true,
      paletteTokens: tokens,
    });
    expect(full.background).toBe(TEST_APPS[0].gradient);
    expect(full.textColor).toBe('#ffffff');
    expect(full.isVibrant).toBe(true);

    const fullCustomIconColor = resolveWindowHeaderStyle({
      mode: 'full',
      app: TEST_APPS[0],
      iconBgStyle: 'vivid',
      primaryColor: '#3b82f6',
      iconColor: '#fef08a',
      isDark: false,
      isFocused: true,
      paletteTokens: tokens,
    });
    expect(fullCustomIconColor.textColor).toBe('#fef08a');
    expect(fullCustomIconColor.mutedTextColor).toBe('#fef08a');

    const rightGrad = resolveWindowHeaderStyle({
      mode: 'right-gradient',
      app: TEST_APPS[1],
      iconBgStyle: 'vivid',
      primaryColor: '#3b82f6',
      isDark: false,
      isFocused: true,
      paletteTokens: tokens,
    });
    expect(rightGrad.background).toContain('90deg');
    expect(rightGrad.background).toContain('#059669');
    expect(rightGrad.textColor).toBe(tokens.textPrimary);

    const leftGrad = resolveWindowHeaderStyle({
      mode: 'left-gradient',
      app: TEST_APPS[1],
      iconBgStyle: 'vivid',
      primaryColor: '#3b82f6',
      isDark: false,
      isFocused: true,
      paletteTokens: tokens,
    });
    expect(leftGrad.background).toContain('90deg');
    expect(leftGrad.background).toContain('#10b981');
    expect(leftGrad.textColor).toBe('#ffffff');

    const softGrad = resolveWindowHeaderStyle({
      mode: 'soft-gradient',
      app: TEST_APPS[0],
      iconBgStyle: 'vivid',
      primaryColor: '#3b82f6',
      isDark: false,
      isFocused: true,
      paletteTokens: tokens,
    });
    expect(softGrad.background).toContain('color-mix');
    expect(softGrad.textColor).toBe(tokens.textPrimary);
  });

  it('shouldUseTrafficLightPill enables pill backdrop only when controls sit over dark/accented header region', () => {
    expect(shouldUseTrafficLightPill('full', 'left')).toBe(true);
    expect(shouldUseTrafficLightPill('full', 'right')).toBe(true);

    expect(shouldUseTrafficLightPill('right-gradient', 'left')).toBe(false);
    expect(shouldUseTrafficLightPill('right-gradient', 'right')).toBe(true);

    expect(shouldUseTrafficLightPill('left-gradient', 'right')).toBe(false);
    expect(shouldUseTrafficLightPill('left-gradient', 'left')).toBe(true);

    expect(shouldUseTrafficLightPill('default', 'left')).toBe(false);
    expect(shouldUseTrafficLightPill('default', 'right')).toBe(false);
    expect(shouldUseTrafficLightPill('soft-gradient', 'left')).toBe(false);
    expect(shouldUseTrafficLightPill('soft-gradient', 'right')).toBe(false);
  });

  it('WindowBehaviorsTab renders window header color options and calls setWindowHeaderColorMode', () => {
    const onHeaderModeChange = vi.fn();
    render(
      <WindowBehaviorsTab
        windowHeaderColorMode="full"
        setWindowHeaderColorMode={onHeaderModeChange}
      />
    );

    expect(screen.getByTestId('window-header-color-full')).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByTestId('window-header-color-soft-gradient'));
    expect(onHeaderModeChange).toHaveBeenCalledWith('soft-gradient');
  });

  it('useWindowManager minimizes active window on Escape with minimizingWindowIds animation state', () => {
    vi.useFakeTimers();
    function EscapeHarness() {
      const mgr = useWindowManager({
        apps: TEST_APPS,
        savedState: null,
        scopeKey: 'escape-test',
        showMobileLayout: false,
        setMobileOpenAppId: vi.fn(),
        windowAnimation: true,
        windowMinimizeAnimation: 'genie',
        windowAnimationIntensity: 100,
        qualityMode: 'quality',
        notify: vi.fn(),
      });
      return (
        <div>
          <button type="button" onClick={() => mgr.openApp('crm')}>
            Open CRM
          </button>
          <div data-testid="minimizing">{mgr.minimizingWindowIds.join(',')}</div>
          <div data-testid="minimized">
            {mgr.windows.map((w) => `${w.appId}:${w.minimized}`).join(',')}
          </div>
        </div>
      );
    }

    render(<EscapeHarness />);
    fireEvent.click(screen.getByText('Open CRM'));
    expect(screen.getByTestId('minimized').textContent).toBe('crm:false');

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.getByTestId('minimizing').textContent).not.toBe('');
    expect(screen.getByTestId('minimized').textContent).toBe('crm:false');

    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(screen.getByTestId('minimizing').textContent).toBe('');
    expect(screen.getByTestId('minimized').textContent).toBe('crm:true');
    vi.useRealTimers();
  });

  it('TrafficLights hides button icons at rest and reveals them on hover/focus', () => {
    const { container } = render(
      <TrafficLights
        maximized={false}
        side="right"
        onClose={vi.fn()}
        onMinimize={vi.fn()}
        onMaximize={vi.fn()}
        onFullscreen={vi.fn()}
      />
    );

    const group = container.querySelector('[data-osgl-window-controls="right"]') as HTMLElement;
    expect(group).toBeTruthy();

    const svgs = Array.from(group.querySelectorAll('svg'));
    expect(svgs.length).toBe(4);
    for (const svg of svgs) {
      expect(svg).toHaveStyle({ opacity: '0' });
    }

    fireEvent.mouseEnter(group);
    for (const svg of svgs) {
      expect(svg).toHaveStyle({ opacity: '1' });
    }

    fireEvent.mouseLeave(group);
    for (const svg of svgs) {
      expect(svg).toHaveStyle({ opacity: '0' });
    }
  });

  it('sanitizePersistedWindows normalizes runaway persisted zIndex values below TopMenuBar', () => {
    const sanitized = sanitizePersistedWindows({
      rawWindows: [
        {
          id: 'win-notes',
          appId: 'notes',
          x: 40,
          y: 40,
          width: 640,
          height: 480,
          zIndex: 3500,
          minimized: false,
          maximized: false,
        },
        {
          id: 'win-crm',
          appId: 'crm',
          x: 60,
          y: 60,
          width: 800,
          height: 540,
          zIndex: 2450,
          minimized: false,
          maximized: false,
        },
      ],
      allowedIds: new Set(['crm', 'notes']),
      winMaxVer: 99,
      vw: 1440,
      vh: 900,
    });

    const crm = sanitized.find((w) => w.appId === 'crm')!;
    const notes = sanitized.find((w) => w.appId === 'notes')!;
    expect(crm.zIndex).toBe(WINDOW_Z_BASE + 1);
    expect(notes.zIndex).toBe(WINDOW_Z_BASE + 2);
    expect(notes.zIndex).toBeGreaterThan(crm.zIndex);
    expect(notes.zIndex).toBeLessThan(WINDOW_Z_MAX);
  });

  it('useWindowManager keeps topZ bounded below TopMenuBar and skips no-op focusWindow clicks', () => {
    function FocusZHarness() {
      const mgr = useWindowManager({
        apps: TEST_APPS,
        savedState: {
          windows: [
            {
              id: 'win-crm',
              appId: 'crm',
              x: 40,
              y: 40,
              width: 800,
              height: 540,
              zIndex: 2800,
              minimized: false,
              maximized: false,
            },
            {
              id: 'win-notes',
              appId: 'notes',
              x: 80,
              y: 80,
              width: 640,
              height: 480,
              zIndex: 2900,
              minimized: false,
              maximized: false,
            },
          ],
          topZ: 2900,
          windowMaxVersion: 99,
        } as never,
        scopeKey: 'z-ceiling-test',
        showMobileLayout: false,
        setMobileOpenAppId: () => {},
        windowAnimation: false,
        qualityMode: 'performance',
        notify: () => {},
      });

      return (
        <div>
          <button type="button" onClick={() => mgr.focusWindow('win-notes')}>
            Focus Notes
          </button>
          <button type="button" onClick={() => mgr.focusWindow('win-crm')}>
            Focus CRM
          </button>
          <button
            type="button"
            onClick={() => {
              for (let i = 0; i < 2000; i += 1) {
                mgr.focusWindow(i % 2 === 0 ? 'win-crm' : 'win-notes');
              }
            }}
          >
            Hammer Focus
          </button>
          <div data-testid="top-z">{mgr.topZ}</div>
          <div data-testid="win-z">
            {mgr.windows.map((w) => `${w.appId}:${w.zIndex}`).join(',')}
          </div>
        </div>
      );
    }

    render(<FocusZHarness />);
    const initialTopZ = Number(screen.getByTestId('top-z').textContent);
    expect(initialTopZ).toBe(WINDOW_Z_BASE + 2);
    expect(initialTopZ).toBeLessThan(WINDOW_Z_MAX);

    // Clicking already-topmost window must not increment topZ
    fireEvent.click(screen.getByText('Focus Notes'));
    fireEvent.click(screen.getByText('Focus Notes'));
    expect(Number(screen.getByTestId('top-z').textContent)).toBe(initialTopZ);

    // Switching focus 2000 times must re-normalize and never exceed WINDOW_Z_MAX (1800)
    fireEvent.click(screen.getByText('Hammer Focus'));
    const afterHammerTopZ = Number(screen.getByTestId('top-z').textContent);
    expect(afterHammerTopZ).toBeLessThanOrEqual(WINDOW_Z_MAX);
    const zValues = (screen.getByTestId('win-z').textContent || '')
      .split(',')
      .map((pair) => Number(pair.split(':')[1]));
    for (const z of zValues) {
      expect(z).toBeLessThanOrEqual(WINDOW_Z_MAX);
    }
  });
});
