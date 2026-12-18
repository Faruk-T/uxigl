'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useOptionalTheme } from '../../providers/ThemeProvider';
import { OS_WALLPAPERS, startOSWebGLWallpaper, type OSWallpaperId } from './osglWallpapers';

export interface OSAuroraCanvasProps {
  /** Wallpaper preset used in Light mode. Default: `'bigsur'` (Big Sur Pastel). */
  lightWallpaper?: OSWallpaperId;
  /** Wallpaper preset used in Dark mode. Default: `'midnight'` (Midnight Studio). */
  darkWallpaper?: OSWallpaperId;
  /** Render a subtle translucent contrast veil over the aurora for WCAG text clarity. Default: `true`. */
  veil?: boolean;
  className?: string;
}

function readDomDarkMode(): boolean {
  if (typeof document === 'undefined') return false;
  const root = document.documentElement;
  return root.getAttribute('data-theme') === 'dark' || root.classList.contains('dark');
}

/**
 * Official OSGL Aurora (WebGL) backdrop component backed directly by `startOSWebGLWallpaper`
 * and `OS_WALLPAPERS` (`Big Sur Pastel` in Light mode, `Midnight Studio` in Dark mode).
 */
export const OSAuroraCanvas: React.FC<OSAuroraCanvasProps> = ({
  lightWallpaper = 'bigsur',
  darkWallpaper = 'midnight',
  veil = true,
  className = '',
}) => {
  const theme = useOptionalTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [domDark, setDomDark] = useState<boolean>(readDomDarkMode);
  const isDark = theme ? theme.resolvedMode === 'dark' || domDark : domDark;
  const isDarkRef = useRef<boolean>(isDark);
  isDarkRef.current = isDark;

  const activeId: OSWallpaperId = isDark ? darkWallpaper : lightWallpaper;
  const activePalette = OS_WALLPAPERS[activeId] ?? OS_WALLPAPERS.bigsur;
  const paletteRef = useRef(activePalette);
  paletteRef.current = activePalette;

  useEffect(() => {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    const sync = () => setDomDark(readDomDarkMode());
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    return startOSWebGLWallpaper(
      canvas,
      () => paletteRef.current,
      () => isDarkRef.current
    );
  }, []);

  return (
    <div
      aria-hidden="true"
      data-os-aurora={activeId}
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: activePalette.fallbackCss,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
      {veil && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isDark
              ? 'linear-gradient(180deg, rgba(8, 12, 22, 0.24) 0%, rgba(8, 12, 22, 0.34) 100%)'
              : 'linear-gradient(180deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.42) 100%)',
          }}
        />
      )}
    </div>
  );
};
