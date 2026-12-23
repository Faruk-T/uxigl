import { useEffect } from 'react';
import { OS_WALLPAPERS, type OSWallpaperId } from '../OSGLEngine';
import { OSGL_STATE_KEY, type BgMode, type PersistedOSGLState, type QualityMode } from './types';

export function isLightHex(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
}

export interface UxiGLWallpaperItem {
  id: string;
  name: string;
  description: string;
  image: string;
  fallbackImage: string;
  isLight: boolean;
}

const UXIGL_WALLPAPER_CDN = 'https://uxigl.truncgil.com/wallpapers';

export const UXIGL_WALLPAPERS: UxiGLWallpaperItem[] = [
  {
    id: 'uxigl-dark-obsidian',
    name: 'Obsidyen Cam',
    description: 'Derin obsidyen ve elektrik mavisi 3D cam dalgalar',
    image: '/wallpapers/uxigl-dark-obsidian.jpg',
    fallbackImage: `${UXIGL_WALLPAPER_CDN}/uxigl-dark-obsidian.jpg`,
    isLight: false,
  },
  {
    id: 'uxigl-dark-nebula',
    name: 'Zümrüt Nebula',
    description: 'Koyu antrasit-mor ve zümrüt yeşili akışkan şeritler',
    image: '/wallpapers/uxigl-dark-nebula.jpg',
    fallbackImage: `${UXIGL_WALLPAPER_CDN}/uxigl-dark-nebula.jpg`,
    isLight: false,
  },
  {
    id: 'uxigl-light-porcelain',
    name: 'Porselen Buz',
    description: 'Aydınlık porselen beyazı ve buz mavisi cam kıvrımlar',
    image: '/wallpapers/uxigl-light-porcelain.jpg',
    fallbackImage: `${UXIGL_WALLPAPER_CDN}/uxigl-light-porcelain.jpg`,
    isLight: true,
  },
  {
    id: 'uxigl-light-sunrise',
    name: 'Şafak İnci',
    description: 'Sıcak inci kremi ve kehribar-gül kuvarsı dalgalar',
    image: '/wallpapers/uxigl-light-sunrise.jpg',
    fallbackImage: `${UXIGL_WALLPAPER_CDN}/uxigl-light-sunrise.jpg`,
    isLight: true,
  },
];

export function computeDesktopAppearance({
  wallpaper,
  bgMode,
  solidBgColor,
  bgGradColor1,
  bgGradColor2,
  customBgUrl,
  uploadedBgDataUrl,
  useWebGLAurora,
  isDark,
  glassIntensity,
  qualityMode,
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
}) {
  const wp = OS_WALLPAPERS[wallpaper];
  const activeImageSrc = uploadedBgDataUrl || customBgUrl.trim();
  const activeUxiglWp =
    UXIGL_WALLPAPERS.find((item) => item.image === customBgUrl.trim()) ?? UXIGL_WALLPAPERS[0];
  const effectiveIsLightBg =
    bgMode === 'uxigl'
      ? activeUxiglWp.isLight
      : bgMode === 'solid'
      ? isLightHex(solidBgColor)
      : bgMode === 'gradient'
      ? isLightHex(bgGradColor1) && isLightHex(bgGradColor2)
      : bgMode === 'aurora'
      ? wp.isLight && (useWebGLAurora || !isDark)
      : false;
  const desktopBackground =
    bgMode === 'uxigl'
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
  const barTextColor = effectiveIsLightBg ? '#0f172a' : '#f8fafc';

  const glassFactor = Math.max(0, Math.min(1, glassIntensity / 100));
  const glassOpacity = isDark
    ? Math.max(0.28, Math.min(1, 0.28 + glassFactor * 0.72))
    : Math.max(0.35, Math.min(1, 0.35 + glassFactor * 0.65));
  const glassBlur =
    qualityMode === 'performance'
      ? Math.min(12, Math.round(2 + glassFactor * 10))
      : Math.min(20, Math.round(3 + glassFactor * 15));

  const chromeBarBg = isDark
    ? `rgba(10, 15, 28, ${(0.36 + glassFactor * 0.38).toFixed(2)})`
    : `rgba(255, 255, 255, ${(0.32 + glassFactor * 0.38).toFixed(2)})`;
  const chromeText = isDark ? '#f8fafc' : '#0f172a';
  const chromeBorder = isDark
    ? '1px solid rgba(255, 255, 255, 0.14)'
    : '1px solid rgba(255, 255, 255, 0.52)';
  const chromePillBg = isDark
    ? `rgba(15, 23, 42, ${(0.40 + glassFactor * 0.32).toFixed(2)})`
    : `rgba(255, 255, 255, ${(0.42 + glassFactor * 0.34).toFixed(2)})`;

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

export function useOSGLPersistence(payload: PersistedOSGLState) {
  const serialized = JSON.stringify(payload);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(OSGL_STATE_KEY, serialized);
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }, [serialized]);
}

