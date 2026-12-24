import { describe, expect, it } from 'vitest';
import {
  canPlaceFacilityAt,
  canRemoveFacility,
  canResizeFacility,
  computeManhattanRoute,
  createFacilityFromTemplate,
  findLinkBetween,
  getFootprintCells,
} from '../../src/features/demos/isogl/domain/isoWorldRules';
import {
  gridToWorld,
  sortFacilitiesByDepth,
  worldToGrid,
} from '../../src/features/demos/isogl/engine/isoMath';
import { UXIGL_OS_BLUEPRINT } from '../../src/features/demos/isogl/blueprints/uxiglOsBlueprint';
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

  it('sorts facilities back-to-front by isometric depth', () => {
    const sorted = sortFacilitiesByDepth(UXIGL_OS_BLUEPRINT.facilities);
    for (let i = 1; i < sorted.length; i += 1) {
      const prevDepth =
        sorted[i - 1].grid.gx + sorted[i - 1].grid.gy + ((sorted[i - 1].span ?? 1) - 1);
      const curDepth =
        sorted[i].grid.gx + sorted[i].grid.gy + ((sorted[i].span ?? 1) - 1);
      expect(curDepth).toBeGreaterThanOrEqual(prevDepth);
    }
  });

  it('enforces multi-tile span footprints (1x1, 2x2, 3x3), collisions, and nexus protection', () => {
    expect(getFootprintCells({ gx: 1, gy: 1 }, 2)).toHaveLength(4);
    expect(getFootprintCells({ gx: 0, gy: 0 }, 3)).toHaveLength(9);

    const facilities = INDUSTRIAL_ERP_BLUEPRINT.facilities;
    const nexus = facilities.find((f) => f.isNexus)!;
    const worker = facilities.find((f) => !f.isNexus)!;

    expect(canRemoveFacility(nexus)).toBe(false);
    expect(canRemoveFacility(worker)).toBe(true);

    expect(canPlaceFacilityAt(facilities, { gx: 0, gy: 0 }, 5)).toBe(false);
    expect(canPlaceFacilityAt(facilities, { gx: 8, gy: 0 }, 5)).toBe(false);
    expect(canPlaceFacilityAt(facilities, { gx: 4, gy: 4 }, 5, undefined, 1)).toBe(true);
    // 2x2 at (4,4) extends to (5,5) which is within radius 5
    expect(canPlaceFacilityAt(facilities, { gx: 4, gy: 4 }, 5, undefined, 2)).toBe(true);
    // 3x3 at (4,4) extends to (6,6) which exceeds radius 5
    expect(canPlaceFacilityAt(facilities, { gx: 4, gy: 4 }, 5, undefined, 3)).toBe(false);
    expect(canResizeFacility(facilities, worker.id, 2, 5)).toBe(true);
  });

  it('computes orthogonal Manhattan routes and detects existing links', () => {
    const route = computeManhattanRoute({ gx: -1, gy: 2 }, { gx: 2, gy: 0 });
    expect(route[0]).toEqual({ gx: -1, gy: 2 });
    expect(route[route.length - 1]).toEqual({ gx: 2, gy: 0 });
    expect(route.length).toBe(6);

    const existing = findLinkBetween(
      UXIGL_OS_BLUEPRINT.links,
      'overview',
      'analytics',
    );
    expect(existing).toBeDefined();
  });

  it('defaults to uxigl-os blueprint and supports pluggable domain blueprints', () => {
    expect(listBuiltinBlueprints().length).toBeGreaterThanOrEqual(3);
    expect(resolveBlueprint().id).toBe('uxigl-os');
    expect(resolveBlueprint('campus-erp').id).toBe('campus-erp');
    expect(resolveBlueprint('unknown-id').id).toBe('uxigl-os');

    const tpl = UXIGL_OS_BLUEPRINT.buildCatalog[0];
    const created = createFacilityFromTemplate(tpl, { gx: 3, gy: 3 }, 7);
    expect(created.grid).toEqual({ gx: 3, gy: 3 });
    expect(created.osglAppId).toBe(tpl.osglAppId);
  });
});
