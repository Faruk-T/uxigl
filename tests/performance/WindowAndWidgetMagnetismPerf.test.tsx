// @vitest-environment jsdom
import React, { useState } from 'react';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { FloatingWindows } from '../../src/features/osgl/FloatingWindows';
import { computeDesktopAppearance } from '../../src/features/osgl/desktopAppearance';
import { areMagneticGuidesEqual } from '../../src/features/osgl/useFloatingWindowPointer';
import {
  computeWindowMagneticSnap,
  detectEdgeSnapZone,
  WINDOW_MAGNETIC_MARGIN,
} from '../../src/features/osgl/windowGeometry';
import {
  computeWidgetMagneticSnap,
  WIDGET_MAGNETIC_MARGIN,
} from '../../src/features/osgl/widgetLayout';
import type { FloatingWindowState, OSWorkspaceApp } from '../../src/features/osgl/types';

const APPS: OSWorkspaceApp[] = [
  {
    id: 'win-a',
    label: 'Finans Raporu',
    shortLabel: 'Finans',
    googleIcon: 'monitoring',
    category: 'Finans',
    gradient: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
  },
];

const TOKENS = {
  primary: '#2563eb',
  bgElevated: '#0f172a',
  borderStrong: 'rgba(255,255,255,0.22)',
  borderSubtle: 'rgba(255,255,255,0.12)',
  surfaceTonal: 'rgba(30,41,59,0.75)',
  textPrimary: '#f8fafc',
};

describe('60 FPS Window & Widget Grid Magnetism Performance Budget', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 1920 });
    Object.defineProperty(window, 'innerHeight', { writable: true, configurable: true, value: 1080 });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('triggers ZERO React re-renders during 60 free-space pointermove frames on window drag and ZERO global resize storms during active resize', () => {
    let renderCount = 0;
    let resizeEventCount = 0;
    const onResize = () => {
      resizeEventCount += 1;
    };
    window.addEventListener('resize', onResize);

    let rafSeq = 1;
    const rafQueue: FrameRequestCallback[] = [];
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      rafQueue.push(cb);
      return rafSeq++;
    });
    const flushRaf = () => {
      while (rafQueue.length > 0) {
        const next = rafQueue.shift()!;
        next(16);
      }
    };

    function PerfHarness() {
      renderCount += 1;
      const [windows, setWindows] = useState<FloatingWindowState[]>([
        {
          id: 'w-1',
          appId: 'win-a',
          x: 240,
          y: 120,
          width: 700,
          height: 480,
          zIndex: 30,
          minimized: false,
          maximized: false,
        },
      ]);
      return (
        <FloatingWindows
          apps={APPS}
          windows={windows}
          setWindows={setWindows}
          closingWindowIds={[]}
          minimizingWindowIds={[]}
          highlightedWindowId={null}
          windowAnimation={true}
          windowControlsSide="right"
          qualityMode="quality"
          glassOpacity={0.85}
          glassBlur={14}
          paletteTokens={TOKENS}
          dockVisible={true}
          onFocus={() => {}}
          onClose={() => {}}
          onMinimize={() => {}}
          onMaximize={() => {}}
          onFullscreen={() => {}}
          onSnapWindow={() => {}}
          renderWindowContent={() => <div>heavy-grid</div>}
          renderThemeStudio={() => null}
        />
      );
    }

    render(<PerfHarness />);
    const winEl = document.querySelector('[data-osgl-window-app="win-a"]') as HTMLElement;
    const titlebar = winEl.querySelector('[data-osgl-window-titlebar="true"]') as HTMLElement;

    const rendersBeforeDrag = renderCount;
    fireEvent.pointerDown(titlebar, { button: 0, clientX: 400, clientY: 140, pointerId: 1 });

    // Simulate 60 consecutive 120Hz mouse movement frames across open desktop
    for (let step = 1; step <= 60; step++) {
      fireEvent.pointerMove(titlebar, {
        clientX: 400 + step * 4,
        clientY: 140 + step * 2,
        pointerId: 1,
      });
      flushRaf();
    }

    // Must not re-render React tree per pixel; DOM style.left/top moves directly via rAF
    expect(renderCount).toBe(rendersBeforeDrag);
    expect(winEl.style.left).toBe(`${240 + 60 * 4}px`);
    expect(winEl.style.top).toBe(`${120 + 60 * 2}px`);

    fireEvent.pointerUp(titlebar, { pointerId: 1 });
    // Single commit render at drag end
    expect(renderCount).toBe(rendersBeforeDrag + 1);

    // Now test 40 active resize pointermove frames: zero global window 'resize' events during move!
    resizeEventCount = 0;
    const seHandle = winEl.querySelector('[data-osgl-resize="se"]') as HTMLElement;
    fireEvent.pointerDown(seHandle, { button: 0, clientX: 1180, clientY: 720, pointerId: 2 });
    for (let step = 1; step <= 40; step++) {
      fireEvent.pointerMove(seHandle, {
        clientX: 1180 + step * 3,
        clientY: 720 + step * 2,
        pointerId: 2,
      });
      flushRaf();
    }
    expect(resizeEventCount).toBe(0);

    fireEvent.pointerUp(seHandle, { pointerId: 2 });
    flushRaf();
    expect(resizeEventCount).toBe(1);
    window.removeEventListener('resize', onResize);
    vi.unstubAllGlobals();
  });

  it('enforces 12px window magnetic gap, 16px widget magnetic gap, snap hysteresis, and 0px blur in performance mode', () => {
    // 1. Window magnetic margin (12px) prevents flush overlap with sibling window
    const winSnap = computeWindowMagneticSnap({
      rawX: 805, // 5px away from sibling right edge (800) -> should snap to 800 + 12 = 812
      rawY: 102, // 2px away from sibling top edge (100) -> should align to 100
      winW: 600,
      winH: 440,
      siblings: [{ x: 200, y: 100, width: 600, height: 440 }],
      vw: 1920,
      vh: 1080,
      dockVisible: true,
    });
    expect(winSnap.x).toBe(800 + WINDOW_MAGNETIC_MARGIN);
    expect(winSnap.y).toBe(100);
    expect(winSnap.guides.length).toBeGreaterThanOrEqual(2);
    expect(areMagneticGuidesEqual(winSnap.guides, [...winSnap.guides])).toBe(true);

    // 2. Edge snap hysteresis: enters left-half at x <= 14, holds until x > 44 without flickering
    const entered = detectEdgeSnapZone(10, 400, 1920, 1080, null);
    expect(entered).toBe('left-half');
    const held = detectEdgeSnapZone(32, 400, 1920, 1080, entered);
    expect(held).toBe('left-half');
    const released = detectEdgeSnapZone(64, 400, 1920, 1080, held);
    expect(released).toBeNull();

    // 3. Widget magnetic margin (16px) prevents widgets sticking 0-15px apart
    const widgetSnap = computeWidgetMagneticSnap({
      rawX: 1180,
      rawY: 244, // Neighbor bottom is 236 -> 8px gap -> must snap to 236 + 16 = 252
      width: 320,
      height: 180,
      neighbors: [{ id: 'clock', x: 1180, y: 16, width: 320, height: 220 }],
      viewportW: 1920,
      viewportH: 1080,
    });
    expect(widgetSnap.x).toBe(1180);
    expect(widgetSnap.y).toBe(236 + WIDGET_MAGNETIC_MARGIN);
    expect(widgetSnap.guides.some((g) => g.kind === 'margin')).toBe(true);

    // 4. Hardware budget: qualityMode === 'performance' disables heavy GPU blur completely
    const perfAppearance = computeDesktopAppearance({
      wallpaper: 'sequoia',
      bgMode: 'aurora',
      solidBgColor: '#0f172a',
      bgGradColor1: '#1d4ed8',
      bgGradColor2: '#06b6d4',
      customBgUrl: '',
      uploadedBgDataUrl: '',
      useWebGLAurora: false,
      isDark: true,
      glassIntensity: 85,
      qualityMode: 'performance',
    });
    expect(perfAppearance.glassBlur).toBe(0);
  });
});
