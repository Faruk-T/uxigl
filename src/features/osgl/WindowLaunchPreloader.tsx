import React, { useEffect, useRef, useState } from 'react';
import { GoogleIcon } from '../../components/primitives';
import { resolveIconSurface, type FloatingWindowState, type IconBgStyle, type OSWorkspaceApp, type QualityMode } from './types';
import { WebGLWindowFxCanvas } from './WebGLWindowFxCanvas';

export function computeDockGlideVector(
  winRect: { left: number; top: number; width: number; height: number },
  appId: string
): { dx: number; dy: number } {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return { dx: 0, dy: 180 };
  }
  const winCenterX = winRect.left + winRect.width / 2;
  const winCenterY = winRect.top + winRect.height / 2;
  const dockItem =
    document.querySelector(`[data-macos-dock="true"] [data-osgl-dock-app="${appId}"]`) ??
    document.querySelector('[data-macos-dock="true"]');
  if (dockItem) {
    const rect = dockItem.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return {
        dx: Math.round(rect.left + rect.width / 2 - winCenterX),
        dy: Math.round(rect.top + rect.height / 2 - winCenterY),
      };
    }
  }
  return {
    dx: Math.round(window.innerWidth / 2 - winCenterX),
    dy: Math.round(window.innerHeight - 40 - winCenterY),
  };
}

export function useWindowLaunchPreloader({
  allWindows,
  visibleWindows,
  windowAnimation,
  qualityMode,
  windowAnimationIntensity = 100,
}: {
  allWindows: FloatingWindowState[];
  visibleWindows: FloatingWindowState[];
  windowAnimation: boolean;
  qualityMode: QualityMode;
  windowAnimationIntensity?: number;
}) {
  const shouldAnimate = windowAnimation && qualityMode === 'quality' && windowAnimationIntensity > 0;
  const seenWinIdsRef = useRef<Set<string> | null>(null);
  const initialLaunchIdsRef = useRef<string[] | null>(null);
  if (seenWinIdsRef.current === null) {
    seenWinIdsRef.current = new Set(visibleWindows.map((w) => w.id));
    initialLaunchIdsRef.current = shouldAnimate ? visibleWindows.map((w) => w.id) : [];
  }

  const [launchingWindowIds, setLaunchingWindowIds] = useState<string[]>(
    () => initialLaunchIdsRef.current ?? []
  );
  const timersRef = useRef<number[]>([]);
  const preloaderDurMs = Math.max(
    240,
    Math.min(720, Math.round(460 * (windowAnimationIntensity / 100)))
  );

  useEffect(() => {
    const initialIds = initialLaunchIdsRef.current ?? [];
    if (initialIds.length > 0) {
      const timer = window.setTimeout(() => {
        setLaunchingWindowIds((prev) => prev.filter((id) => !initialIds.includes(id)));
      }, preloaderDurMs);
      timersRef.current.push(timer);
    }
    return () => {
      for (const t of timersRef.current) {
        window.clearTimeout(t);
      }
      timersRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleKey = visibleWindows.map((w) => w.id).join('|');
  const allKey = allWindows.map((w) => w.id).join('|');

  useEffect(() => {
    const allIds = new Set(allWindows.map((w) => w.id));
    for (const id of Array.from(seenWinIdsRef.current ?? [])) {
      if (!allIds.has(id)) {
        seenWinIdsRef.current?.delete(id);
      }
    }
  }, [allKey, allWindows]);

  useEffect(() => {
    const seen = seenWinIdsRef.current;
    if (!seen) return;

    const newlyVisible = visibleWindows.filter((w) => !seen.has(w.id));
    if (newlyVisible.length === 0) return;

    for (const w of newlyVisible) {
      seen.add(w.id);
    }

    if (!windowAnimation || qualityMode !== 'quality' || windowAnimationIntensity <= 0) {
      return;
    }

    const newIds = newlyVisible.map((w) => w.id);
    setLaunchingWindowIds((prev) => Array.from(new Set([...prev, ...newIds])));

    const timer = window.setTimeout(() => {
      setLaunchingWindowIds((prev) => prev.filter((id) => !newIds.includes(id)));
    }, preloaderDurMs);
    timersRef.current.push(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleKey, windowAnimation, qualityMode, windowAnimationIntensity, preloaderDurMs]);

  return { launchingWindowIds, preloaderDurMs };
}

export function WindowLaunchPreloader({
  app,
  iconBgStyle,
  primaryColor,
  isDark,
  iconColor,
  iconBgColor,
  iconGradColor1,
  iconGradColor2,
  preloaderDurMs,
  intensity = 100,
  radius,
}: {
  app: OSWorkspaceApp;
  iconBgStyle: IconBgStyle;
  primaryColor: string;
  isDark: boolean;
  iconColor?: string;
  iconBgColor?: string;
  iconGradColor1?: string;
  iconGradColor2?: string;
  preloaderDurMs: number;
  intensity?: number;
  radius: number;
}) {
  const iconSurf = resolveIconSurface(
    app,
    iconBgStyle,
    primaryColor,
    isDark,
    iconColor,
    iconBgColor,
    iconGradColor1,
    iconGradColor2
  );

  return (
    <div
      data-osgl-window-preloader={app.id}
      className="osgl-win-preloader"
      aria-hidden="true"
      style={
        {
          '--osgl-win-preloader-dur': `${preloaderDurMs}ms`,
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          borderRadius: radius,
          background: iconSurf.background,
          color: iconSurf.color,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          padding: 24,
          pointerEvents: 'none',
          userSelect: 'none',
        } as React.CSSProperties
      }
    >
      <WebGLWindowFxCanvas
        mode="launch"
        gradient={iconSurf.background}
        fallbackColor={primaryColor}
        durationMs={preloaderDurMs}
        intensity={intensity}
        borderRadius={radius}
      />
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: 76,
          height: 76,
          borderRadius: 22,
          background: 'rgba(255, 255, 255, 0.16)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.2)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: iconSurf.color,
        }}
      >
        {app.iconNode ?? <GoogleIcon name={app.googleIcon} size={42} />}
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          fontSize: 20,
          fontWeight: 800,
          letterSpacing: '-0.02em',
          color: iconSurf.color,
          textShadow: '0 2px 10px rgba(0, 0, 0, 0.22)',
          textAlign: 'center',
        }}
      >
        {app.label}
      </div>
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          width: 112,
          height: 3,
          borderRadius: 999,
          background: 'rgba(255, 255, 255, 0.24)',
          overflow: 'hidden',
        }}
      >
        <div
          className="osgl-win-preloader-bar"
          style={{
            width: '45%',
            height: '100%',
            borderRadius: 999,
            background: iconSurf.color,
          }}
        />
      </div>
    </div>
  );
}
