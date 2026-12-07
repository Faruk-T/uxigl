import { describe, it, expect } from 'vitest';
import {
  WIDGET_MAGNETIC_MARGIN,
  computeWidgetMagneticSnap,
  computeWidgetResizeMagneticSnap,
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
});

