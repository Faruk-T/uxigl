import type { IsoBlueprint } from './types';
import { UXIGL_OS_BLUEPRINT } from '../blueprints/uxiglOsBlueprint';
import { INDUSTRIAL_ERP_BLUEPRINT } from '../blueprints/industrialBlueprint';
import { CAMPUS_ERP_BLUEPRINT } from '../blueprints/campusBlueprint';

/**
 * ============================================================================
 * IsoGL — OPEN/CLOSED BLUEPRINT REGISTRY
 * ============================================================================
 * Default primary experience is `uxigl-os` (Isometric OSGL with real uxiGL
 * modules), while domain blueprints remain switchable/injectable via DDD.
 */
const BUILTIN_BLUEPRINTS: readonly IsoBlueprint[] = [
  UXIGL_OS_BLUEPRINT,
  INDUSTRIAL_ERP_BLUEPRINT,
  CAMPUS_ERP_BLUEPRINT,
];

const BY_ID = new Map<string, IsoBlueprint>(
  BUILTIN_BLUEPRINTS.map((bp) => [bp.id, bp]),
);

export function listBuiltinBlueprints(): readonly IsoBlueprint[] {
  return BUILTIN_BLUEPRINTS;
}

export function resolveBlueprint(id?: string): IsoBlueprint {
  if (id && BY_ID.has(id)) {
    return BY_ID.get(id)!;
  }
  return UXIGL_OS_BLUEPRINT;
}
