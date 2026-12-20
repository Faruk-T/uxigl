// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import {
  resolveInstallPlan,
  normalizeProfileId,
  normalizeModuleId,
} from '../../bin/lib/profiles.mjs';
import { parseInstallFlags } from '../../bin/lib/installCommand.mjs';
import {
  CssVariableThemeEngine,
  registerSheetGLThemeBridge,
} from '../../src/core/services/ThemeEngineService';
import { DEFAULT_THEME_PREFERENCES } from '../../src/core/tokens/designTokens';

describe('CLI Smart Install Profiles & Resolver', () => {
  it('resolves landing profile with zero optional peer packages', () => {
    const plan = resolveInstallPlan({ profile: 'landing', packageManager: 'npm' });
    expect(plan.profile).toBe('landing');
    expect(plan.modules).toEqual(['core', 'landing']);
    expect(plan.optionalPackages).toEqual([]);
    expect(plan.packagesToInstall).toEqual(['truncgil-uxigl']);
    expect(plan.subpaths).toEqual(['truncgil-uxigl/core', 'truncgil-uxigl/landing']);
    expect(plan.command.display).toBe('npm install truncgil-uxigl');
  });

  it('adds optional peers when --with modules are requested', () => {
    const plan = resolveInstallPlan({
      profile: 'landing',
      withModules: ['sheet', 'liquid-glass'],
      packageManager: 'pnpm',
    });
    expect(plan.optionalPackages).toEqual(['sheetgl', '@ui-sdk/core', '@ui-sdk/react']);
    expect(plan.command.display).toBe('pnpm add truncgil-uxigl sheetgl @ui-sdk/core @ui-sdk/react');
  });

  it('removes optional peers when --without excludes a module from enterprise profile', () => {
    const plan = resolveInstallPlan({
      profile: 'enterprise',
      withoutModules: ['fileman'],
      packageManager: 'npm',
    });
    expect(plan.modules).not.toContain('fileman');
    expect(plan.optionalPackages).not.toContain('filemangl');
    expect(plan.optionalPackages).toContain('sheetgl');
  });

  it('normalizes aliases and rejects unknown profiles/modules', () => {
    expect(normalizeProfileId('landing-page')).toBe('landing');
    expect(normalizeProfileId('macosgl')).toBe('osgl');
    expect(normalizeModuleId('sheetgl')).toBe('sheet');
    expect(normalizeModuleId('glass')).toBe('liquid-glass');

    expect(() => resolveInstallPlan({ profile: 'nonexistent' })).toThrow(/Unknown profile/i);
    expect(() => resolveInstallPlan({ profile: 'core', withModules: ['unknown-mod'] })).toThrow(
      /Unknown module/i,
    );
  });

  it('parses CLI install flags accurately', () => {
    const parsed = parseInstallFlags([
      '--profile=landing',
      '--with=sheet,fileman',
      '--without=demos',
      '--pm=bun',
      '--dry-run',
      '--no-scaffold',
      '--out=src/Landing.tsx',
    ]);
    expect(parsed).toEqual({
      profile: 'landing',
      withModules: ['sheet', 'fileman'],
      withoutModules: ['demos'],
      packageManager: 'bun',
      dryRun: true,
      noScaffold: true,
      outPath: 'src/Landing.tsx',
    });
  });
});

describe('ThemeEngineService optional SheetGL bridge', () => {
  it('invokes registered SheetGL bridge with all 4 presets without hard sheetgl import', () => {
    const registrar = vi.fn();
    registerSheetGLThemeBridge(registrar);

    const engine = new CssVariableThemeEngine();
    engine.applyTheme(DEFAULT_THEME_PREFERENCES, 'dark');

    const registeredNames = registrar.mock.calls.map((c) => c[0]);
    expect(registeredNames).toContain('apple-dark');
    expect(registeredNames).toContain('apple-light');
    expect(registeredNames).toContain('google-dark');
    expect(registeredNames).toContain('google-light');
  });
});
