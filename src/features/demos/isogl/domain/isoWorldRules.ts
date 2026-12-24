import type {
  IsoBuildTemplate,
  IsoFacility,
  IsoGridCoord,
  IsoGridSpan,
  IsoLinkKind,
  IsoProcessLink,
} from './types';

/**
 * ============================================================================
 * IsoGL — DOMAIN WORLD RULES (Pure Business Logic + Multi-Tile Span Support)
 * ============================================================================
 */

export const ISO_MIN_GRID_RADIUS = 3;
export const ISO_MAX_GRID_RADIUS = 9;

export function getFacilitySpan(facility: Pick<IsoFacility, 'span'>): IsoGridSpan {
  return facility.span ?? 1;
}

/** Returns all grid cells occupied by an anchor coord + span (1x1, 2x2, 3x3). */
export function getFootprintCells(
  anchor: IsoGridCoord,
  span: IsoGridSpan = 1,
): IsoGridCoord[] {
  const cells: IsoGridCoord[] = [];
  for (let dx = 0; dx < span; dx += 1) {
    for (let dy = 0; dy < span; dy += 1) {
      cells.push({ gx: anchor.gx + dx, gy: anchor.gy + dy });
    }
  }
  return cells;
}

export function isWithinGridBounds(
  coord: IsoGridCoord,
  gridRadius: number,
  span: IsoGridSpan = 1,
): boolean {
  const cells = getFootprintCells(coord, span);
  return cells.every(
    (c) => Math.abs(c.gx) <= gridRadius && Math.abs(c.gy) <= gridRadius,
  );
}

export function isCellOccupied(
  facilities: readonly IsoFacility[],
  coord: IsoGridCoord,
  ignoreFacilityId?: string,
  span: IsoGridSpan = 1,
): boolean {
  const targetCells = getFootprintCells(coord, span);
  for (const f of facilities) {
    if (f.id === ignoreFacilityId) continue;
    const fCells = getFootprintCells(f.grid, getFacilitySpan(f));
    for (const tc of targetCells) {
      if (fCells.some((fc) => fc.gx === tc.gx && fc.gy === tc.gy)) {
        return true;
      }
    }
  }
  return false;
}

export function canPlaceFacilityAt(
  facilities: readonly IsoFacility[],
  coord: IsoGridCoord,
  gridRadius: number,
  ignoreFacilityId?: string,
  span: IsoGridSpan = 1,
): boolean {
  if (!isWithinGridBounds(coord, gridRadius, span)) return false;
  return !isCellOccupied(facilities, coord, ignoreFacilityId, span);
}

export function canResizeFacility(
  facilities: readonly IsoFacility[],
  facilityId: string,
  nextSpan: IsoGridSpan,
  gridRadius: number,
): boolean {
  const target = facilities.find((f) => f.id === facilityId);
  if (!target) return false;
  return canPlaceFacilityAt(
    facilities,
    target.grid,
    gridRadius,
    facilityId,
    nextSpan,
  );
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
    osglAppId: template.osglAppId,
    span: template.defaultSpan ?? 1,
    grid: { gx: coord.gx, gy: coord.gy },
    status: 'active',
    kpi: template.defaultKpi,
    accent: template.accent,
    modules: template.modules,
  };
}

export function computeManhattanRoute(
  from: IsoGridCoord,
  to: IsoGridCoord,
): IsoGridCoord[] {
  const path: IsoGridCoord[] = [{ gx: from.gx, gy: from.gy }];
  const dx = Math.sign(to.gx - from.gx);
  const dy = Math.sign(to.gy - from.gy);
  let cx = from.gx;
  let cy = from.gy;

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
