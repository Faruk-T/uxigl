import type { IconBgStyle, OSWorkspaceApp, WindowControlsSide, WindowHeaderColorMode } from './types';

export interface ResolvedWindowHeaderStyle {
  background?: string;
  backgroundColor?: string;
  textColor: string;
  mutedTextColor: string;
  borderBottom: string;
  textShadow?: string;
  isVibrant: boolean;
}

const COLOR_TOKEN_RE = /#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)/g;

export function extractGradientStops(gradient: string | undefined, fallback: string): [string, string] {
  if (!gradient) return [fallback, fallback];
  const matches = gradient.match(COLOR_TOKEN_RE);
  if (!matches || matches.length === 0) return [fallback, fallback];
  if (matches.length === 1) return [matches[0], matches[0]];
  return [matches[0], matches[matches.length - 1]];
}

function resolveAccentSource({
  app,
  iconBgStyle,
  primaryColor,
  iconBgColor,
  iconGradColor1,
  iconGradColor2,
}: {
  app: OSWorkspaceApp;
  iconBgStyle: IconBgStyle;
  primaryColor: string;
  iconBgColor?: string;
  iconGradColor1?: string;
  iconGradColor2?: string;
}): { fullBackground: string; stop1: string; stop2: string } {
  if (iconBgStyle === 'gradient') {
    const g1 = iconGradColor1?.trim() || '#3b82f6';
    const g2 = iconGradColor2?.trim() || '#ec4899';
    return {
      fullBackground: `linear-gradient(135deg, ${g1}, ${g2})`,
      stop1: g1,
      stop2: g2,
    };
  }
  if (iconBgStyle === 'mono') {
    const monoBg = iconBgColor?.trim() || primaryColor;
    return {
      fullBackground: monoBg,
      stop1: monoBg,
      stop2: monoBg,
    };
  }
  if (iconBgStyle === 'sun') {
    return {
      fullBackground: 'linear-gradient(135deg, rgba(251, 191, 36, 0.96), rgba(249, 115, 22, 0.94), rgba(244, 63, 94, 0.92))',
      stop1: '#f59e0b',
      stop2: '#f43f5e',
    };
  }
  // 'vivid' (Çok Renkli) ve 'glass'/'soft' modlarında uygulamanın kendi benzersiz simge arka planı kullanılır
  const [stop1, stop2] = extractGradientStops(app.gradient, primaryColor);
  return {
    fullBackground: app.gradient || `linear-gradient(135deg, ${primaryColor}, ${primaryColor})`,
    stop1,
    stop2,
  };
}

export function shouldUseTrafficLightPill(
  mode: WindowHeaderColorMode | undefined,
  controlsSide: WindowControlsSide | undefined
): boolean {
  if (mode === 'full') return true;
  if (mode === 'left-gradient') return controlsSide === 'left';
  if (mode === 'right-gradient') return controlsSide === 'right';
  return false;
}

export function resolveWindowHeaderStyle({
  mode = 'full',
  app,
  iconBgStyle,
  primaryColor,
  isDark,
  iconBgColor,
  iconGradColor1,
  iconGradColor2,
  iconColor,
  isFocused,
  paletteTokens,
}: {
  mode?: WindowHeaderColorMode;
  app: OSWorkspaceApp;
  iconBgStyle: IconBgStyle;
  primaryColor: string;
  isDark: boolean;
  iconBgColor?: string;
  iconGradColor1?: string;
  iconGradColor2?: string;
  iconColor?: string;
  isFocused: boolean;
  paletteTokens: {
    surfaceTonal: string;
    borderSubtle: string;
    textPrimary: string;
  };
}): ResolvedWindowHeaderStyle {
  const neutralBg = isFocused
    ? `color-mix(in srgb, ${paletteTokens.surfaceTonal} 72%, transparent)`
    : `color-mix(in srgb, ${paletteTokens.surfaceTonal} 42%, transparent)`;

  if (mode === 'default') {
    return {
      backgroundColor: neutralBg,
      textColor: paletteTokens.textPrimary,
      mutedTextColor: paletteTokens.textPrimary,
      borderBottom: `1px solid ${paletteTokens.borderSubtle}`,
      isVibrant: false,
    };
  }

  const { fullBackground, stop1, stop2 } = resolveAccentSource({
    app,
    iconBgStyle,
    primaryColor,
    iconBgColor,
    iconGradColor1,
    iconGradColor2,
  });

  const vibrantTextColor = iconColor?.trim() || '#ffffff';
  const vibrantMutedColor =
    vibrantTextColor === '#ffffff' ? 'rgba(255, 255, 255, 0.85)' : vibrantTextColor;

  if (mode === 'full') {
    return {
      background: fullBackground,
      textColor: vibrantTextColor,
      mutedTextColor: vibrantMutedColor,
      borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.24)',
      isVibrant: true,
    };
  }

  if (mode === 'right-gradient') {
    return {
      background: `linear-gradient(90deg, ${neutralBg} 0%, color-mix(in srgb, ${stop1} ${isDark ? 36 : 26}%, transparent) 52%, ${stop2} 100%)`,
      textColor: paletteTokens.textPrimary,
      mutedTextColor: paletteTokens.textPrimary,
      borderBottom: `1px solid ${paletteTokens.borderSubtle}`,
      isVibrant: false,
    };
  }

  if (mode === 'left-gradient') {
    return {
      background: `linear-gradient(90deg, ${stop1} 0%, color-mix(in srgb, ${stop2} ${isDark ? 44 : 34}%, transparent) 54%, ${neutralBg} 100%)`,
      textColor: vibrantTextColor,
      mutedTextColor: vibrantMutedColor,
      borderBottom: `1px solid ${paletteTokens.borderSubtle}`,
      textShadow: '0 1px 2px rgba(0, 0, 0, 0.28)',
      isVibrant: true,
    };
  }

  // 'soft-gradient'
  const mixStart = isDark ? 28 : 18;
  const mixEnd = isDark ? 20 : 12;
  return {
    background: `linear-gradient(135deg, color-mix(in srgb, ${stop1} ${mixStart}%, ${paletteTokens.surfaceTonal}) 0%, color-mix(in srgb, ${stop2} ${mixEnd}%, ${paletteTokens.surfaceTonal}) 100%)`,
    textColor: paletteTokens.textPrimary,
    mutedTextColor: paletteTokens.textPrimary,
    borderBottom: `1px solid color-mix(in srgb, ${stop1} 26%, ${paletteTokens.borderSubtle})`,
    isVibrant: false,
  };
}
