import { describe, it, expect } from 'vitest';
import {
  WORKSPACE_SHELL_CATALOG,
  normalizeConcreteShellId,
  getWorkspaceShellSpec,
  applyWorkspaceShellPresetToPreferences,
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
});
