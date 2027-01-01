// @vitest-environment jsdom
import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import '@testing-library/jest-dom/vitest';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { parseFastCssColor } from '../../src/components/liquid-glass/glass-color-parse';
import { GlassButtonBridge } from '../../src/components/liquid-glass-bridge/GlassButtonBridge';

const readSrc = (relPath: string) =>
  readFileSync(resolve(process.cwd(), relPath), 'utf-8');

describe('Liquid Glass startup performance optimizations', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  describe('1. Zero-DOM fast CSS color parser (parseFastCssColor)', () => {
    it('parses keywords, hex variants, and rgb/rgba syntax accurately', () => {
      expect(parseFastCssColor('transparent')).toEqual([0, 0, 0, 0]);
      expect(parseFastCssColor('BLACK')).toEqual([0, 0, 0, 1]);
      expect(parseFastCssColor(' white ')).toEqual([1, 1, 1, 1]);

      expect(parseFastCssColor('#fff')).toEqual([1, 1, 1, 1]);
      expect(parseFastCssColor('#0f08')).toEqual([0, 1, 0, 0x88 / 255]);
      expect(parseFastCssColor('#1d4ed8')).toEqual([
        0x1d / 255,
        0x4e / 255,
        0xd8 / 255,
        1,
      ]);
      expect(parseFastCssColor('#11223380')).toEqual([
        0x11 / 255,
        0x22 / 255,
        0x33 / 255,
        0x80 / 255,
      ]);

      expect(parseFastCssColor('rgb(255, 0, 128)')).toEqual([1, 0, 128 / 255, 1]);
      expect(parseFastCssColor('rgba(29, 78, 216, 0.5)')).toEqual([
        29 / 255,
        78 / 255,
        216 / 255,
        0.5,
      ]);
      expect(parseFastCssColor('rgb(255 128 0 / 50%)')).toEqual([
        1,
        128 / 255,
        0,
        0.5,
      ]);
      expect(parseFastCssColor('rgb(100% 0% 50% / 0.25)')).toEqual([1, 0, 0.5, 0.25]);
    });

    it('returns null for complex CSS syntax so caller falls back safely', () => {
      expect(parseFastCssColor('var(--uxu-primary)')).toBeNull();
      expect(parseFastCssColor('oklch(0.6 0.2 250)')).toBeNull();
      expect(parseFastCssColor('color-mix(in srgb, red 50%, blue)')).toBeNull();
      expect(parseFastCssColor('hsl(220 90% 50%)')).toBeNull();
      expect(parseFastCssColor('currentColor')).toBeNull();
      expect(parseFastCssColor('')).toBeNull();
    });
  });

  describe('2. WebGL2 engine non-blocking compile, batching, and cursor gating', () => {
    const engineSrc = readSrc('src/components/liquid-glass/engine.ts');

    it('uses KHR_parallel_shader_compile and binds attribute 0 before linkProgram', () => {
      expect(engineSrc).toContain("gl.getExtension('KHR_parallel_shader_compile')");
      expect(engineSrc).toContain('parallel.COMPLETION_STATUS_KHR');
      expect(engineSrc).toContain("gl.bindAttribLocation(program, attr, 'a')");
      expect(engineSrc).not.toContain("gl.getAttribLocation(program, 'a')");
      expect(engineSrc).toContain('const ensurePlain =');
      expect(engineSrc).toContain('const tryFaced =');
    });

    it('checks shader readiness before DOM snapshots and keeps mixerOf lazy', () => {
      expect(engineSrc).not.toContain('if (MIRROR.fade > 0) mixerOf()');
      const drawShaderCheckIdx = engineSrc.indexOf('tryFaced() : ensurePlain()');
      const paintCallIdx = engineSrc.indexOf('r.paint(l.back.ctx!');
      expect(drawShaderCheckIdx).toBeGreaterThan(-1);
      expect(paintCallIdx).toBeGreaterThan(drawShaderCheckIdx);
    });

    it('gates pointermove relights via cursorTrackerViews and batches readyQueue with hydration budget', () => {
      expect(engineSrc).toContain('const cursorTrackerViews = new Set<GlassView>()');
      expect(engineSrc).toContain('if (cursorTrackerViews.size > 0) wake()');
      expect(engineSrc).toContain('const skipLightRepaint = lightOnly && !cursorTrackerViews.has(v)');
      expect(engineSrc).toContain('const HYDRATE_BUDGET_MS = 8');
      expect(engineSrc).toContain('const readyQueue: (() => void)[] = []');
      expect(engineSrc).toContain('for (const cb of readyQueue) cb()');
    });
  });

  describe('3. GlassLayer, dom-snapshot, runtime, and context startup guards', () => {
    const layerSrc = readSrc('src/components/liquid-glass/glass-layer.tsx');
    const snapshotSrc = readSrc('src/components/liquid-glass/dom-snapshot.ts');
    const runtimeSrc = readSrc('src/components/liquid-glass/controls/glass/runtime.ts');
    const contextSrc = readSrc('src/providers/LiquidGlassContext.tsx');

    it('GlassLayer pre-warms faced shader, skips offscreen wakes and redundant resizes, and supports resampleOnHover={false}', () => {
      expect(layerSrc).toContain('resampleOnHover?: boolean');
      expect(layerSrc).toContain('if (tuneRef.current.surfaced) engine.prepare()');
      expect(layerSrc).toContain('if (view.visible) engine.wake()');
      expect(layerSrc).toContain('if (clear || !resampleOnHover) engine.wake()');
      expect(layerSrc).toContain('if (sampled && host.offsetWidth === w && host.offsetHeight === h) return');
      expect(layerSrc).not.toContain('if (adapting && (answering || answered)) {\n          setTone()\n          view.dirty = true');
    });

    it('dom-snapshot skips ignored tags and skipped elements before getComputedStyle', () => {
      expect(snapshotSrc).toContain('const IGNORED_TAGS = new Set([');
      const skipIdx = snapshotSrc.indexOf('if (IGNORED_TAGS.has(node.tagName) || skip?.(node)) continue');
      const styleIdx = snapshotSrc.search(/const childStyle = get(?:Frame)?ComputedStyle\(node\)/);
      expect(skipIdx).toBeGreaterThan(-1);
      expect(styleIdx).toBeGreaterThan(skipIdx);
    });

    it('controls runtime supports KHR_parallel_shader_compile without blocking link', () => {
      expect(runtimeSrc).toContain("gl.getExtension('KHR_parallel_shader_compile')");
      expect(runtimeSrc).toContain('parallel.COMPLETION_STATUS_KHR');
      expect(runtimeSrc).toContain('function finishSetup()');
    });

    it('LiquidGlassContext releases the probe WebGL2 context and warm-starts the engine', () => {
      expect(contextSrc).toContain("getExtension?.('WEBGL_lose_context')");
      expect(contextSrc).toContain('loseContext()');
      expect(contextSrc).toContain("import('../components/liquid-glass/engine')");
    });
  });

  describe('4. GlassButtonBridge decoupled from @ui-sdk/react / GlassButton', () => {
    const bridgeSrc = readSrc('src/components/liquid-glass-bridge/GlassButtonBridge.tsx');

    it('imports GlassLayer directly instead of GlassButton / @ui-sdk/react', () => {
      expect(bridgeSrc).not.toContain('glass-button');
      expect(bridgeSrc).not.toContain('@ui-sdk');
      expect(bridgeSrc).toContain('resampleOnHover={false}');
      expect(bridgeSrc).toContain('data-glass-host=""');
    });

    it('renders native button with variant tokens, pill, badgeCount, loading, disabled, and click handling', () => {
      const onClick = vi.fn();
      const { rerender } = render(
        <GlassButtonBridge
          variant="filled"
          size="sm"
          pill
          badgeCount={7}
          leadingIcon={<span data-testid="lead">L</span>}
          trailingIcon={<span data-testid="trail">T</span>}
          onClick={onClick}
        >
          Launch
        </GlassButtonBridge>
      );

      const btn = screen.getByRole('button', { name: /Launch/i });
      expect(btn).toHaveAttribute('data-glass-host');
      expect(btn.style.borderRadius).toBe('9999px');
      expect(btn.style.backgroundColor).toContain('--uxu-primary');
      expect(screen.getByTestId('lead')).toBeInTheDocument();
      expect(screen.getByTestId('trail')).toBeInTheDocument();
      expect(btn.querySelector('.uxu-btn__badge')).toHaveTextContent('7');

      fireEvent.click(btn);
      expect(onClick).toHaveBeenCalledTimes(1);

      rerender(
        <GlassButtonBridge variant="glass" loading loadingText="Saving...">
          Save
        </GlassButtonBridge>
      );
      const loadingBtn = screen.getByRole('button', { name: 'Saving...' });
      expect(loadingBtn).toBeDisabled();
      expect(loadingBtn).toHaveAttribute('aria-busy', 'true');
      expect(loadingBtn.className).toContain('backdrop-blur-md');
    });
  });
});
