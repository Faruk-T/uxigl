import { describe, it, expect } from 'vitest';
import {
  WIDGET_MAGNETIC_MARGIN,
  computeOptimizedWidgetLayout,
  computeWidgetMagneticSnap,
  computeWidgetResizeMagneticSnap,
  findNearestFreeWidgetPosition,
  resolveWidgetOverlaps,
} from '../../src/index';

describe('OSGL Widget Magnetic Layout Solver', () => {
  it('exports widget layout constants and helpers from root entry', () => {
    expect(WIDGET_MAGNETIC_MARGIN).toBe(16);
    expect(typeof computeWidgetMagneticSnap).toBe('function');
    expect(typeof computeWidgetResizeMagneticSnap).toBe('function');
    expect(typeof resolveWidgetOverlaps).toBe('function');
  });

  it('resolveWidgetOverlaps enforces 16px magnetic breathing room between vertically stacked widgets', () => {
    const resolved = resolveWidgetOverlaps(
      [
        { id: 'focus-timer', pos: { x: 1020, y: 200 }, size: { width: 320, height: 180 }, locked: true },
        { id: 'daily-flow', pos: { x: 1020, y: 380 }, size: { width: 320, height: 180 } },
      ],
      900
    );

    expect(resolved['focus-timer'].y).toBe(200);
    expect(resolved['daily-flow'].y).toBe(200 + 180 + WIDGET_MAGNETIC_MARGIN);
  });

  it('computeWidgetMagneticSnap snaps dragged widget to 16px neighbor margin and emits guide line', () => {
    const snap = computeWidgetMagneticSnap({
      rawX: 510,
      rawY: 120,
      width: 280,
      height: 160,
      neighbors: [{ id: 'w1', x: 200, y: 120, width: 300, height: 160 }],
      viewportW: 1440,
      viewportH: 900,
    });

    expect(snap.snappedX).toBe(true);
    expect(snap.x).toBe(500 + WIDGET_MAGNETIC_MARGIN);
    expect(snap.guides.some((g) => g.kind === 'margin' && g.orientation === 'vertical')).toBe(true);
  });

  it('computeWidgetResizeMagneticSnap aligns bottom edge with neighbor and avoids flush overlap', () => {
    const resize = computeWidgetResizeMagneticSnap({
      posX: 100,
      posY: 100,
      rawW: 280,
      rawH: 214,
      neighbors: [{ id: 'w2', x: 420, y: 100, width: 260, height: 220 }],
      viewportW: 1440,
      viewportH: 900,
    });

    expect(resize.snappedH).toBe(true);
    expect(resize.height).toBe(220);
    expect(resize.guides.some((g) => g.kind === 'align' && g.orientation === 'horizontal')).toBe(true);
  });

  it('findNearestFreeWidgetPosition keeps exact drop spot when free and picks closest side when overlapping', () => {
    const neighbors = [{ id: 'n1', x: 500, y: 300, width: 300, height: 200 }];

    // Completely free drop spot stays untouched
    const free = findNearestFreeWidgetPosition({
      x: 120,
      y: 300,
      width: 280,
      height: 180,
      neighbors,
      viewportW: 1440,
      viewportH: 900,
    });
    expect(free).toEqual({ x: 120, y: 300 });

    // Dropped slightly overlapping the right side of n1 -> snaps to right side (500+300+16=816), NOT jumped below or to top
    const nearRight = findNearestFreeWidgetPosition({
      x: 790,
      y: 310,
      width: 280,
      height: 180,
      neighbors,
      viewportW: 1440,
      viewportH: 900,
    });
    expect(nearRight).toEqual({ x: 500 + 300 + WIDGET_MAGNETIC_MARGIN, y: 310 });

    // Dropped slightly overlapping the top edge of n1 -> snaps above (300-180-16=104), NOT jumped below
    const nearTop = findNearestFreeWidgetPosition({
      x: 510,
      y: 120,
      width: 280,
      height: 180,
      neighbors,
      viewportW: 1440,
      viewportH: 900,
    });
    expect(nearTop).toEqual({ x: 510, y: 300 - 180 - WIDGET_MAGNETIC_MARGIN });
  });

  it('computeWidgetMagneticSnap does not push horizontally when neighbor is vertically far away', () => {
    const snap = computeWidgetMagneticSnap({
      rawX: 505,
      rawY: 40,
      width: 280,
      height: 120,
      neighbors: [{ id: 'below-far', x: 200, y: 200, width: 300, height: 160 }],
      viewportW: 1440,
      viewportH: 900,
    });

    // Vertically 40px apart (40+120=160 vs 200 -> 40px gap > 16px margin), so horizontal flush push must not fire
    expect(snap.x).toBe(505);
  });

  it('resolveWidgetOverlaps does not teleport colliding bottom widget to top-left (y=MIN_Y) when adjacent room exists', () => {
    const resolved = resolveWidgetOverlaps(
      [
        { id: 'anchor', pos: { x: 600, y: 600 }, size: { width: 300, height: 180 }, locked: true },
        { id: 'dropped', pos: { x: 890, y: 610 }, size: { width: 280, height: 180 } },
      ],
      900,
      WIDGET_MAGNETIC_MARGIN,
      1440
    );

    expect(resolved['dropped']).toEqual({ x: 600 + 300 + WIDGET_MAGNETIC_MARGIN, y: 610 });
  });

  it('computeOptimizedWidgetLayout fits all widgets within viewport bounds for auto, single-grid, and two-grid modes', () => {
    const sampleItems = [
      { id: 'clock', defaultSize: { width: 320, height: 140 } },
      { id: 'kpi', defaultSize: { width: 340, height: 220 } },
      { id: 'focus', defaultSize: { width: 320, height: 140 } },
      { id: 'todo', defaultSize: { width: 320, height: 220 } },
      { id: 'notes', defaultSize: { width: 320, height: 180 } },
      { id: 'system', defaultSize: { width: 320, height: 160 } },
    ];

    const single = computeOptimizedWidgetLayout({
      items: sampleItems,
      viewportW: 1440,
      viewportH: 900,
      mode: 'single-grid',
    });
    expect(single.columns).toBe(1);
    const singleXs = new Set(Object.values(single.positions).map((p) => p.x));
    expect(singleXs.size).toBe(1);

    const two = computeOptimizedWidgetLayout({
      items: sampleItems,
      viewportW: 1440,
      viewportH: 900,
      mode: 'two-grid',
    });
    expect(two.columns).toBe(2);
    for (const item of sampleItems) {
      const p = two.positions[item.id];
      const s = two.sizes[item.id];
      expect(p.x).toBeGreaterThanOrEqual(16);
      expect(p.x + s.width).toBeLessThanOrEqual(1440 - 20 + 1);
      expect(p.y).toBeGreaterThanOrEqual(14);
      expect(p.y + s.height).toBeLessThanOrEqual(900 - 84);
    }

    const auto = computeOptimizedWidgetLayout({
      items: sampleItems,
      viewportW: 1440,
      viewportH: 900,
      mode: 'auto',
    });
    expect(auto.columns).toBeGreaterThanOrEqual(2);
    for (const item of sampleItems) {
      const p = auto.positions[item.id];
      const s = auto.sizes[item.id];
      expect(p.x).toBeGreaterThanOrEqual(16);
      expect(p.x + s.width).toBeLessThanOrEqual(1440 - 20 + 1);
      expect(p.y + s.height).toBeLessThanOrEqual(900 - 84);
    }
  });
});

