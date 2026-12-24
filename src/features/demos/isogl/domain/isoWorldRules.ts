import type {
  IsoBuildTemplate,
  IsoFacility,
  IsoGridCoord,
  IsoLinkKind,
  IsoProcessLink,
} from './types';

/**
 * ============================================================================
 * IsoGL — DOMAIN WORLD RULES (Pure Business Logic)
 * ============================================================================
 * Encapsulates grid validation, collision checks, Manhattan isometric routing,
 * and entity creation rules without any UI or rendering dependencies.
 */

export function isWithinGridBounds(
  coord: IsoGridCoord,
  gridRadius: number,
): boolean {
  return (
    Math.abs(coord.gx) <= gridRadius && Math.abs(coord.gy) <= gridRadius
  );
}

export function isCellOccupied(
  facilities: readonly IsoFacility[],
  coord: IsoGridCoord,
  ignoreFacilityId?: string,
): boolean {
  return facilities.some(
    (f) =>
      f.id !== ignoreFacilityId &&
      f.grid.gx === coord.gx &&
      f.grid.gy === coord.gy,
  );
}

export function canPlaceFacilityAt(
  facilities: readonly IsoFacility[],
  coord: IsoGridCoord,
  gridRadius: number,
  ignoreFacilityId?: string,
): boolean {
  if (!isWithinGridBounds(coord, gridRadius)) return false;
  return !isCellOccupied(facilities, coord, ignoreFacilityId);
}

export function canRemoveFacility(facility: IsoFacility): boolean {
  return !facility.isNexus;
}

export function findLinkBetween(
  links: readonly IsoProcessLink[],
  aId: string,
  bId: string,
): IsoProcessLink | undefined {
  return links.find(
    (link) =>
      (link.fromId === aId && link.toId === bId) ||
      (link.fromId === bId && link.toId === aId),
  );
}

export function createProcessLink(
  fromId: string,
  toId: string,
  kind: IsoLinkKind,
  label: string,
): IsoProcessLink {
  return {
    id: `link-${fromId}-${toId}-${Date.now().toString(36)}`,
    fromId,
    toId,
    kind,
    label,
    flowState: 'flowing',
  };
}

export function createFacilityFromTemplate(
  template: IsoBuildTemplate,
  coord: IsoGridCoord,
  existingCount: number,
): IsoFacility {
  const seq = String(existingCount + 1).padStart(2, '0');
  return {
    id: `${template.templateId}-${Date.now().toString(36)}-${seq}`,
    code: `${template.codePrefix}-${seq}`,
    label: template.label,
    spriteKey: template.spriteKey,
    grid: { gx: coord.gx, gy: coord.gy },
    status: 'active',
    kpi: template.defaultKpi,
    accent: template.accent,
    modules: template.modules,
  };
}

/**
 * Generates an orthogonal (Manhattan / L-shaped) grid polyline between two
 * facilities so pipelines and conduits follow isometric tile axes cleanly.
 */
export function computeManhattanRoute(
  from: IsoGridCoord,
  to: IsoGridCoord,
): IsoGridCoord[] {
  const path: IsoGridCoord[] = [{ gx: from.gx, gy: from.gy }];
  const dx = Math.sign(to.gx - from.gx);
  const dy = Math.sign(to.gy - from.gy);
  let cx = from.gx;
  let cy = from.gy;

  // Step along X first, then Y for clean isometric 90-degree conduits
  while (cx !== to.gx) {
    cx += dx;
    path.push({ gx: cx, gy: cy });
  }
  while (cy !== to.gy) {
    cy += dy;
    path.push({ gx: cx, gy: cy });
  }
  return path;
}

export function getConnectedFacilities(
  facilityId: string,
  facilities: readonly IsoFacility[],
  links: readonly IsoProcessLink[],
): Array<{ link: IsoProcessLink; target: IsoFacility; direction: 'out' | 'in' }> {
  const byId = new Map(facilities.map((f) => [f.id, f]));
  const result: Array<{
    link: IsoProcessLink;
    target: IsoFacility;
    direction: 'out' | 'in';
  }> = [];

  for (const link of links) {
    if (link.fromId === facilityId) {
      const target = byId.get(link.toId);
      if (target) result.push({ link, target, direction: 'out' });
    } else if (link.toId === facilityId) {
      const target = byId.get(link.fromId);
      if (target) result.push({ link, target, direction: 'in' });
    }
  }
  return result;
}
