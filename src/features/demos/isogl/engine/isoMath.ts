import type { IsoFacility, IsoGridCoord } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — 2:1 ISOMETRIC PROJECTION & DEPTH MATH
 * ============================================================================
 * Pure coordinate math shared between the WebGL renderer, hit-testing,
 * minimap, and projected label badges.
 */

export const ISO_TILE_W = 136;
export const ISO_TILE_H = 68;
export const ISO_SPRITE_SIZE = 152;
export const ISO_SPRITE_Y_OFFSET = 22;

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

/** Painter's algorithm sort: back-to-front by (gx + gy), tie-break by gx. */
export function sortFacilitiesByDepth(
  facilities: readonly IsoFacility[],
): IsoFacility[] {
  return [...facilities].sort((a, b) => {
    const da = a.grid.gx + a.grid.gy;
    const db = b.grid.gx + b.grid.gy;
    if (da !== db) return da - db;
    return a.grid.gx - b.grid.gx;
  });
}

/**
 * Hit-test facilities in reverse depth order (front-most first) using a
 * generous bounding box around each isometric building sprite.
 */
export function hitTestFacility(
  wx: number,
  wy: number,
  facilities: readonly IsoFacility[],
): IsoFacility | null {
  const sorted = sortFacilitiesByDepth(facilities);
  const halfHitW = ISO_TILE_W * 0.48;
  const hitTop = ISO_SPRITE_SIZE * 0.56;
  const hitBottom = ISO_TILE_H * 0.45;

  for (let i = sorted.length - 1; i >= 0; i -= 1) {
    const f = sorted[i];
    const center = gridToWorld(f.grid.gx, f.grid.gy);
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
