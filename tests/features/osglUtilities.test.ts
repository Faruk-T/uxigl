// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import {
  getDisplayScale,
  getLogicalViewportSize,
  toLogicalPoint,
} from '../../src/features/osgl/displayScaleUtils';
import {
  reconcileIconSlotsWithNewApps,
  compactDesktopSlots,
} from '../../src/features/osgl/stateMigration';
import type { DesktopFolder, OSWorkspaceApp } from '../../src/features/osgl/types';

afterEach(() => {
  document.documentElement.style.removeProperty('--uxu-display-scale');
});

describe('OSGL displayScaleUtils', () => {
  it('clamps display scale between 1 and 1.5 and computes logical coordinates', () => {
    expect(getDisplayScale()).toBe(1);

    document.documentElement.style.setProperty('--uxu-display-scale', '1.25');
    expect(getDisplayScale()).toBe(1.25);

    document.documentElement.style.setProperty('--uxu-display-scale', '3.0');
    expect(getDisplayScale()).toBe(1.5);

    document.documentElement.style.setProperty('--uxu-display-scale', 'invalid');
    expect(getDisplayScale()).toBe(1);

    const pt = toLogicalPoint(250, 500, 1.25);
    expect(pt).toEqual({ x: 200, y: 400 });

    const vp = getLogicalViewportSize(1.25);
    expect(vp.w).toBeGreaterThanOrEqual(320);
    expect(vp.h).toBeGreaterThanOrEqual(320);
  });
});

describe('OSGL stateMigration', () => {
  const apps: OSWorkspaceApp[] = [
    { id: 'app-a', title: 'App A', icon: 'home', render: () => null },
    { id: 'app-b', title: 'App B', icon: 'settings', render: () => null },
    { id: 'app-c', title: 'App C', icon: 'folder', render: () => null },
  ];

  const folders: DesktopFolder[] = [
    { id: 'f1', name: 'Work', appIds: ['app-b'] },
  ];

  it('preserves existing slots, excludes foldered apps from desktop, and places new apps in free slots', () => {
    const savedSlots = {
      'folder:f1': 0,
      'app-a': 2,
      'app-removed': 1,
    };

    const next = reconcileIconSlotsWithNewApps(savedSlots, apps, folders);
    expect(next['folder:f1']).toBe(0);
    expect(next['app-a']).toBe(2);
    expect(next['app-b']).toBeUndefined();
    expect(next['app-c']).toBe(1);
    expect(next['app-removed']).toBeUndefined();
  });

  it('compacts desktop slots sequentially while preserving relative order', () => {
    const sparse = {
      'folder:f1': 5,
      'app-a': 1,
      'app-c': 9,
    };
    const compacted = compactDesktopSlots(sparse, apps, folders);
    expect(compacted).toEqual({
      'app-a': 0,
      'folder:f1': 1,
      'app-c': 2,
    });
  });
});
