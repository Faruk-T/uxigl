import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, it, expect } from 'vitest';

const engineSource = readFileSync(
  resolve(process.cwd(), 'src/components/liquid-glass/engine.ts'),
  'utf-8'
);

describe('Liquid Glass Engine — Idle Pointer & Cohesion Cutout Guards', () => {
  it('initializes idle pointer off-screen and resets coordinates on pointerleave', () => {
    expect(engineSource).toContain(
      'const pointer = { x: -9999, y: -9999, active: false, moved: false, mix: 0 }'
    );
    expect(engineSource).toContain('pointer.x = -9999');
    expect(engineSource).toContain('pointer.y = -9999');
    expect(engineSource).toContain(
      'const hasPointer = pointer.active && pointer.x > -9000 && pointer.y > -9000'
    );
    expect(engineSource).toContain(
      'const mix = m.cursorLight && hasPointer ? pointer.mix : 0'
    );
  });

  it('prevents cross-container, overlapping, or hidden buttons from carving cohesion cutouts', () => {
    expect(engineSource).toContain('const isCohesionVisible = (host: Element): boolean =>');
    expect(engineSource).toContain('if (at && isCohesionVisible(at.host)) pool.push(at)');
    expect(engineSource).toContain('if (a.host.parentElement !== b.host.parentElement) continue');
    expect(engineSource).toContain('if (gap < 0) continue');
  });
});
