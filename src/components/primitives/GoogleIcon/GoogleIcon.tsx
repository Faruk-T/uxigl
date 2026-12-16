import React from 'react';
import type {
  ComponentSize,
  IdentifiableProps,
  SemanticTone,
} from '../../../core/contracts/ComponentContracts';
import type { GoogleIconStyle } from '../../../core/contracts/ThemeContract';
import { renderGoogleIconFallback } from './googleIconSvgFallback';

export interface GoogleIconProps extends IdentifiableProps {
  /** Official Google Material Symbol ligature name (e.g. 'auto_awesome', 'dashboard', 'palette', 'bolt') */
  name: string;
  /** Variable font family variant ('rounded' | 'outlined' | 'sharp'). Defaults to active theme iconStyle */
  iconStyle?: GoogleIconStyle;
  /** Variable FILL axis (true = 1, false = 0). Defaults to active theme iconFilled */
  filled?: boolean;
  /** Variable weight axis (100..700). Defaults to active theme iconWeight */
  weight?: number;
  /** Variable grade axis (-25..200). Defaults to active theme optical grade */
  grade?: number;
  /** Semantic size preset ('xs' | 'sm' | 'md' | 'lg') or exact pixel number */
  size?: ComponentSize | number;
  /** Optional semantic color tone */
  tone?: SemanticTone | 'inherit' | 'muted';
  /** Accessible title (if omitted, icon is treated as decorative aria-hidden) */
  title?: string;
}

const MATERIAL_SYMBOLS_HREF =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&family=Material+Symbols+Sharp:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap';

const MATERIAL_SYMBOL_FAMILIES = new Set([
  'Material Symbols Outlined',
  'Material Symbols Rounded',
  'Material Symbols Sharp',
]);

let stylesheetInjected = false;
const requestedFamilies = new Set<string>();
const fontLoadSubscribers = new Set<() => void>();
const ligatureMeasurementCache = new Map<string, boolean>();
let sharedMeasureCanvas: HTMLCanvasElement | null = null;

/** Validates that an icon name is a well-formed Google Material Symbols ligature token. */
export function isValidMaterialSymbolName(name: string): boolean {
  const trimmed = name.trim();
  return /^[a-z][a-z0-9_]*$/.test(trimmed);
}

function resolveWantedMaterialFamily(iconStyle?: GoogleIconStyle): string {
  if (iconStyle === 'outlined') return 'Material Symbols Outlined';
  if (iconStyle === 'sharp') return 'Material Symbols Sharp';
  if (iconStyle === 'rounded') return 'Material Symbols Rounded';

  if (typeof document !== 'undefined' && document.documentElement?.style) {
    const raw = document.documentElement.style
      .getPropertyValue('--uxu-icon-font-family')
      .replace(/['"]/g, '')
      .trim();
    if (MATERIAL_SYMBOL_FAMILIES.has(raw)) {
      return raw;
    }
  }

  return 'Material Symbols Rounded';
}

function checkMaterialFontActuallyReady(iconStyle?: GoogleIconStyle): boolean {
  if (typeof document === 'undefined' || !('fonts' in document) || !document.fonts) {
    return false;
  }
  try {
    const wantedFamily = resolveWantedMaterialFamily(iconStyle);

    let hasLoadedFace = false;
    for (const face of Array.from(document.fonts)) {
      const cleanFamily = String(face.family || '').replace(/['"]/g, '').trim();
      if (cleanFamily === wantedFamily && face.status === 'loaded') {
        hasLoadedFace = true;
        break;
      }
    }
    if (!hasLoadedFace) return false;

    if (typeof document.fonts.check === 'function') {
      try {
        if (!document.fonts.check(`20px "${wantedFamily}"`)) {
          return false;
        }
      } catch {
        // fallback to face.status check above
      }
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * Verifies in real browser environments that the Material Symbols font actually shapes
 * the ligature into a single ~1em icon glyph rather than rendering raw clipped text
 * (e.g. `:al`, `v`, `los`). Returns true when Canvas 2D measurement is unavailable
 * (SSR/JSDOM) so font-mock tests continue working deterministically.
 */
function isLigatureRenderedAsSingleGlyph(name: string, wantedFamily: string): boolean {
  if (typeof document === 'undefined') return true;
  const cacheKey = `${wantedFamily}::${name}`;
  const cached = ligatureMeasurementCache.get(cacheKey);
  if (cached !== undefined) return cached;

  try {
    if (!sharedMeasureCanvas) {
      sharedMeasureCanvas = document.createElement('canvas');
    }
    const ctx = sharedMeasureCanvas.getContext('2d');
    if (!ctx || typeof ctx.measureText !== 'function') {
      return true;
    }

    const probeSize = 24;
    ctx.font = `${probeSize}px "${wantedFamily}"`;
    const baselineWidth = ctx.measureText('settings').width;
    if (!Number.isFinite(baselineWidth) || baselineWidth <= 0) {
      return true;
    }

    // If a known multi-character Material Symbol does not collapse to ~1em,
    // ligatures are inactive or the font face fell back to a text font.
    if (baselineWidth > probeSize * 1.6) {
      ligatureMeasurementCache.set(cacheKey, false);
      return false;
    }

    const glyphWidth = ctx.measureText(name).width;
    const isSingleGlyph = Number.isFinite(glyphWidth) && glyphWidth > 0 && glyphWidth <= probeSize * 1.6;
    ligatureMeasurementCache.set(cacheKey, isSingleGlyph);
    return isSingleGlyph;
  } catch {
    return true;
  }
}

function notifySubscribers(): void {
  ligatureMeasurementCache.clear();
  document.documentElement.classList.remove('uxu-icon-fonts-loading');
  document.documentElement.classList.add('uxu-icon-fonts-loaded');
  fontLoadSubscribers.forEach((cb) => cb());
}

function ensureMaterialSymbolsStylesheet(iconStyle?: GoogleIconStyle): void {
  if (typeof document === 'undefined') return;

  const wantedFamily = resolveWantedMaterialFamily(iconStyle);

  if (!stylesheetInjected) {
    stylesheetInjected = true;

    const existing = document.querySelector(
      'link[href*="Material+Symbols+Outlined"], link[href*="Material+Symbols+Rounded"], link[href*="Material+Symbols+Sharp"]'
    );
    if (!existing && document.head) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = MATERIAL_SYMBOLS_HREF;
      document.head.appendChild(link);
    }

    if ('fonts' in document && document.fonts) {
      document.fonts.addEventListener?.('loadingdone', notifySubscribers);
    }
  }

  if (checkMaterialFontActuallyReady(iconStyle)) {
    return;
  }

  if (
    !requestedFamilies.has(wantedFamily) &&
    'fonts' in document &&
    typeof document.fonts.load === 'function'
  ) {
    requestedFamilies.add(wantedFamily);
    document.fonts
      .load(`20px "${wantedFamily}"`)
      .then(() => {
        if (checkMaterialFontActuallyReady(iconStyle)) {
          notifySubscribers();
        }
      })
      .catch(() => {});
  }
}

export const GoogleIcon: React.FC<GoogleIconProps> = ({
  id,
  className = '',
  style,
  name,
  iconStyle,
  filled,
  weight,
  grade,
  size = 'md',
  tone = 'inherit',
  title,
  'data-testid': dataTestId,
}) => {
  const normalizedName = typeof name === 'string' ? name.trim() : '';
  const validLigature = isValidMaterialSymbolName(normalizedName);

  const [fontReady, setFontReady] = React.useState<boolean>(() =>
    checkMaterialFontActuallyReady(iconStyle)
  );

  React.useEffect(() => {
    ensureMaterialSymbolsStylesheet(iconStyle);
    const readyNow = checkMaterialFontActuallyReady(iconStyle);
    setFontReady(readyNow);
    if (readyNow) {
      return;
    }
    const onReady = () => {
      if (checkMaterialFontActuallyReady(iconStyle)) {
        setFontReady(true);
      }
    };
    fontLoadSubscribers.add(onReady);
    return () => {
      fontLoadSubscribers.delete(onReady);
    };
  }, [iconStyle, normalizedName]);

  const pxSize =
    typeof size === 'number'
      ? size
      : size === 'xs'
      ? 16
      : size === 'sm'
      ? 18
      : size === 'lg'
      ? 24
      : 20;

  const opticalSize = Math.max(20, Math.min(48, Math.round(pxSize)));
  const wantedFamily = resolveWantedMaterialFamily(iconStyle);
  const canRenderFontGlyph =
    fontReady &&
    validLigature &&
    isLigatureRenderedAsSingleGlyph(normalizedName, wantedFamily);

  if (!canRenderFontGlyph) {
    const fallbackClasses = [
      'uxu-google-icon-svg-fallback',
      tone !== 'inherit' ? `uxu-google-icon--${tone}` : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <span
        id={id}
        data-testid={dataTestId}
        className={fallbackClasses}
        role={title ? 'img' : undefined}
        aria-label={title}
        aria-hidden={title ? undefined : 'true'}
        title={title}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: `${pxSize}px`,
          height: `${pxSize}px`,
          minWidth: `${pxSize}px`,
          minHeight: `${pxSize}px`,
          lineHeight: 1,
          overflow: 'hidden',
          flexShrink: 0,
          ...style,
        }}
      >
        {renderGoogleIconFallback(normalizedName, pxSize)}
      </span>
    );
  }

  const fontFamilyOverride =
    iconStyle === 'outlined'
      ? "'Material Symbols Outlined'"
      : iconStyle === 'sharp'
      ? "'Material Symbols Sharp'"
      : iconStyle === 'rounded'
      ? "'Material Symbols Rounded'"
      : undefined;

  const classes = [
    'uxu-google-icon',
    'uxu-google-icon--ready',
    tone !== 'inherit' ? `uxu-google-icon--${tone}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      id={id}
      data-testid={dataTestId}
      className={classes}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : 'true'}
      title={title}
      style={
        {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: `${pxSize}px`,
          width: `${pxSize}px`,
          height: `${pxSize}px`,
          minWidth: `${pxSize}px`,
          minHeight: `${pxSize}px`,
          lineHeight: 1,
          overflow: 'hidden',
          textOverflow: 'clip',
          whiteSpace: 'nowrap',
          flexShrink: 0,
          fontFeatureSettings: "'liga' 1",
          fontVariantLigatures: 'normal',
          fontFamily: fontFamilyOverride ?? `var(--uxu-icon-font-family, '${wantedFamily}')`,
          ...(fontFamilyOverride
            ? { '--uxu-icon-font-family': fontFamilyOverride }
            : {}),
          ...(typeof filled === 'boolean'
            ? { '--uxu-icon-fill': filled ? '1' : '0' }
            : {}),
          ...(typeof weight === 'number'
            ? { '--uxu-icon-weight': String(weight) }
            : {}),
          ...(typeof grade === 'number'
            ? { '--uxu-icon-grade': String(grade) }
            : {}),
          '--uxu-icon-opsz': String(opticalSize),
          ...style,
        } as React.CSSProperties
      }
    >
      {normalizedName}
    </span>
  );
};
