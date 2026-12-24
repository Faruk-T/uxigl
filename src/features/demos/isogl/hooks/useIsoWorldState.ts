import { useCallback, useEffect, useState } from 'react';
import type {
  IsoBlueprint,
  IsoBuildTemplate,
  IsoFacility,
  IsoGridCoord,
  IsoProcessLink,
  IsoToolMode,
} from '../domain/types';
import {
  canPlaceFacilityAt,
  canRemoveFacility,
  createFacilityFromTemplate,
  createProcessLink,
  findLinkBetween,
} from '../domain/isoWorldRules';

const STORAGE_PREFIX = 'uxigl:isogl:world:v1:';

interface PersistedWorld {
  facilities: IsoFacility[];
  links: IsoProcessLink[];
}

function loadPersisted(blueprintId: string): PersistedWorld | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${blueprintId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedWorld;
    if (Array.isArray(parsed.facilities) && Array.isArray(parsed.links)) {
      return parsed;
    }
  } catch {
    // Ignore corrupt storage
  }
  return null;
}

export function useIsoWorldState(blueprint: IsoBlueprint) {
  const [facilities, setFacilities] = useState<IsoFacility[]>(() => {
    const saved = loadPersisted(blueprint.id);
    return saved ? saved.facilities : [...blueprint.facilities];
  });
  const [links, setLinks] = useState<IsoProcessLink[]>(() => {
    const saved = loadPersisted(blueprint.id);
    return saved ? saved.links : [...blueprint.links];
  });
  const [toolMode, setToolMode] = useState<IsoToolMode>('select');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(
    () => blueprint.buildCatalog[0]?.templateId ?? null,
  );
  const [connectSourceId, setConnectSourceId] = useState<string | null>(null);
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(
    null,
  );

  // Sync when blueprint switches
  useEffect(() => {
    const saved = loadPersisted(blueprint.id);
    setFacilities(saved ? saved.facilities : [...blueprint.facilities]);
    setLinks(saved ? saved.links : [...blueprint.links]);
    setToolMode('select');
    setConnectSourceId(null);
    setSelectedFacilityId(null);
    setSelectedTemplateId(blueprint.buildCatalog[0]?.templateId ?? null);
  }, [blueprint]);

  // Persist world mutations
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedWorld = { facilities, links };
      window.localStorage.setItem(
        `${STORAGE_PREFIX}${blueprint.id}`,
        JSON.stringify(payload),
      );
    } catch {
      // Ignore quota errors
    }
  }, [blueprint.id, facilities, links]);

  const moveFacility = useCallback(
    (facilityId: string, target: IsoGridCoord): boolean => {
      let moved = false;
      setFacilities((prev) => {
        if (!canPlaceFacilityAt(prev, target, blueprint.gridRadius, facilityId)) {
          return prev;
        }
        moved = true;
        return prev.map((f) =>
          f.id === facilityId ? { ...f, grid: { gx: target.gx, gy: target.gy } } : f,
        );
      });
      return moved;
    },
    [blueprint.gridRadius],
  );

  const placeFacility = useCallback(
    (template: IsoBuildTemplate, coord: IsoGridCoord): IsoFacility | null => {
      let created: IsoFacility | null = null;
      setFacilities((prev) => {
        if (!canPlaceFacilityAt(prev, coord, blueprint.gridRadius)) {
          return prev;
        }
        created = createFacilityFromTemplate(template, coord, prev.length);
        return [...prev, created];
      });
      return created;
    },
    [blueprint.gridRadius],
  );

  const removeFacility = useCallback((facilityId: string): boolean => {
    let removed = false;
    setFacilities((prev) => {
      const target = prev.find((f) => f.id === facilityId);
      if (!target || !canRemoveFacility(target)) return prev;
      removed = true;
      return prev.filter((f) => f.id !== facilityId);
    });
    if (removed) {
      setLinks((prev) =>
        prev.filter((l) => l.fromId !== facilityId && l.toId !== facilityId),
      );
      setSelectedFacilityId((cur) => (cur === facilityId ? null : cur));
    }
    return removed;
  }, []);

  const toggleLinkBetween = useCallback(
    (fromId: string, toId: string, label?: string): 'added' | 'removed' | 'noop' => {
      if (fromId === toId) return 'noop';
      let outcome: 'added' | 'removed' | 'noop' = 'noop';
      setLinks((prev) => {
        const existing = findLinkBetween(prev, fromId, toId);
        if (existing) {
          outcome = 'removed';
          return prev.filter((l) => l.id !== existing.id);
        }
        outcome = 'added';
        const link = createProcessLink(
          fromId,
          toId,
          blueprint.defaultLinkKind,
          label ?? 'Akış',
        );
        return [...prev, link];
      });
      return outcome;
    },
    [blueprint.defaultLinkKind],
  );

  const resetWorld = useCallback(() => {
    setFacilities([...blueprint.facilities]);
    setLinks([...blueprint.links]);
    setConnectSourceId(null);
    setSelectedFacilityId(null);
    setToolMode('select');
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem(`${STORAGE_PREFIX}${blueprint.id}`);
      } catch {
        // Ignore
      }
    }
  }, [blueprint]);

  const activeTemplate =
    blueprint.buildCatalog.find((t) => t.templateId === selectedTemplateId) ??
    blueprint.buildCatalog[0] ??
    null;

  return {
    facilities,
    links,
    toolMode,
    setToolMode,
    activeTemplate,
    selectedTemplateId,
    setSelectedTemplateId,
    connectSourceId,
    setConnectSourceId,
    selectedFacilityId,
    setSelectedFacilityId,
    moveFacility,
    placeFacility,
    removeFacility,
    toggleLinkBetween,
    resetWorld,
  };
}
