import { useCallback, useEffect, useState } from 'react';
import type {
  IsoBlueprint,
  IsoBuildTemplate,
  IsoFacility,
  IsoGridCoord,
  IsoGridSpan,
  IsoProcessLink,
  IsoToolMode,
} from '../domain/types';
import {
  ISO_MAX_GRID_RADIUS,
  ISO_MIN_GRID_RADIUS,
  canPlaceFacilityAt,
  canRemoveFacility,
  canResizeFacility,
  createFacilityFromTemplate,
  createProcessLink,
  findLinkBetween,
  getFacilitySpan,
} from '../domain/isoWorldRules';

const STORAGE_PREFIX = 'uxigl:isogl:world:v3:';

interface PersistedWorld {
  gridRadius?: number;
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
  const [gridRadius, setGridRadius] = useState<number>(() => {
    const saved = loadPersisted(blueprint.id);
    return saved?.gridRadius ?? blueprint.gridRadius;
  });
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
  const [connectWaypoints, setConnectWaypoints] = useState<IsoGridCoord[]>([]);
  const [selectedFacilityId, setSelectedFacilityId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    const saved = loadPersisted(blueprint.id);
    setGridRadius(saved?.gridRadius ?? blueprint.gridRadius);
    setFacilities(saved ? saved.facilities : [...blueprint.facilities]);
    setLinks(saved ? saved.links : [...blueprint.links]);
    setToolMode('select');
    setConnectSourceId(null);
    setSelectedFacilityId(null);
    setSelectedTemplateId(blueprint.buildCatalog[0]?.templateId ?? null);
  }, [blueprint]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedWorld = { gridRadius, facilities, links };
      window.localStorage.setItem(
        `${STORAGE_PREFIX}${blueprint.id}`,
        JSON.stringify(payload),
      );
    } catch {
      // Ignore quota errors
    }
  }, [blueprint.id, gridRadius, facilities, links]);

  const resizeGrid = useCallback((delta: 1 | -1) => {
    setGridRadius((prev) =>
      Math.max(ISO_MIN_GRID_RADIUS, Math.min(ISO_MAX_GRID_RADIUS, prev + delta)),
    );
  }, []);

  const moveFacility = useCallback(
    (facilityId: string, target: IsoGridCoord): boolean => {
      let moved = false;
      setFacilities((prev) => {
        const cur = prev.find((f) => f.id === facilityId);
        if (!cur) return prev;
        const span = getFacilitySpan(cur);
        if (!canPlaceFacilityAt(prev, target, gridRadius, facilityId, span)) {
          return prev;
        }
        moved = true;
        return prev.map((f) =>
          f.id === facilityId ? { ...f, grid: { gx: target.gx, gy: target.gy } } : f,
        );
      });
      return moved;
    },
    [gridRadius],
  );

  const resizeFacilitySpan = useCallback(
    (facilityId: string, nextSpan: IsoGridSpan): boolean => {
      let resized = false;
      setFacilities((prev) => {
        if (!canResizeFacility(prev, facilityId, nextSpan, gridRadius)) {
          return prev;
        }
        resized = true;
        return prev.map((f) =>
          f.id === facilityId ? { ...f, span: nextSpan } : f,
        );
      });
      return resized;
    },
    [gridRadius],
  );

  const placeFacility = useCallback(
    (template: IsoBuildTemplate, coord: IsoGridCoord): IsoFacility | null => {
      let created: IsoFacility | null = null;
      const span = template.defaultSpan ?? 1;
      setFacilities((prev) => {
        if (!canPlaceFacilityAt(prev, coord, gridRadius, undefined, span)) {
          return prev;
        }
        created = createFacilityFromTemplate(template, coord, prev.length);
        return [...prev, created];
      });
      return created;
    },
    [gridRadius],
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

  const addConnectWaypoint = useCallback(
    (grid: IsoGridCoord) => {
      if (!connectSourceId) return;
      setConnectWaypoints((prev) => [...prev, grid]);
    },
    [connectSourceId],
  );

  const toggleLinkBetween = useCallback(
    (fromId: string, toId: string, label?: string): 'added' | 'removed' | 'noop' => {
      if (fromId === toId) return 'noop';
      let outcome: 'added' | 'removed' | 'noop' = 'noop';
      const wps = connectWaypoints.length > 0 ? [...connectWaypoints] : undefined;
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
        return [...prev, wps ? { ...link, waypoints: wps } : link];
      });
      setConnectWaypoints([]);
      return outcome;
    },
    [blueprint.defaultLinkKind, connectWaypoints],
  );

  const clearAllLinks = useCallback(() => {
    setLinks([]);
    setConnectSourceId(null);
    setConnectWaypoints([]);
  }, []);

  const resetWorld = useCallback(() => {
    setGridRadius(blueprint.gridRadius);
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
    gridRadius,
    resizeGrid,
    facilities,
    links,
    toolMode,
    setToolMode,
    activeTemplate,
    selectedTemplateId,
    setSelectedTemplateId,
    connectSourceId,
    setConnectSourceId,
    connectWaypoints,
    addConnectWaypoint,
    selectedFacilityId,
    setSelectedFacilityId,
    moveFacility,
    resizeFacilitySpan,
    placeFacility,
    removeFacility,
    toggleLinkBetween,
    clearAllLinks,
    resetWorld,
  };
}
