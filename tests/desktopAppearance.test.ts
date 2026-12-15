import { describe, expect, it } from 'vitest';
import { computeDesktopAppearance } from '../src/features/osgl/desktopAppearance';
import { UXIGL_WALLPAPERS } from '../src/features/demos/osgl/useDesktopPersistence';

const BASE_INPUT = {
  wallpaper: 'dijios-oxford' as const,
  bgMode: 'uxigl' as const,
  solidBgColor: '#0f172a',
  bgGradColor1: '#0f172a',
  bgGradColor2: '#1e293b',
  customBgUrl: '',
  uploadedBgDataUrl: '',
  useWebGLAurora: false,
  isDark: true,
  glassIntensity: 50,
  qualityMode: 'quality' as const,
};

describe('computeDesktopAppearance (uxiGL wallpaper mode)', () => {
  it('applies the selected uxiGL dark wallpaper to desktopBackground', () => {
    // Arrange
    const nebula = UXIGL_WALLPAPERS.find((w) => w.id === 'uxigl-dark-nebula')!;

    // Act
    const result = computeDesktopAppearance({
      ...BASE_INPUT,
      customBgUrl: nebula.image,
    });

    // Assert
    expect(result.desktopBackground).toBe(`url("${nebula.image}") center / cover no-repeat`);
    expect(result.effectiveIsLightBg).toBe(false);
    expect(result.barTextColor).toBe('#ffffff');
  });

  it('applies light text/bar contrast when a light uxiGL wallpaper is selected', () => {
    // Arrange
    const porcelain = UXIGL_WALLPAPERS.find((w) => w.id === 'uxigl-light-porcelain')!;

    // Act
    const result = computeDesktopAppearance({
      ...BASE_INPUT,
      customBgUrl: porcelain.image,
    });

    // Assert
    expect(result.desktopBackground).toBe(`url("${porcelain.image}") center / cover no-repeat`);
    expect(result.effectiveIsLightBg).toBe(true);
    expect(result.barTextColor).toBe('#0f172a');
  });

  it('falls back to the first uxiGL wallpaper when customBgUrl does not match any preset', () => {
    // Arrange
    const defaultWp = UXIGL_WALLPAPERS[0];

    // Act
    const result = computeDesktopAppearance({
      ...BASE_INPUT,
      customBgUrl: '',
    });

    // Assert
    expect(result.desktopBackground).toBe(`url("${defaultWp.image}") center / cover no-repeat`);
    expect(result.effectiveIsLightBg).toBe(defaultWp.isLight);
  });

  it('produces fully opaque glassOpacity (1.0) when glassIntensity is 100 in both light and dark modes', () => {
    // Arrange & Act
    const darkMax = computeDesktopAppearance({ ...BASE_INPUT, isDark: true, glassIntensity: 100 });
    const lightMax = computeDesktopAppearance({ ...BASE_INPUT, isDark: false, glassIntensity: 100 });

    // Assert
    expect(darkMax.glassOpacity).toBe(1);
    expect(lightMax.glassOpacity).toBe(1);
  });
});
