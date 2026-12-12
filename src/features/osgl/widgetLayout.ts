import {
  WIDGET_GRID_STEP,
  WIDGET_MAX_HEIGHT,
  WIDGET_MAX_WIDTH,
  WIDGET_MIN_HEIGHT,
  WIDGET_MIN_WIDTH,
  type WidgetPosition,
  type WidgetSize,
} from './types';
import type { MagneticGuideLine } from './windowGeometry';
export type { MagneticGuideLine };

export const WIDGET_MAGNETIC_MARGIN = 16;
export const WIDGET_MAGNETIC_SNAP_THRESHOLD = 14;

const MIN_X = 16;
const MIN_Y = 14;
const RIGHT_SAFE_INSET = 20;
const BOTTOM_DOCK_RESERVE = 84;

export interface WidgetLayoutItem {
  id: string;
  pos: WidgetPosition;
  size: WidgetSize;
  /** Kullanıcının o an sürüklediği/boyutlandırdığı widget yerinde kalır, diğerleri ondan kaçar. */
  locked?: boolean;
}

export interface WidgetNeighborRect {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WidgetMagneticSnapResult {
  x: number;
  y: number;
  snappedX: boolean;
  snappedY: boolean;
  guides: MagneticGuideLine[];
}

export interface WidgetResizeMagneticSnapResult {
  width: number;
  height: number;
  snappedW: boolean;
  snappedH: boolean;
  guides: MagneticGuideLine[];
}

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function snapWidgetToGrid(val: number): number {
  return Math.round(val / WIDGET_GRID_STEP) * WIDGET_GRID_STEP;
}

export function clampWidgetSize(
  rawW: number,
  rawH: number,
  posX: number,
  posY: number,
  viewportW: number,
  viewportH: number
): WidgetSize {
  const availW = Math.max(
    WIDGET_MIN_WIDTH,
    Math.min(WIDGET_MAX_WIDTH, viewportW - posX - RIGHT_SAFE_INSET)
  );
  const availH = Math.max(
    WIDGET_MIN_HEIGHT,
    Math.min(WIDGET_MAX_HEIGHT, viewportH - posY - BOTTOM_DOCK_RESERVE)
  );
  return {
    width: Math.max(WIDGET_MIN_WIDTH, Math.min(rawW, availW)),
    height: Math.max(WIDGET_MIN_HEIGHT, Math.min(rawH, availH)),
  };
}

export function clampWidgetPosition(
  rawX: number,
  rawY: number,
  width: number,
  height: number,
  viewportW: number,
  viewportH: number
): WidgetPosition {
  const maxX = Math.max(MIN_X, viewportW - width - RIGHT_SAFE_INSET);
  const maxY = Math.max(MIN_Y, viewportH - BOTTOM_DOCK_RESERVE - height);
  return {
    x: Math.max(MIN_X, Math.min(rawX, maxX)),
    y: Math.max(MIN_Y, Math.min(rawY, maxY)),
  };
}

function intersectsWithMargin(a: Rect, b: Rect, margin = WIDGET_MAGNETIC_MARGIN): boolean {
  return (
    a.x < b.x + b.w + margin &&
    a.x + a.w + margin > b.x &&
    a.y < b.y + b.h + margin &&
    a.y + a.h + margin > b.y
  );
}

function rangesOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number, slop = 0): boolean {
  return aStart < bEnd + slop && aEnd + slop > bStart;
}

/**
 * Sürüklenen masaüstü widget'ı için komşu widget'lara ve ekran kenarlarına göre
 * manyetik boşluk (16px magnetic margin) ve kenar hizalama (left/right/top/bottom) hesaplar.
 * Widget'ların birbirine sıfır/bitişik (0–15px) yapışmasını engeller.
 */
export function computeWidgetMagneticSnap(params: {
  rawX: number;
  rawY: number;
  width: number;
  height: number;
  neighbors: WidgetNeighborRect[];
  viewportW: number;
  viewportH: number;
  margin?: number;
  threshold?: number;
}): WidgetMagneticSnapResult {
  const {
    rawX,
    rawY,
    width,
    height,
    neighbors,
    viewportW,
    viewportH,
    margin = WIDGET_MAGNETIC_MARGIN,
    threshold = WIDGET_MAGNETIC_SNAP_THRESHOLD,
  } = params;

  const maxX = Math.max(MIN_X, viewportW - width - RIGHT_SAFE_INSET);
  const maxY = Math.max(MIN_Y, viewportH - BOTTOM_DOCK_RESERVE - height);
  const clamped = clampWidgetPosition(rawX, rawY, width, height, viewportW, viewportH);
  let bestX = clamped.x;
  let bestY = clamped.y;
  let bestDx = threshold + 1;
  let bestDy = threshold + 1;
  let guideX: MagneticGuideLine | null = null;
  let guideY: MagneticGuideLine | null = null;

  const considerX = (targetX: number, guide: MagneticGuideLine) => {
    if (targetX < MIN_X || targetX > maxX) return;
    const dist = Math.abs(clamped.x - targetX);
    if (dist <= threshold && dist < bestDx) {
      bestDx = dist;
      bestX = targetX;
      guideX = guide;
    }
  };

  const considerY = (targetY: number, guide: MagneticGuideLine) => {
    if (targetY < MIN_Y || targetY > maxY) return;
    const dist = Math.abs(clamped.y - targetY);
    if (dist <= threshold && dist < bestDy) {
      bestDy = dist;
      bestY = targetY;
      guideY = guide;
    }
  };

  // Viewport safe margins
  const rightSafeX = maxX;
  considerX(MIN_X, {
    orientation: 'vertical',
    pos: MIN_X,
    start: MIN_Y,
    end: Math.max(MIN_Y + height, viewportH - BOTTOM_DOCK_RESERVE),
    kind: 'align',
  });
  considerX(rightSafeX, {
    orientation: 'vertical',
    pos: rightSafeX + width,
    start: MIN_Y,
    end: Math.max(MIN_Y + height, viewportH - BOTTOM_DOCK_RESERVE),
    kind: 'align',
  });
  considerY(MIN_Y, {
    orientation: 'horizontal',
    pos: MIN_Y,
    start: MIN_X,
    end: Math.max(MIN_X + width, viewportW - RIGHT_SAFE_INSET),
    kind: 'align',
  });

  for (const n of neighbors) {
    const nRight = n.x + n.width;
    const nBottom = n.y + n.height;
    const vSpanStart = Math.min(clamped.y, n.y);
    const vSpanEnd = Math.max(clamped.y + height, nBottom);
    const hSpanStart = Math.min(clamped.x, n.x);
    const hSpanEnd = Math.max(clamped.x + width, nRight);

    // Edge alignments (left-to-left, right-to-right, top-to-top, bottom-to-bottom)
    considerX(n.x, {
      orientation: 'vertical',
      pos: n.x,
      start: vSpanStart,
      end: vSpanEnd,
      kind: 'align',
    });
    considerX(nRight - width, {
      orientation: 'vertical',
      pos: nRight,
      start: vSpanStart,
      end: vSpanEnd,
      kind: 'align',
    });
    considerY(n.y, {
      orientation: 'horizontal',
      pos: n.y,
      start: hSpanStart,
      end: hSpanEnd,
      kind: 'align',
    });
    considerY(nBottom - height, {
      orientation: 'horizontal',
      pos: nBottom,
      start: hSpanStart,
      end: hSpanEnd,
      kind: 'align',
    });

    // Magnetic margin snaps on X when vertically overlapping/adjacent
    if (rangesOverlap(clamped.y, clamped.y + height, n.y, nBottom, margin)) {
      const rightMarginX = nRight + margin;
      const leftMarginX = n.x - margin - width;
      considerX(rightMarginX, {
        orientation: 'vertical',
        pos: Math.round(nRight + margin / 2),
        start: vSpanStart,
        end: vSpanEnd,
        kind: 'margin',
      });
      considerX(leftMarginX, {
        orientation: 'vertical',
        pos: Math.round(n.x - margin / 2),
        start: vSpanStart,
        end: vSpanEnd,
        kind: 'margin',
      });

      // Prevent resting inside the 0..margin flush band horizontally only when truly vertically overlapping
      if (bestDx > threshold && rangesOverlap(clamped.y, clamped.y + height, n.y, nBottom, margin - 1)) {
        if (clamped.x >= nRight - 4 && clamped.x < rightMarginX && rightMarginX <= maxX) {
          bestX = rightMarginX;
          bestDx = 0;
          guideX = {
            orientation: 'vertical',
            pos: Math.round(nRight + margin / 2),
            start: vSpanStart,
            end: vSpanEnd,
            kind: 'margin',
          };
        } else if (
          clamped.x + width > n.x - margin &&
          clamped.x + width <= n.x + 4 &&
          leftMarginX >= MIN_X
        ) {
          bestX = leftMarginX;
          bestDx = 0;
          guideX = {
            orientation: 'vertical',
            pos: Math.round(n.x - margin / 2),
            start: vSpanStart,
            end: vSpanEnd,
            kind: 'margin',
          };
        }
      }
    }

    // Magnetic margin snaps on Y when horizontally overlapping/adjacent
    if (rangesOverlap(bestX, bestX + width, n.x, nRight, margin)) {
      const belowMarginY = nBottom + margin;
      const aboveMarginY = n.y - margin - height;
      considerY(belowMarginY, {
        orientation: 'horizontal',
        pos: Math.round(nBottom + margin / 2),
        start: Math.min(bestX, n.x),
        end: Math.max(bestX + width, nRight),
        kind: 'margin',
      });
      considerY(aboveMarginY, {
        orientation: 'horizontal',
        pos: Math.round(n.y - margin / 2),
        start: Math.min(bestX, n.x),
        end: Math.max(bestX + width, nRight),
        kind: 'margin',
      });

      // Prevent resting inside the 0..margin flush band vertically only when truly horizontally overlapping
      if (bestDy > threshold && rangesOverlap(bestX, bestX + width, n.x, nRight, margin - 1)) {
        if (clamped.y >= nBottom - 4 && clamped.y < belowMarginY && belowMarginY <= maxY) {
          bestY = belowMarginY;
          bestDy = 0;
          guideY = {
            orientation: 'horizontal',
            pos: Math.round(nBottom + margin / 2),
            start: Math.min(bestX, n.x),
            end: Math.max(bestX + width, nRight),
            kind: 'margin',
          };
        } else if (
          clamped.y + height > n.y - margin &&
          clamped.y + height <= n.y + 4 &&
          aboveMarginY >= MIN_Y
        ) {
          bestY = aboveMarginY;
          bestDy = 0;
          guideY = {
            orientation: 'horizontal',
            pos: Math.round(n.y - margin / 2),
            start: Math.min(bestX, n.x),
            end: Math.max(bestX + width, nRight),
            kind: 'margin',
          };
        }
      }
    }
  }

  const finalClamped = clampWidgetPosition(bestX, bestY, width, height, viewportW, viewportH);
  const guides: MagneticGuideLine[] = [];
  if (guideX && finalClamped.x === bestX) guides.push(guideX);
  if (guideY && finalClamped.y === bestY) guides.push(guideY);

  return {
    x: finalClamped.x,
    y: finalClamped.y,
    snappedX: bestDx <= threshold && finalClamped.x === bestX,
    snappedY: bestDy <= threshold && finalClamped.y === bestY,
    guides,
  };
}

/**
 * Boyutlandırılan (resize) masaüstü widget'ı için komşu kenar hizalaması ve
 * komşu widget'a bitişmeden 16px manyetik boşlukta durma hesaplayıcısı.
 */
export function computeWidgetResizeMagneticSnap(params: {
  posX: number;
  posY: number;
  rawW: number;
  rawH: number;
  neighbors: WidgetNeighborRect[];
  viewportW: number;
  viewportH: number;
  margin?: number;
  threshold?: number;
}): WidgetResizeMagneticSnapResult {
  const {
    posX,
    posY,
    rawW,
    rawH,
    neighbors,
    viewportW,
    viewportH,
    margin = WIDGET_MAGNETIC_MARGIN,
    threshold = WIDGET_MAGNETIC_SNAP_THRESHOLD,
  } = params;

  const clamped = clampWidgetSize(rawW, rawH, posX, posY, viewportW, viewportH);
  let bestW = clamped.width;
  let bestH = clamped.height;
  let bestDw = threshold + 1;
  let bestDh = threshold + 1;
  let guideW: MagneticGuideLine | null = null;
  let guideH: MagneticGuideLine | null = null;

  for (const n of neighbors) {
    const nRight = n.x + n.width;
    const nBottom = n.y + n.height;

    // Match right edge alignment with neighbor in same column
    const alignW = nRight - posX;
    if (alignW >= WIDGET_MIN_WIDTH && Math.abs(clamped.width - alignW) <= threshold) {
      const dist = Math.abs(clamped.width - alignW);
      if (dist < bestDw) {
        bestDw = dist;
        bestW = alignW;
        guideW = {
          orientation: 'vertical',
          pos: nRight,
          start: Math.min(posY, n.y),
          end: Math.max(posY + clamped.height, nBottom),
          kind: 'align',
        };
      }
    }

    // Stop 16px before neighbor to the right
    if (rangesOverlap(posY, posY + clamped.height, n.y, nBottom) && n.x > posX) {
      const marginW = n.x - margin - posX;
      if (marginW >= WIDGET_MIN_WIDTH) {
        const dist = Math.abs(clamped.width - marginW);
        if (dist <= threshold || (posX + clamped.width > n.x - margin && posX + clamped.width <= n.x + 4)) {
          if (dist < bestDw || bestDw > threshold) {
            bestDw = Math.min(dist, threshold);
            bestW = marginW;
            guideW = {
              orientation: 'vertical',
              pos: Math.round(n.x - margin / 2),
              start: Math.min(posY, n.y),
              end: Math.max(posY + clamped.height, nBottom),
              kind: 'margin',
            };
          }
        }
      }
    }

    // Match bottom edge alignment with neighbor in same row
    const alignH = nBottom - posY;
    if (alignH >= WIDGET_MIN_HEIGHT && Math.abs(clamped.height - alignH) <= threshold) {
      const dist = Math.abs(clamped.height - alignH);
      if (dist < bestDh) {
        bestDh = dist;
        bestH = alignH;
        guideH = {
          orientation: 'horizontal',
          pos: nBottom,
          start: Math.min(posX, n.x),
          end: Math.max(posX + bestW, nRight),
          kind: 'align',
        };
      }
    }

    // Stop 16px above neighbor below
    if (rangesOverlap(posX, posX + bestW, n.x, nRight) && n.y > posY) {
      const marginH = n.y - margin - posY;
      if (marginH >= WIDGET_MIN_HEIGHT) {
        const dist = Math.abs(clamped.height - marginH);
        if (dist <= threshold || (posY + clamped.height > n.y - margin && posY + clamped.height <= n.y + 4)) {
          if (dist < bestDh || bestDh > threshold) {
            bestDh = Math.min(dist, threshold);
            bestH = marginH;
            guideH = {
              orientation: 'horizontal',
              pos: Math.round(n.y - margin / 2),
              start: Math.min(posX, n.x),
              end: Math.max(posX + bestW, nRight),
              kind: 'margin',
            };
          }
        }
      }
    }
  }

  const finalSize = clampWidgetSize(bestW, bestH, posX, posY, viewportW, viewportH);
  const guides: MagneticGuideLine[] = [];
  if (guideW && finalSize.width === bestW) guides.push(guideW);
  if (guideH && finalSize.height === bestH) guides.push(guideH);

  return {
    width: finalSize.width,
    height: finalSize.height,
    snappedW: bestDw <= threshold && finalSize.width === bestW,
    snappedH: bestDh <= threshold && finalSize.height === bestH,
    guides,
  };
}

function findNearestFreeRect(
  desired: Rect,
  placed: Rect[],
  maxBottomY: number,
  margin: number,
  maxRightX?: number
): WidgetPosition {
  const maxY = Math.max(MIN_Y, maxBottomY - desired.h);
  const maxX = maxRightX !== undefined ? Math.max(MIN_X, maxRightX - desired.w) : Infinity;

  const isInBounds = (x: number, y: number) =>
    x >= MIN_X && x <= maxX && y >= MIN_Y && y <= maxY;

  const isFree = (x: number, y: number) => {
    const cand: Rect = { x, y, w: desired.w, h: desired.h };
    return !placed.some((p) => intersectsWithMargin(cand, p, margin));
  };

  const startX = Math.max(MIN_X, Math.min(desired.x, maxX));
  const startY = Math.max(MIN_Y, Math.min(desired.y, maxY));

  if (isFree(startX, startY)) {
    return { x: startX, y: startY };
  }

  // Gather candidate positions pushed cleanly outside each conflicting rect (4 cardinal directions)
  // and iteratively expand a small frontier by Euclidean distance to (startX, startY).
  const visited = new Set<string>();
  const queue: Array<{ x: number; y: number; distSq: number }> = [];

  const enqueue = (x: number, y: number) => {
    if (!isInBounds(x, y)) return;
    const rx = Math.round(x);
    const ry = Math.round(y);
    const key = `${rx},${ry}`;
    if (visited.has(key)) return;
    visited.add(key);
    const dx = rx - startX;
    const dy = ry - startY;
    queue.push({ x: rx, y: ry, distSq: dx * dx + dy * dy });
  };

  const pushAround = (x: number, y: number, conflict: Rect) => {
    // 4 direct cardinal pushes from the conflicting rect
    enqueue(x, conflict.y + conflict.h + margin); // below
    enqueue(x, conflict.y - desired.h - margin); // above
    enqueue(conflict.x + conflict.w + margin, y); // right
    enqueue(conflict.x - desired.w - margin, y); // left
    // Also consider corner-aligned positions with the conflicting rect
    enqueue(conflict.x, conflict.y + conflict.h + margin);
    enqueue(conflict.x, conflict.y - desired.h - margin);
    enqueue(conflict.x + conflict.w + margin, conflict.y);
    enqueue(conflict.x - desired.w - margin, conflict.y);
  };

  const initialConflicts = placed.filter((p) =>
    intersectsWithMargin({ x: startX, y: startY, w: desired.w, h: desired.h }, p, margin)
  );
  for (const c of initialConflicts) {
    pushAround(startX, startY, c);
  }

  let expansions = 0;
  const maxExpansions = Math.max(24, placed.length * 16);

  while (queue.length > 0 && expansions < maxExpansions) {
    // Pick closest candidate to the user's desired drop point
    let bestIdx = 0;
    for (let i = 1; i < queue.length; i += 1) {
      if (queue[i].distSq < queue[bestIdx].distSq) bestIdx = i;
    }
    const curr = queue.splice(bestIdx, 1)[0];
    expansions += 1;

    const cand: Rect = { x: curr.x, y: curr.y, w: desired.w, h: desired.h };
    const conflict = placed.find((p) => intersectsWithMargin(cand, p, margin));
    if (!conflict) {
      return { x: curr.x, y: curr.y };
    }
    pushAround(curr.x, curr.y, conflict);
  }

  // Fallback: scan viewport grid for the closest free spot to (startX, startY)
  if (Number.isFinite(maxX)) {
    const step = 24;
    let bestPos: WidgetPosition | null = null;
    let bestDistSq = Infinity;
    for (let y = MIN_Y; y <= maxY; y += step) {
      for (let x = MIN_X; x <= maxX; x += step) {
        if (!isFree(x, y)) continue;
        const dx = x - startX;
        const dy = y - startY;
        const distSq = dx * dx + dy * dy;
        if (distSq < bestDistSq) {
          bestDistSq = distSq;
          bestPos = { x, y };
        }
      }
    }
    if (bestPos) return bestPos;
  }

  return { x: startX, y: startY };
}

/**
 * Verilen aday widget konumu komşularla (16px manyetik boşluk dahil) çakışıyorsa,
 * ekran sınırları içinde kalacak şekilde aday noktaya Öklid mesafesi en yakın
 * çakışmasız konumu döndürür. Çakışma yoksa aday konumu aynen korur.
 */
export function findNearestFreeWidgetPosition(params: {
  x: number;
  y: number;
  width: number;
  height: number;
  neighbors: WidgetNeighborRect[];
  viewportW: number;
  viewportH: number;
  margin?: number;
}): WidgetPosition {
  const {
    x,
    y,
    width,
    height,
    neighbors,
    viewportW,
    viewportH,
    margin = WIDGET_MAGNETIC_MARGIN,
  } = params;
  const maxBottomY = Math.max(240, viewportH - BOTTOM_DOCK_RESERVE);
  const maxRightX = Math.max(MIN_X + width, viewportW - RIGHT_SAFE_INSET);
  const placed: Rect[] = neighbors.map((n) => ({
    x: n.x,
    y: n.y,
    w: n.width,
    h: n.height,
  }));
  return findNearestFreeRect({ x, y, w: width, h: height }, placed, maxBottomY, margin, maxRightX);
}

/**
 * Masaüstü widget'larının üst üste binmesini, birbirine bitişik (0–15px) yapışmasını ve
 * alt Dock / ekran taşmasını engeller. Her iki widget arasında en az WIDGET_MAGNETIC_MARGIN (16px)
 * nefes payı korunur. Çakışan widget'ı rastgele uzağa atmak yerine en yakın boş konuma yerleştirir.
 */
export function resolveWidgetOverlaps(
  items: WidgetLayoutItem[],
  viewportHeight: number,
  margin = WIDGET_MAGNETIC_MARGIN,
  viewportWidth?: number
): Record<string, WidgetPosition> {
  const placed: Rect[] = [];
  const result: Record<string, WidgetPosition> = {};
  const ordered = [...items.filter((i) => i.locked), ...items.filter((i) => !i.locked)];
  const maxBottomY = Math.max(240, viewportHeight - BOTTOM_DOCK_RESERVE);
  const maxRightX =
    viewportWidth !== undefined ? Math.max(MIN_X + WIDGET_MIN_WIDTH, viewportWidth - RIGHT_SAFE_INSET) : undefined;

  for (const item of ordered) {
    const desired: Rect = {
      x: item.pos.x,
      y: Math.min(item.pos.y, Math.max(MIN_Y, maxBottomY - item.size.height)),
      w: item.size.width,
      h: item.size.height,
    };

    const finalPos = item.locked
      ? { x: desired.x, y: desired.y }
      : findNearestFreeRect(desired, placed, maxBottomY, margin, maxRightX);

    placed.push({ x: finalPos.x, y: finalPos.y, w: desired.w, h: desired.h });
    result[item.id] = finalPos;
  }

  return result;
}

export type WidgetOptimizeLayoutMode = 'auto' | 'single-grid' | 'two-grid';

export interface WidgetOptimizeInputItem {
  id: string;
  defaultSize: WidgetSize;
}

export interface OptimizedWidgetLayoutResult {
  positions: Record<string, WidgetPosition>;
  sizes: Record<string, WidgetSize>;
  columns: number;
}

/**
 * Aktif masaüstü widget'larını verilen mod (ekrana göre otomatik, tek ızgara/sütun veya
 * iki ızgara/sütun) ve ekran boyutuna göre çakışmasız, 16px manyetik boşlukla ve
 * okunabilir optimum boyutlarda hizalar.
 */
export function computeOptimizedWidgetLayout(params: {
  items: WidgetOptimizeInputItem[];
  viewportW: number;
  viewportH: number;
  mode: WidgetOptimizeLayoutMode;
  margin?: number;
  /** Masaüstü ikon sütunu için solda bırakılmak istenen opsiyonel alan (geniş ekranda). */
  leftIconReserve?: number;
}): OptimizedWidgetLayoutResult {
  const {
    items,
    viewportW,
    viewportH,
    mode,
    margin = WIDGET_MAGNETIC_MARGIN,
    leftIconReserve = 220,
  } = params;

  const positions: Record<string, WidgetPosition> = {};
  const sizes: Record<string, WidgetSize> = {};
  if (items.length === 0) {
    return { positions, sizes, columns: 1 };
  }

  // TopMenuBar (~44px) ve Dock için güvenli dikey alan
  const availH = Math.max(240, viewportH - MIN_Y - BOTTOM_DOCK_RESERVE - 44);
  const fullAvailW = Math.max(WIDGET_MIN_WIDTH, viewportW - MIN_X - RIGHT_SAFE_INSET);
  const preferredAvailW = Math.max(
    WIDGET_MIN_WIDTH,
    viewportW - Math.max(MIN_X, leftIconReserve) - RIGHT_SAFE_INSET
  );

  const maxColsInFull = Math.max(
    1,
    Math.min(3, Math.floor((fullAvailW + margin) / (WIDGET_MIN_WIDTH + margin)))
  );

  let colCount = 1;
  if (mode === 'single-grid') {
    colCount = 1;
  } else if (mode === 'two-grid') {
    colCount = Math.min(2, items.length, maxColsInFull);
  } else {
    // 'auto': aktif widget sayısı, toplam doğal yükseklik ve ekran boyutuna göre en ideal sütun sayısı
    const totalDefaultH =
      items.reduce((sum, it) => sum + it.defaultSize.height, 0) + (items.length - 1) * margin;
    if (items.length <= 1 || totalDefaultH <= availH * 1.04) {
      colCount = 1;
    } else {
      const avgTwoColH =
        items.reduce((sum, it) => sum + it.defaultSize.height, 0) / 2 +
        Math.max(0, Math.ceil(items.length / 2) - 1) * margin;
      if (maxColsInFull >= 3 && items.length >= 5 && avgTwoColH > availH * 1.15) {
        colCount = 3;
      } else {
        colCount = Math.min(2, items.length, maxColsInFull);
      }
    }
  }

  // Sütun genişliği: geniş ekranda soldaki ikonlara yer bırakmaya çalış, yetmezse tam genişliği kullan
  const maxPreferredColW = Math.floor((preferredAvailW - (colCount - 1) * margin) / colCount);
  const maxFullColW = Math.floor((fullAvailW - (colCount - 1) * margin) / colCount);
  const avgDefW = Math.round(
    items.reduce((sum, it) => sum + it.defaultSize.width, 0) / items.length
  );
  const idealTargetW = Math.max(296, Math.min(360, avgDefW));

  let colWidth: number;
  if (maxPreferredColW >= Math.min(idealTargetW, 290)) {
    colWidth = Math.max(WIDGET_MIN_WIDTH, Math.min(WIDGET_MAX_WIDTH, Math.min(idealTargetW, maxPreferredColW)));
  } else {
    colWidth = Math.max(WIDGET_MIN_WIDTH, Math.min(WIDGET_MAX_WIDTH, Math.min(idealTargetW, maxFullColW)));
  }

  // Widget'ları sütunlara toplam varsayılan yükseklik dengeli olacak şekilde dağıt
  const columns: WidgetOptimizeInputItem[][] = Array.from({ length: colCount }, () => []);
  const colHeights: number[] = Array.from({ length: colCount }, () => 0);

  for (const item of items) {
    let targetCol = 0;
    for (let c = 1; c < colCount; c += 1) {
      if (colHeights[c] < colHeights[targetCol]) {
        targetCol = c;
      }
    }
    columns[targetCol].push(item);
    colHeights[targetCol] += item.defaultSize.height + (columns[targetCol].length > 1 ? margin : 0);
  }

  // Izgarayı ekranın sağ kenarına hizala (soldaki masaüstü simgelerini örtmeden)
  const totalGridW = colCount * colWidth + (colCount - 1) * margin;
  const startX = Math.max(MIN_X, viewportW - RIGHT_SAFE_INSET - totalGridW);

  columns.forEach((colItems, colIdx) => {
    if (colItems.length === 0) return;
    const x = Math.round(startX + colIdx * (colWidth + margin));
    const totalGaps = (colItems.length - 1) * margin;
    const usableH = Math.max(colItems.length * WIDGET_MIN_HEIGHT, availH - totalGaps);
    const sumDefH = colItems.reduce((acc, it) => acc + Math.max(WIDGET_MIN_HEIGHT, it.defaultSize.height), 0);

    // Eğer sığmıyorsa orantılı küçült; çok boşluk varsa hafifçe (en fazla %18) büyütüp doldur
    const scaleFactor =
      sumDefH > usableH
        ? usableH / sumDefH
        : Math.min(1.18, usableH / Math.max(1, sumDefH));

    // İlk geçiş: her widget'a clamped yükseklik ver
    const heights = colItems.map((it) => {
      const scaled = Math.round(it.defaultSize.height * scaleFactor);
      return Math.max(WIDGET_MIN_HEIGHT, Math.min(WIDGET_MAX_HEIGHT, scaled));
    });

    // Toplam yükseklik usableH'yi aşıyorsa fazlalığı min-height üstündeki widget'lardan dengeli düş
    let overflow = heights.reduce((a, b) => a + b, 0) - usableH;
    while (overflow > 0) {
      const shrinkableIndices = heights
        .map((h, i) => (h > WIDGET_MIN_HEIGHT ? i : -1))
        .filter((i) => i >= 0);
      if (shrinkableIndices.length === 0) break;
      const perItem = Math.max(1, Math.floor(overflow / shrinkableIndices.length));
      let reduced = 0;
      for (const idx of shrinkableIndices) {
        if (overflow <= 0) break;
        const canCut = heights[idx] - WIDGET_MIN_HEIGHT;
        const cut = Math.min(canCut, perItem, overflow);
        heights[idx] -= cut;
        overflow -= cut;
        reduced += cut;
      }
      if (reduced === 0) break;
    }

    let cursorY = MIN_Y;
    colItems.forEach((it, idx) => {
      const h = heights[idx];
      positions[it.id] = { x, y: Math.round(cursorY) };
      sizes[it.id] = { width: Math.round(colWidth), height: Math.round(h) };
      cursorY += h + margin;
    });
  });

  return { positions, sizes, columns: colCount };
}
