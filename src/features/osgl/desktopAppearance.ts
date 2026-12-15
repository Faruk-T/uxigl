import { useEffect, useState } from 'react';
import { UXIGL_WALLPAPERS } from '../demos/osgl/useDesktopPersistence';
import { isLightHex } from './desktopGridUtils';
import { OS_WALLPAPERS, type OSWallpaperId } from './osglEngine';
import { reconcileIconSlotsWithNewApps } from './stateMigration';
import {
  CURRENT_ICON_ORDER_VERSION,
  type BgMode,
  type OSWallpaperGalleryItem,
  type OSWorkspaceApp,
  type PersistedOSGLState,
  type QualityMode,
} from './types';

export function buildInitialSlots(appList: OSWorkspaceApp[]): Record<string, number> {
  const map: Record<string, number> = {};
  appList.forEach((app, idx) => {
    map[app.id] = idx;
  });
  return map;
}

export function resolvePersistedIconSlots(
  saved: PersistedOSGLState | null,
  appList: OSWorkspaceApp[]
): Record<string, number> {
  if (
    saved?.iconSlots &&
    Object.keys(saved.iconSlots).length > 0 &&
    (saved.iconOrderVersion ?? 0) >= CURRENT_ICON_ORDER_VERSION
  ) {
    return reconcileIconSlotsWithNewApps(saved.iconSlots, appList, saved.folders ?? []);
  }
  return buildInitialSlots(appList);
}

const imageLuminanceCache = new Map<string, boolean>();

function getHexLuminance(hex: string): number {
  const clean = hex.replace('#', '').trim();
  if (clean.length !== 6) return 0;
  const n = parseInt(clean, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

export function useImageLuminance(imageSrc: string | undefined, enabled: boolean): boolean | null {
  const [isLight, setIsLight] = useState<boolean | null>(() =>
    imageSrc && imageLuminanceCache.has(imageSrc) ? imageLuminanceCache.get(imageSrc)! : null
  );

  useEffect(() => {
    if (!enabled || !imageSrc || typeof document === 'undefined') {
      setIsLight(null);
      return;
    }
    if (imageLuminanceCache.has(imageSrc)) {
      setIsLight(imageLuminanceCache.get(imageSrc)!);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 24;
        canvas.height = 24;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 24, 24);
        const { data } = ctx.getImageData(0, 0, 24, 24);
        let sum = 0;
        const count = data.length / 4;
        for (let i = 0; i < data.length; i += 4) {
          sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        }
        const light = sum / Math.max(1, count) > 155;
        imageLuminanceCache.set(imageSrc, light);
        setIsLight(light);
      } catch {
        setIsLight(null);
      }
    };
    img.onerror = () => {
      if (!cancelled) setIsLight(null);
    };
    img.src = imageSrc;
    return () => {
      cancelled = true;
    };
  }, [imageSrc, enabled]);

  return isLight;
}

export function computeDesktopAppearance({
  wallpaper,
  bgMode,
  solidBgColor,
  bgGradColor1,
  bgGradColor2,
  customBgUrl,
  uploadedBgDataUrl,
  useWebGLAurora: _useWebGLAurora,
  isDark,
  glassIntensity,
  qualityMode,
  wallpaperGallery,
  detectedImageIsLight,
}: {
  wallpaper: OSWallpaperId;
  bgMode: BgMode;
  solidBgColor: string;
  bgGradColor1: string;
  bgGradColor2: string;
  customBgUrl: string;
  uploadedBgDataUrl: string;
  useWebGLAurora: boolean;
  isDark: boolean;
  glassIntensity: number;
  qualityMode: QualityMode;
  wallpaperGallery?: OSWallpaperGalleryItem[];
  detectedImageIsLight?: boolean | null;
}) {
  const wp = OS_WALLPAPERS[wallpaper] ?? OS_WALLPAPERS['dijios-oxford'];
  const activeImageSrc = uploadedBgDataUrl || customBgUrl.trim();
  const activeUxiglWp =
    bgMode === 'uxigl'
      ? UXIGL_WALLPAPERS.find((item) => item.image === customBgUrl.trim()) ?? UXIGL_WALLPAPERS[0]
      : undefined;
  const matchedGalleryItem =
    bgMode === 'image' && !uploadedBgDataUrl && activeImageSrc && wallpaperGallery?.length
      ? wallpaperGallery.find((item) => item.url.trim() === activeImageSrc)
      : undefined;
  const effectiveIsLightBg =
    bgMode === 'uxigl' && activeUxiglWp
      ? activeUxiglWp.isLight
      : bgMode === 'solid'
        ? isLightHex(solidBgColor)
        : bgMode === 'gradient'
          ? (getHexLuminance(bgGradColor1) + getHexLuminance(bgGradColor2)) / 2 > 0.55
          : bgMode === 'aurora'
            ? wp.isLight && !isDark
            : bgMode === 'image' && matchedGalleryItem?.isLight !== undefined
              ? matchedGalleryItem.isLight
              : bgMode === 'image' && detectedImageIsLight !== null && detectedImageIsLight !== undefined
                ? detectedImageIsLight
                : !isDark;

  const desktopBackground =
    bgMode === 'uxigl' && activeUxiglWp
      ? `url("${activeUxiglWp.image}") center / cover no-repeat`
      : bgMode === 'solid'
        ? solidBgColor
        : bgMode === 'gradient'
          ? `linear-gradient(135deg, ${bgGradColor1} 0%, ${bgGradColor2} 100%)`
          : bgMode === 'image' && activeImageSrc
            ? `url("${activeImageSrc}") center / cover no-repeat`
            : isDark
              ? 'linear-gradient(160deg, #050811 0%, #0b1222 55%, #111827 100%)'
              : wp.fallbackCss;

  const barTextColor = effectiveIsLightBg ? '#0f172a' : '#ffffff';
  const glassFactor = glassIntensity / 100;
  // GlassCard methodology: light default tint ~0.85, dark default tint ~0.62 (#282828), reaching 1.0 (opaque) at 100%
  const glassOpacity = isDark
    ? Math.max(0.28, Math.min(1, 0.28 + glassFactor * 0.72))
    : Math.max(0.35, Math.min(1, 0.35 + glassFactor * 0.65));
  const glassBlur =
    qualityMode === 'performance'
      ? Math.min(12, Math.round(2 + glassFactor * 10))
      : Math.min(20, Math.round(3 + glassFactor * 15));

  const chromeBarBg = isDark
    ? `rgba(10, 15, 28, ${(0.38 + glassFactor * 0.36).toFixed(2)})`
    : `rgba(255, 255, 255, ${(0.34 + glassFactor * 0.36).toFixed(2)})`;
  const chromeText = isDark ? '#f8fafc' : '#0f172a';
  const chromeBorder = isDark
    ? '1px solid rgba(255, 255, 255, 0.14)'
    : '1px solid rgba(255, 255, 255, 0.56)';
  const chromePillBg = isDark
    ? `rgba(15, 23, 42, ${(0.42 + glassFactor * 0.32).toFixed(2)})`
    : `rgba(255, 255, 255, ${(0.46 + glassFactor * 0.32).toFixed(2)})`;

  return {
    effectiveIsLightBg,
    desktopBackground,
    barTextColor,
    glassOpacity,
    glassBlur,
    chromeBarBg,
    chromeText,
    chromeBorder,
    chromePillBg,
  };
}
