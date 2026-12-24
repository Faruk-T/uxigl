import type { IsoBlueprint } from './types';
import { UXIGL_OS_BLUEPRINT } from '../blueprints/uxiglOsBlueprint';

/**
 * ============================================================================
 * IsoGL — OPEN/CLOSED BLUEPRINT REGISTRY
 * ============================================================================
 * Default primary experience is `uxigl-os` (Isometric OSGL with real uxiGL
 * modules). Custom domain blueprints can still be injected via props.
 */
const BUILTIN_BLUEPRINTS: readonly IsoBlueprint[] = [UXIGL_OS_BLUEPRINT];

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
