import type { IsoFacility, IsoGridCoord, IsoGridSpan } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — 2:1 ISOMETRIC PROJECTION & MULTI-TILE DEPTH MATH
 * ============================================================================
 */

export const ISO_TILE_W = 136;
export const ISO_TILE_H = 68;
/** Matches locked 2:1 diamond template (diamond width = 760/1024 = 0.7422 of quad) */
export const ISO_SPRITE_SIZE = 166;
export const ISO_SPRITE_ANCHOR_Y = 0.674;
export const ISO_SPRITE_Y_OFFSET = 20;

export interface IsoWorldPoint {
  wx: number;
  wy: number;
}

export interface IsoScreenPoint {
  sx: number;
  sy: number;
}

export interface IsoCameraState {
  x: number;
  y: number;
  zoom: number;
}

export function gridToWorld(gx: number, gy: number): IsoWorldPoint {
  return {
    wx: (gx - gy) * (ISO_TILE_W * 0.5),
    wy: (gx + gy) * (ISO_TILE_H * 0.5),
  };
}

/** World center of an anchor cell with footprint `span x span` (1, 2, or 3). */
export function footprintCenterWorld(
  anchor: IsoGridCoord,
  span: IsoGridSpan = 1,
): IsoWorldPoint {
  const offset = (span - 1) * 0.5;
  return gridToWorld(anchor.gx + offset, anchor.gy + offset);
}

/** Visual sprite pixel dimension for a given tile span (exact proportional scaling). */
export function spriteSizeForSpan(span: IsoGridSpan = 1): number {
  return ISO_SPRITE_SIZE * span;
}

export function worldToGrid(wx: number, wy: number): IsoGridCoord {
  const halfW = ISO_TILE_W * 0.5;
  const halfH = ISO_TILE_H * 0.5;
  const gx = Math.round((wx / halfW + wy / halfH) * 0.5);
  const gy = Math.round((wy / halfH - wx / halfW) * 0.5);
  return { gx, gy };
}

export function worldToScreen(
  wx: number,
  wy: number,
  camera: IsoCameraState,
  viewportW: number,
  viewportH: number,
): IsoScreenPoint {
  return {
    sx: (wx - camera.x) * camera.zoom + viewportW * 0.5,
    sy: (wy - camera.y) * camera.zoom + viewportH * 0.5,
  };
}

export function screenToWorld(
  sx: number,
  sy: number,
  camera: IsoCameraState,
  viewportW: number,
  viewportH: number,
): IsoWorldPoint {
  return {
    wx: (sx - viewportW * 0.5) / camera.zoom + camera.x,
    wy: (sy - viewportH * 0.5) / camera.zoom + camera.y,
  };
}

export function screenToGrid(
  sx: number,
  sy: number,
  camera: IsoCameraState,
  viewportW: number,
  viewportH: number,
): IsoGridCoord {
  const { wx, wy } = screenToWorld(sx, sy, camera, viewportW, viewportH);
  return worldToGrid(wx, wy);
}

/** Painter's algorithm sort: back-to-front by front-most corner (gx + gy + span). */
export function sortFacilitiesByDepth(
  facilities: readonly IsoFacility[],
): IsoFacility[] {
  return [...facilities].sort((a, b) => {
    const sa = a.span ?? 1;
    const sb = b.span ?? 1;
    const da = a.grid.gx + a.grid.gy + (sa - 1);
    const db = b.grid.gx + b.grid.gy + (sb - 1);
    if (da !== db) return da - db;
    return a.grid.gx - b.grid.gx;
  });
}

export function hitTestFacility(
  wx: number,
  wy: number,
  facilities: readonly IsoFacility[],
): IsoFacility | null {
  const sorted = sortFacilitiesByDepth(facilities);

  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    const f = sorted[i];
    const span = f.span ?? 1;
    const center = footprintCenterWorld(f.grid, span);
    const spriteSz = spriteSizeForSpan(span);
    const halfHitW = ISO_TILE_W * 0.48 * span;
    const hitTop = spriteSz * 0.56;
    const hitBottom = ISO_TILE_H * 0.45 * span;
    const dx = Math.abs(wx - center.wx);
    const dy = wy - center.wy;
    if (dx <= halfHitW && dy >= -hitTop && dy <= hitBottom) {
      return f;
    }
  }
  return null;
}

export function hexToRgba(hex: string, alpha = 1): [number, number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return [0.06, 0.72, 0.85, alpha];
  return [
    ((num >> 16) & 255) / 255,
    ((num >> 8) & 255) / 255,
    (num & 255) / 255,
    alpha,
  ];
}
