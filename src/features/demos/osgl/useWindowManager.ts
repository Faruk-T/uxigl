import { useEffect, useRef, useState } from 'react';
import { osWasmEngine } from '../OSGLEngine';
import {
  applySnapWindow,
  applyToggleFullscreen,
  applyToggleMaximize,
} from '../../osgl/windowStateReducers';
import type { SnapZone } from '../../osgl/windowGeometry';
import type {
  FloatingWindowState,
  PersistedOSGLState,
  QualityMode,
  WindowArrangeMode,
  WindowBounds,
} from './types';

export const FULLBLEED_APP_IDS = new Set([
  'analytics-telemetry',
  'datatable-statcard',
  'crm-orders',
  'filemangl-explorer',
  'file-manager',
  'messages',
]);

const DESKTOP_PADDING_X = 12;
const DESKTOP_TOP_BAR_H = 44;
const DESKTOP_DOCK_RESERVE = 96;

export function clampWindowToViewport(
  win: FloatingWindowState,
  vw: number,
  vh: number
): FloatingWindowState {
  if (win.maximized || win.fullscreen) return win;
  const maxAvailW = Math.max(280, vw - DESKTOP_PADDING_X * 2);
  const maxAvailH = Math.max(220, vh - DESKTOP_TOP_BAR_H - DESKTOP_DOCK_RESERVE);
  const minW = Math.min(340, maxAvailW);
  const minH = Math.min(240, maxAvailH);

  const width = Math.max(minW, Math.min(win.width, maxAvailW));
  const height = Math.max(minH, Math.min(win.height, maxAvailH));
  const maxX = Math.max(DESKTOP_PADDING_X, vw - width - DESKTOP_PADDING_X);
  const maxY = Math.max(8, maxAvailH - height + 8);
  const x = Math.max(DESKTOP_PADDING_X, Math.min(win.x, maxX));
  const y = Math.max(8, Math.min(win.y, maxY));

  if (x === win.x && y === win.y && width === win.width && height === win.height) {
    return win;
  }
  return { ...win, x, y, width, height };
}

export function useWindowManager({
  savedState,
  showMobileLayout,
  setMobileOpenAppId,
  windowAnimation,
  windowOpenMode = 'remember',
  fixedWindowSize = { width: 1080, height: 720 },
  onSyncFixedWindowSize,
  windowMinimizeAnimation = 'scale',
  windowAnimationIntensity = 100,
  qualityMode,
  dockVisible = true,
  notify,
}: {
  savedState: PersistedOSGLState | null;
  showMobileLayout: boolean;
  setMobileOpenAppId: (id: string | null) => void;
  windowAnimation: boolean;
  windowOpenMode?: import('./types').WindowOpenMode;
  fixedWindowSize?: import('./types').FixedWindowSize;
  onSyncFixedWindowSize?: (size: import('./types').FixedWindowSize) => void;
  windowMinimizeAnimation?: import('./types').WindowMinimizeAnimation;
  windowAnimationIntensity?: number;
  qualityMode: QualityMode;
  dockVisible?: boolean;
  notify: (input: { title: string; description: string; tone: 'info' | 'success' | 'warning' | 'danger' }) => void;
}) {
  const [windows, setWindows] = useState<FloatingWindowState[]>(() => {
    const initial = savedState?.windows ?? [
      {
        id: 'win-overview',
        appId: 'overview',
        x: 320,
        y: 20,
        width: 680,
        height: 480,
        zIndex: 20,
        minimized: false,
        maximized: false,
      },
    ];
    if (typeof window === 'undefined') return initial;
    return initial.map((w) => clampWindowToViewport(w, window.innerWidth, window.innerHeight));
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleViewportResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setWindows((prev) => {
        let changed = false;
        const next = prev.map((w) => {
          const clamped = clampWindowToViewport(w, vw, vh);
          if (clamped !== w) changed = true;
          return clamped;
        });
        return changed ? next : prev;
      });
    };
    handleViewportResize();
    window.addEventListener('resize', handleViewportResize);
    return () => window.removeEventListener('resize', handleViewportResize);
  }, []);

  const [windowBoundsByApp, setWindowBoundsByApp] = useState<Record<string, WindowBounds>>(
    () => savedState?.windowBoundsByApp ?? {}
  );
  const [topZ, setTopZ] = useState(savedState?.topZ ?? 21);
  const [closingWindowIds, setClosingWindowIds] = useState<string[]>([]);
  const [minimizingWindowIds, setMinimizingWindowIds] = useState<string[]>([]);
  const [highlightedWindowId, setHighlightedWindowId] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setWindowBoundsByApp((prev) => {
      let changed = false;
      const next = { ...prev };
      windows.forEach((w) => {
        if (w.maximized || w.fullscreen) return;
        const cur = next[w.appId];
        if (!cur || cur.x !== w.x || cur.y !== w.y || cur.width !== w.width || cur.height !== w.height) {
          next[w.appId] = { x: w.x, y: w.y, width: w.width, height: w.height };
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [windows]);

  const openApp = (appId: string) => {
    if (showMobileLayout) {
      setMobileOpenAppId(appId);
      return;
    }
    const existing = windows.find((w) => w.appId === appId);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    if (existing) {
      const wasVisible = !existing.minimized;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === existing.id
            ? { ...w, minimized: false, maximized: appId === 'docs' ? true : w.maximized, zIndex: nextZ }
            : w
        )
      );
      if (wasVisible) {
        if (highlightTimerRef.current !== null) window.clearTimeout(highlightTimerRef.current);
        setHighlightedWindowId(existing.id);
        highlightTimerRef.current = window.setTimeout(() => {
          setHighlightedWindowId(null);
          highlightTimerRef.current = null;
        }, 650);
      }
      return;
    }
    const savedBounds = windowBoundsByApp[appId];
    const offset = (windows.length % 6) * 26;
    const isLargeApp =
      FULLBLEED_APP_IDS.has(appId) ||
      appId === 'overview' ||
      appId === 'analytics' ||
      appId === 'forms' ||
      appId === 'docs' ||
      appId.startsWith('page-');
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const defaultW =
      appId === 'forms'
        ? 780
        : appId === 'os-theme-studio'
          ? 760
          : isLargeApp
            ? 740
            : 620;
    const defaultH =
      appId === 'forms' || appId === 'os-theme-studio'
        ? 560
        : isLargeApp
          ? 520
          : 460;
    const targetW =
      windowOpenMode === 'fixed'
        ? fixedWindowSize.width
        : windowOpenMode === 'remember'
          ? (savedBounds?.width ?? defaultW)
          : defaultW;
    const targetH =
      windowOpenMode === 'fixed'
        ? fixedWindowSize.height
        : windowOpenMode === 'remember'
          ? (savedBounds?.height ?? defaultH)
          : defaultH;
    const centeredX = Math.max(20, Math.round((vw - targetW) / 2));
    const centeredY = Math.max(12, Math.round((vh - targetH - (dockVisible ? 88 : 20)) / 2));
    const targetX =
      windowOpenMode === 'fixed' || windowOpenMode === 'optimum'
        ? centeredX
        : (savedBounds?.x ?? 240 + offset);
    const targetY =
      windowOpenMode === 'fixed' || windowOpenMode === 'optimum'
        ? centeredY
        : (savedBounds?.y ?? 20 + offset);
    const newWin = clampWindowToViewport(
      {
        id: `win-${appId}-${Date.now()}`,
        appId,
        x: targetX,
        y: targetY,
        width: targetW,
        height: targetH,
        zIndex: nextZ,
        minimized: false,
        maximized: appId === 'docs' || windowOpenMode === 'maximized',
        fullscreen: false,
      },
      vw,
      vh
    );
    setWindows((prev) => [...prev, newWin]);
  };

  const focusWindow = (winId: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) => prev.map((w) => (w.id === winId ? { ...w, zIndex: nextZ } : w)));
  };

  const closeWindow = (winId: string) => {
    if (windowAnimation && qualityMode === 'quality') {
      setClosingWindowIds((prev) => (prev.includes(winId) ? prev : [...prev, winId]));
      setTimeout(() => {
        setWindows((prev) => prev.filter((w) => w.id !== winId));
        setClosingWindowIds((prev) => prev.filter((id) => id !== winId));
      }, 150);
    } else {
      setWindows((prev) => prev.filter((w) => w.id !== winId));
    }
  };

  const toggleMinimize = (winId: string) => {
    const target = windows.find((w) => w.id === winId);
    if (!target) return;
    if (
      !target.minimized &&
      windowAnimation &&
      qualityMode === 'quality' &&
      windowMinimizeAnimation !== 'none' &&
      windowAnimationIntensity > 0
    ) {
      const durationMs = Math.max(
        90,
        Math.min(340, Math.round(180 * (windowAnimationIntensity / 100)))
      );
      setMinimizingWindowIds((prev) => (prev.includes(winId) ? prev : [...prev, winId]));
      window.setTimeout(() => {
        setWindows((prev) =>
          prev.map((w) => (w.id === winId ? { ...w, minimized: true, fullscreen: false } : w))
        );
        setMinimizingWindowIds((prev) => prev.filter((id) => id !== winId));
      }, durationMs);
    } else {
      setWindows((prev) =>
        prev.map((w) => (w.id === winId ? { ...w, minimized: !w.minimized, fullscreen: false } : w))
      );
    }
  };

  const toggleMaximize = (winId: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) => applyToggleMaximize(prev, winId, nextZ));
  };

  const toggleFullscreen = (winId: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) => applyToggleFullscreen(prev, winId, nextZ));
  };

  const snapWindow = (winId: string, zone: Exclude<SnapZone, null>) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) => applySnapWindow(prev, winId, zone, nextZ, vw, vh, dockVisible));
  };

  const latestStateRef = useRef({
    windows,
    closingWindowIds,
    minimizingWindowIds,
    toggleMinimize,
    toggleFullscreen,
  });
  latestStateRef.current = {
    windows,
    closingWindowIds,
    minimizingWindowIds,
    toggleMinimize,
    toggleFullscreen,
  };
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      const {
        windows: wins,
        closingWindowIds: closing,
        minimizingWindowIds: minimizing,
        toggleMinimize: minimizeFn,
        toggleFullscreen: exitFullFn,
      } = latestStateRef.current;
      const activeTop = wins
        .filter((w) => !w.minimized && !closing.includes(w.id) && !minimizing.includes(w.id))
        .sort((a, b) => b.zIndex - a.zIndex)[0];
      if (activeTop) {
        e.preventDefault();
        if (activeTop.fullscreen) exitFullFn(activeTop.id);
        else minimizeFn(activeTop.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const arrangeWindows = (mode: WindowArrangeMode) => {
    const visible = windows.filter((w) => !w.minimized);
    if (visible.length === 0) return;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const rects = osWasmEngine.computeArrangeRects(
      visible.length,
      mode,
      Math.max(640, vw - 48),
      Math.max(420, vh - 160)
    );
    setWindows((prev) =>
      prev.map((w) => {
        if (w.minimized) return w;
        const rect = rects[visible.findIndex((v) => v.id === w.id)];
        return rect ? { ...w, maximized: false, fullscreen: false, restoreBounds: undefined, ...rect } : w;
      })
    );
    notify({
      title: 'Pencereler Düzenlendi',
      description:
        mode === 'grid'
          ? 'Izgara (Grid) dizilimi uygulandı.'
          : mode === 'quadrants'
            ? '4 Köşe Kadran dizilimi uygulandı.'
            : mode === 'side-by-side'
              ? 'Yan yana dizilim uygulandı.'
              : 'Kademeli (Cascade) dizilim uygulandı.',
      tone: 'info',
    });
  };

  const prevOpenModeRef = useRef<import('./types').WindowOpenMode>(windowOpenMode);
  const prevFixedSizeRef = useRef<import('./types').FixedWindowSize>(fixedWindowSize);
  const lastAppliedStudioSizeRef = useRef<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const modeChanged = prevOpenModeRef.current !== windowOpenMode;
    const sizeChanged =
      prevFixedSizeRef.current.width !== fixedWindowSize.width ||
      prevFixedSizeRef.current.height !== fixedWindowSize.height;
    prevOpenModeRef.current = windowOpenMode;
    prevFixedSizeRef.current = fixedWindowSize;

    if (!modeChanged && !sizeChanged) return;
    if (sizeChanged && windowOpenMode !== 'fixed') return;

    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 820;

    setWindows((prev) => {
      const studioWin = prev.find((w) => w.appId === 'os-theme-studio');
      if (!studioWin) return prev;

      return prev.map((w) => {
        if (w.appId !== 'os-theme-studio') return w;

        if (windowOpenMode === 'maximized') {
          lastAppliedStudioSizeRef.current = null;
          return { ...w, minimized: false, maximized: true, fullscreen: false };
        }

        const savedBounds = windowBoundsByApp['os-theme-studio'];
        const targetW =
          windowOpenMode === 'fixed'
            ? fixedWindowSize.width
            : windowOpenMode === 'remember'
              ? (savedBounds?.width ?? 780)
              : 780;
        const targetH =
          windowOpenMode === 'fixed'
            ? fixedWindowSize.height
            : windowOpenMode === 'remember'
              ? (savedBounds?.height ?? 560)
              : 560;
        const centeredX = Math.max(20, Math.round((vw - targetW) / 2));
        const centeredY = Math.max(12, Math.round((vh - targetH - (dockVisible ? 88 : 20)) / 2));
        const targetX =
          windowOpenMode === 'remember' && savedBounds ? savedBounds.x : centeredX;
        const targetY =
          windowOpenMode === 'remember' && savedBounds ? savedBounds.y : centeredY;

        const nextWin = clampWindowToViewport(
          {
            ...w,
            minimized: false,
            maximized: false,
            fullscreen: false,
            x: targetX,
            y: targetY,
            width: targetW,
            height: targetH,
          },
          vw,
          vh
        );
        if (windowOpenMode === 'fixed') {
          lastAppliedStudioSizeRef.current = { width: nextWin.width, height: nextWin.height };
        } else {
          lastAppliedStudioSizeRef.current = null;
        }
        return nextWin;
      });
    });
  }, [windowOpenMode, fixedWindowSize, windowBoundsByApp, dockVisible]);

  // When in 'fixed' mode, resizing the Theme Studio window updates fixedWindowSize live
  useEffect(() => {
    if (windowOpenMode !== 'fixed' || !onSyncFixedWindowSize) return;
    const studioWin = windows.find((w) => w.appId === 'os-theme-studio');
    if (!studioWin || studioWin.maximized || studioWin.fullscreen || studioWin.minimized) return;

    const w = Math.max(420, Math.min(2400, Math.round(studioWin.width)));
    const h = Math.max(320, Math.min(1600, Math.round(studioWin.height)));

    if (
      lastAppliedStudioSizeRef.current &&
      lastAppliedStudioSizeRef.current.width === w &&
      lastAppliedStudioSizeRef.current.height === h
    ) {
      return;
    }

    if (fixedWindowSize.width === w && fixedWindowSize.height === h) return;

    lastAppliedStudioSizeRef.current = { width: w, height: h };
    prevFixedSizeRef.current = { width: w, height: h };
    onSyncFixedWindowSize({ width: w, height: h });
  }, [windows, windowOpenMode, fixedWindowSize.width, fixedWindowSize.height, onSyncFixedWindowSize]);

  const applyWindowOpenModeToAll = () => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 820;

    setWindows((prev) =>
      prev.map((w, idx) => {
        if (windowOpenMode === 'maximized') {
          return { ...w, maximized: true, fullscreen: false };
        }
        if (windowOpenMode === 'fixed') {
          const targetW = fixedWindowSize.width;
          const targetH = fixedWindowSize.height;
          const offset = (idx % 5) * 20;
          const centeredX = Math.max(20, Math.round((vw - targetW) / 2) + offset);
          const centeredY = Math.max(12, Math.round((vh - targetH - (dockVisible ? 88 : 20)) / 2) + offset);
          return clampWindowToViewport(
            {
              ...w,
              maximized: false,
              fullscreen: false,
              x: centeredX,
              y: centeredY,
              width: targetW,
              height: targetH,
            },
            vw,
            vh
          );
        }
        if (windowOpenMode === 'optimum') {
          const isLargeApp = w.appId === 'docs' || w.appId === 'components' || w.appId === 'forms';
          const defaultW =
            w.appId === 'docs'
              ? Math.min(vw - 80, 1080)
              : w.appId === 'os-theme-studio'
                ? 780
                : isLargeApp
                  ? 760
                  : 680;
          const defaultH =
            w.appId === 'docs'
              ? Math.min(vh - 140, 700)
              : w.appId === 'forms' || w.appId === 'os-theme-studio'
                ? 560
                : isLargeApp
                  ? 520
                  : 460;
          const centeredX = Math.max(20, Math.round((vw - defaultW) / 2));
          const centeredY = Math.max(12, Math.round((vh - defaultH - (dockVisible ? 88 : 20)) / 2));
          return clampWindowToViewport(
            {
              ...w,
              maximized: false,
              fullscreen: false,
              x: centeredX,
              y: centeredY,
              width: defaultW,
              height: defaultH,
            },
            vw,
            vh
          );
        }
        return w;
      })
    );
  };

  return {
    windows,
    setWindows,
    windowBoundsByApp,
    topZ,
    closingWindowIds,
    minimizingWindowIds,
    highlightedWindowId,
    openApp,
    focusWindow,
    closeWindow,
    toggleMinimize,
    toggleMaximize,
    toggleFullscreen,
    snapWindow,
    arrangeWindows,
    applyWindowOpenModeToAll,
  };
}
