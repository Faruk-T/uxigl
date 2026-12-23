import { describe, it, expect } from 'vitest';
import {
  WORKSPACE_SHELL_CATALOG,
  filterWorkspaceShellCatalog,
  normalizeConcreteShellId,
  getWorkspaceShellSpec,
  applyWorkspaceShellPresetToPreferences,
  resolveAvailableShellsFromConfig,
  resolveShellIdAlias,
} from '../../src/core/tokens/workspaceShellPresets';
import { DEFAULT_THEME_PREFERENCES } from '../../src/core/tokens/designTokens';

describe('workspaceShellPresets', () => {
  it('exposes all 14 concrete workspace shells with unique ids and demo routes', () => {
    const ids = WORKSPACE_SHELL_CATALOG.map((s) => s.id);
    expect(ids).toEqual([
      'osgl',
      'enterprisegl',
      'flowgl',
      'tesseragl',
      'cargogl',
      'synthgl',
      'projectprogl',
      'adlumegl',
      'driveprogl',
      'haldengl',
      'plusgapgl',
      'contentprogl',
      'taskflowgl',
      'havendeskgl',
    ]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const spec of WORKSPACE_SHELL_CATALOG) {
      expect(spec.name).toBeTruthy();
      expect(spec.demoRoute.startsWith('/')).toBe(true);
    }
  });

  it('normalizes undefined, auto, and legacy classic presets to concrete shell ids', () => {
    expect(normalizeConcreteShellId(undefined)).toBe('enterprisegl');
    expect(normalizeConcreteShellId('auto', 'flowgl')).toBe('flowgl');
    expect(normalizeConcreteShellId('classic')).toBe('enterprisegl');
    expect(normalizeConcreteShellId('tesseragl')).toBe('tesseragl');
    expect(normalizeConcreteShellId('unknown-shell' as never, 'cargogl')).toBe('cargogl');
  });

  it('returns matching spec or falls back to enterprisegl', () => {
    expect(getWorkspaceShellSpec('synthgl').name).toBe('SynthGL');
    expect(getWorkspaceShellSpec('nonexistent' as never).id).toBe('enterprisegl');
  });

  it('applies shell preset recommendations to theme preferences while preserving locked custom brand', () => {
    const autoPrefs = applyWorkspaceShellPresetToPreferences(DEFAULT_THEME_PREFERENCES, 'auto');
    expect(autoPrefs.workspaceShell).toBe('auto');

    const cargoPrefs = applyWorkspaceShellPresetToPreferences(DEFAULT_THEME_PREFERENCES, 'cargogl');
    expect(cargoPrefs.workspaceShell).toBe('cargogl');
    expect(cargoPrefs.sidebarVariant).toBe('stacked-vertical');
    expect(cargoPrefs.sidebarStackedWidth).toBe(96);
    expect(cargoPrefs.seedPalette).toBe('emerald-mint');
    expect(cargoPrefs.customRadiusPx).toBe(14);

    const lockedBrandPrefs = applyWorkspaceShellPresetToPreferences(
      { ...DEFAULT_THEME_PREFERENCES, customPrimaryHex: '#123456', seedPalette: 'cupertino-blue' },
      'synthgl'
    );
    expect(lockedBrandPrefs.workspaceShell).toBe('synthgl');
    expect(lockedBrandPrefs.seedPalette).toBe('cupertino-blue');
    expect(lockedBrandPrefs.glassIntensity).toBe(88);
  });

  it('resolves project uxigl.config.json into a strict shell allowlist so unconfigured shells never appear', () => {
    expect(resolveShellIdAlias('flow-workspace')).toBe('flowgl');
    expect(resolveShellIdAlias('screen:tessera')).toBe('tesseragl');
    expect(resolveShellIdAlias('os')).toBe('osgl');

    // Explicit 2-shell project config -> only those 2 shells appear, 3rd never shows
    const explicitShells = resolveAvailableShellsFromConfig({
      availableShells: ['osgl', 'flowgl'],
    });
    expect(explicitShells).toEqual(['osgl', 'flowgl']);
    const visibleExplicit = filterWorkspaceShellCatalog(explicitShells);
    expect(visibleExplicit.map((s) => s.id)).toEqual(['osgl', 'flowgl']);
    expect(visibleExplicit.length).toBe(2);

    // Derived from CLI-added screens in uxigl.config.json
    const fromScreens = resolveAvailableShellsFromConfig({
      screens: ['flow-workspace', 'tessera'],
    });
    expect(fromScreens).toEqual(['flowgl', 'tesseragl']);
    expect(filterWorkspaceShellCatalog(fromScreens).map((s) => s.id)).toEqual([
      'flowgl',
      'tesseragl',
    ]);

    // Empty / omitted config falls back to undefined (full showcase catalog)
    expect(resolveAvailableShellsFromConfig(undefined)).toBeUndefined();
    expect(resolveAvailableShellsFromConfig({})).toBeUndefined();
  });
});
