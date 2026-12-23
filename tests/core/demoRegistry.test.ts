import { describe, it, expect } from 'vitest';
import {
  DEMO_ROUTE_ENTRIES,
  findDemoRouteByAlias,
  findDemoRouteBySection,
} from '../../src/core/registry/demoRoutes';
import {
  DEMO_REGISTRY,
  getDemoRegistryItem,
  getDemoTargetForShell,
} from '../../src/features/demos/demoRegistry';
import { RouteService } from '../../src/core/services/RouteService';

describe('Centralized Demo Registry & Route Synchronization', () => {
  it('keeps DEMO_ROUTE_ENTRIES and lazy DEMO_REGISTRY in strict 1-to-1 sync with unique keys', () => {
    expect(DEMO_ROUTE_ENTRIES.length).toBeGreaterThanOrEqual(18);
    expect(DEMO_REGISTRY.length).toBe(DEMO_ROUTE_ENTRIES.length);

    const ids = new Set<string>();
    const sections = new Set<string>();
    const paths = new Set<string>();

    for (const route of DEMO_ROUTE_ENTRIES) {
      expect(ids.has(route.id)).toBe(false);
      expect(sections.has(route.sectionId)).toBe(false);
      expect(paths.has(route.path)).toBe(false);
      ids.add(route.id);
      sections.add(route.sectionId);
      paths.add(route.path);

      const lazyEntry = getDemoRegistryItem(route.sectionId);
      expect(lazyEntry).toBeDefined();
      expect(lazyEntry?.id).toBe(route.id);
      expect(lazyEntry?.component).toBeDefined();
    }
  });

  it('round-trips every registered demo route through RouteService.buildPath and parsePath', () => {
    for (const entry of DEMO_ROUTE_ENTRIES) {
      expect(findDemoRouteBySection(entry.sectionId)?.path).toBe(entry.path);
      expect(RouteService.buildPath(entry.sectionId)).toBe(entry.path);

      const parsed = RouteService.parsePath(entry.path);
      expect(parsed).toEqual({
        sectionId: entry.sectionId,
        subItemId: entry.subItemId,
        path: entry.path,
      });

      for (const alias of entry.aliases) {
        expect(findDemoRouteByAlias(alias)?.sectionId).toBe(entry.sectionId);
      }
    }
  });

  it('maps workspace shell presets to their registered demo sections', () => {
    expect(getDemoTargetForShell('enterprisegl')).toEqual({
      sectionId: 'dashboard',
      subItemId: 'overview',
    });
    expect(getDemoTargetForShell('osgl')).toEqual({
      sectionId: 'demo-macos',
      subItemId: 'overview',
    });
    expect(getDemoTargetForShell('tesseragl')).toEqual({
      sectionId: 'demo-tessera',
      subItemId: 'overview',
    });
  });
});
