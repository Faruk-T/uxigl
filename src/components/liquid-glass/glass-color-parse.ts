export type FastRgba = [number, number, number, number];

const HEX_RE = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGB_COMMA_RE =
  /^rgba?\(\s*([+-]?\d*\.?\d+%?)\s*,\s*([+-]?\d*\.?\d+%?)\s*,\s*([+-]?\d*\.?\d+%?)(?:\s*,\s*([+-]?\d*\.?\d+%?))?\s*\)$/i;
const RGB_SPACE_RE =
  /^rgba?\(\s*([+-]?\d*\.?\d+%?)\s+([+-]?\d*\.?\d+%?)\s+([+-]?\d*\.?\d+%?)(?:\s*\/\s*([+-]?\d*\.?\d+%?))?\s*\)$/i;

function clamp01(value: number): number {
  return value <= 0 ? 0 : value >= 1 ? 1 : value;
}

function parseChannel(token: string): number {
  if (token.endsWith('%')) {
    return clamp01(Number.parseFloat(token) / 100);
  }
  return clamp01(Number.parseFloat(token) / 255);
}

function parseAlpha(token: string | undefined): number {
  if (token === undefined) return 1;
  if (token.endsWith('%')) {
    return clamp01(Number.parseFloat(token) / 100);
  }
  return clamp01(Number.parseFloat(token));
}

function parseHex(hex: string): FastRgba {
  if (hex.length === 3 || hex.length === 4) {
    const r = Number.parseInt(hex[0] + hex[0], 16) / 255;
    const g = Number.parseInt(hex[1] + hex[1], 16) / 255;
    const b = Number.parseInt(hex[2] + hex[2], 16) / 255;
    const a = hex.length === 4 ? Number.parseInt(hex[3] + hex[3], 16) / 255 : 1;
    return [r, g, b, a];
  }
  const r = Number.parseInt(hex.slice(0, 2), 16) / 255;
  const g = Number.parseInt(hex.slice(2, 4), 16) / 255;
  const b = Number.parseInt(hex.slice(4, 6), 16) / 255;
  const a = hex.length === 8 ? Number.parseInt(hex.slice(6, 8), 16) / 255 : 1;
  return [r, g, b, a];
}

/**
 * Parses common CSS color strings (`#hex`, `rgb/rgba`, `transparent`, `black`, `white`)
 * without DOM mutation, `getComputedStyle`, or Canvas2D `getImageData` readbacks.
 * Returns `null` for complex syntax (`var()`, `color-mix()`, `oklch()`, `hsl()`, etc.).
 */
export function parseFastCssColor(css: string): FastRgba | null {
  const trimmed = css.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  if (lower === 'transparent') return [0, 0, 0, 0];
  if (lower === 'black') return [0, 0, 0, 1];
  if (lower === 'white') return [1, 1, 1, 1];

  const hexMatch = HEX_RE.exec(trimmed);
  if (hexMatch) return parseHex(hexMatch[1]);

  const rgbMatch = RGB_COMMA_RE.exec(trimmed) ?? RGB_SPACE_RE.exec(trimmed);
  if (rgbMatch) {
    return [
      parseChannel(rgbMatch[1]),
      parseChannel(rgbMatch[2]),
      parseChannel(rgbMatch[3]),
      parseAlpha(rgbMatch[4]),
    ];
  }

  return null;
}
