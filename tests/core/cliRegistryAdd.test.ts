import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, it, expect, afterEach } from 'vitest';
import {
  handleRegistryAdd,
  loadUiRegistry,
  resolveRegistryTarget,
  rewriteImportsForConsumer,
} from '../../bin/lib/registryCommand.mjs';

const tempDirs: string[] = [];

function makeTempDir() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'uxigl-registry-test-'));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe('CLI Selective UI Registry (screen & block copy)', () => {
  it('loads generated registry/ui-registry.json with screens and atomic blocks', () => {
    const registry = loadUiRegistry();
    expect(registry.screenCount).toBeGreaterThanOrEqual(18);
    expect(registry.blockCount).toBeGreaterThanOrEqual(80);
    expect(registry.screens.skillora).toBeDefined();
    expect(registry.screens.nuvesta).toBeDefined();
    expect(registry.blocks['skillora-calendar-panel']).toBeDefined();
  });

  it('resolves explicit screen:, block:, and bare tokens accurately', () => {
    expect(resolveRegistryTarget('screen:skillora')?.kind).toBe('screen');
    expect(resolveRegistryTarget('skillora')?.kind).toBe('screen');
    expect(resolveRegistryTarget('block:skillora-calendar-panel')?.kind).toBe('block');
    expect(resolveRegistryTarget('skillora-calendar-panel')?.kind).toBe('block');
    expect(resolveRegistryTarget('screen:does-not-exist')).toBeNull();
  });

  it('rewrites internal monorepo imports to public truncgil-uxigl subpaths', () => {
    const sample = `
import { useTheme } from '../../providers/ThemeProvider';
import { Button, Badge } from '../../components/primitives';
import { GlassButton } from '../../components/liquid-glass';
import { RouteService } from '../../core/services/RouteService';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
`;
    const rewritten = rewriteImportsForConsumer(sample);
    expect(rewritten).toContain("from 'truncgil-uxigl/core'");
    expect(rewritten).toContain("from 'truncgil-uxigl/liquid-glass'");
    expect(rewritten).not.toContain('../../providers/');
    expect(rewritten).not.toContain('../../components/');
    expect(rewritten).not.toContain('../../core/');
    expect(rewritten).not.toContain('../../hooks/');
  });

  it('copies ONLY the requested screen files with rewritten imports in a consumer project', () => {
    const tmp = makeTempDir();
    const res = handleRegistryAdd(['screen:skillora', '--dir=src/ui'], { cwd: tmp });

    expect(res.dryRun).toBe(false);
    expect(res.written).toBeGreaterThanOrEqual(10);
    expect(res.optionalPeers).toEqual([]);

    const copiedEntry = path.join(tmp, 'src', 'ui', 'SkilloraGLDemo.tsx');
    expect(fs.existsSync(copiedEntry)).toBe(true);
    const content = fs.readFileSync(copiedEntry, 'utf8');
    expect(content).toContain("from 'truncgil-uxigl/core'");
    expect(content).not.toContain('../../providers/ThemeProvider');

    // Unrelated demos must NOT be copied
    expect(fs.existsSync(path.join(tmp, 'src', 'ui', 'NuvestaGLDemo.tsx'))).toBe(false);
    expect(fs.existsSync(path.join(tmp, 'src', 'ui', 'CargoGLDemo.tsx'))).toBe(false);
  });

  it('copies ONLY a single atomic block and its local support/CSS files', () => {
    const tmp = makeTempDir();
    const res = handleRegistryAdd(['block:nuvesta-filter-rail', '--dir=src/blocks'], {
      cwd: tmp,
    });

    expect(res.written).toBeGreaterThan(0);
    expect(
      fs.existsSync(path.join(tmp, 'src', 'blocks', 'nuvesta', 'NuvestaFilterRail.tsx')),
    ).toBe(true);
    expect(
      fs.existsSync(path.join(tmp, 'src', 'blocks', 'nuvesta', 'nuvesta.filters.css')),
    ).toBe(true);
    // Other sibling blocks should NOT be copied
    expect(
      fs.existsSync(path.join(tmp, 'src', 'blocks', 'nuvesta', 'NuvestaDetailPanel.tsx')),
    ).toBe(false);
  });
});
