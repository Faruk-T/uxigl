import { describe, expect, it } from 'vitest';
import {
  canPlaceFacilityAt,
  canRemoveFacility,
  computeManhattanRoute,
  createFacilityFromTemplate,
  findLinkBetween,
} from '../../src/features/demos/isogl/domain/isoWorldRules';
import {
  gridToWorld,
  sortFacilitiesByDepth,
  worldToGrid,
} from '../../src/features/demos/isogl/engine/isoMath';
import { INDUSTRIAL_ERP_BLUEPRINT } from '../../src/features/demos/isogl/blueprints/industrialBlueprint';
import {
  listBuiltinBlueprints,
  resolveBlueprint,
} from '../../src/features/demos/isogl/domain/blueprintRegistry';

describe('IsoGL Domain & Isometric Math', () => {
  it('round-trips grid coordinates through 2:1 isometric projection', () => {
    const coords = [
      { gx: 0, gy: 0 },
      { gx: 2, gy: -3 },
      { gx: -4, gy: 3 },
      { gx: 5, gy: 5 },
    ];
    for (const c of coords) {
      const world = gridToWorld(c.gx, c.gy);
      const back = worldToGrid(world.wx, world.wy);
      expect(back).toEqual(c);
    }
  });

  it('sorts facilities back-to-front by isometric depth (gx + gy)', () => {
    const sorted = sortFacilitiesByDepth(INDUSTRIAL_ERP_BLUEPRINT.facilities);
    for (let i = 1; i < sorted.length; i += 1) {
      const prevDepth = sorted[i - 1].grid.gx + sorted[i - 1].grid.gy;
      const curDepth = sorted[i].grid.gx + sorted[i].grid.gy;
      expect(curDepth).toBeGreaterThanOrEqual(prevDepth);
    }
  });

  it('enforces grid bounds, collision detection, and nexus protection', () => {
    const facilities = INDUSTRIAL_ERP_BLUEPRINT.facilities;
    const nexus = facilities.find((f) => f.isNexus)!;
    const worker = facilities.find((f) => !f.isNexus)!;

    expect(canRemoveFacility(nexus)).toBe(false);
    expect(canRemoveFacility(worker)).toBe(true);

    // Occupied by nexus at (0,0)
    expect(canPlaceFacilityAt(facilities, { gx: 0, gy: 0 }, 5)).toBe(false);
    // Out of bounds
    expect(canPlaceFacilityAt(facilities, { gx: 8, gy: 0 }, 5)).toBe(false);
    // Free tile inside bounds
    expect(canPlaceFacilityAt(facilities, { gx: 4, gy: 4 }, 5)).toBe(true);
    // Moving onto own tile allowed when ignoring self
    expect(canPlaceFacilityAt(facilities, worker.grid, 5, worker.id)).toBe(true);
  });

  it('computes orthogonal Manhattan routes and detects existing links', () => {
    const route = computeManhattanRoute({ gx: -1, gy: 2 }, { gx: 2, gy: 0 });
    expect(route[0]).toEqual({ gx: -1, gy: 2 });
    expect(route[route.length - 1]).toEqual({ gx: 2, gy: 0 });
    expect(route.length).toBe(6);

    const existing = findLinkBetween(
      INDUSTRIAL_ERP_BLUEPRINT.links,
      'ind-qc',
      'ind-factory',
    );
    expect(existing).toBeDefined();
  });

  it('registers multiple domain blueprints and creates facilities from templates', () => {
    expect(listBuiltinBlueprints().length).toBeGreaterThanOrEqual(2);
    expect(resolveBlueprint('campus-erp').id).toBe('campus-erp');
    expect(resolveBlueprint('unknown-id').id).toBe('industrial-erp');

    const tpl = INDUSTRIAL_ERP_BLUEPRINT.buildCatalog[0];
    const created = createFacilityFromTemplate(tpl, { gx: 3, gy: 3 }, 7);
    expect(created.grid).toEqual({ gx: 3, gy: 3 });
    expect(created.code).toContain(tpl.codePrefix);
  });
});
