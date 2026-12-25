// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  drawCanvasWithLightFallback,
  resolveSurfaceCssColor,
} from '../../src/components/liquid-glass/glass-backdrop-fallback';

const isoRendererSource = readFileSync(
  resolve(process.cwd(), 'src/features/demos/isogl/engine/IsoWebGLRenderer.ts'),
  'utf-8',
);

function createTargetCtx() {
  return {
    fillStyle: '',
    save: vi.fn(),
    restore: vi.fn(),
    fillRect: vi.fn(),
    drawImage: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
}

describe('Liquid Glass — Light Mode White Fallback & WebGL Buffer Guard', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.classList.remove('dark');
  });

  it('fills pure white (#ffffff) in light mode when a canvas buffer is empty or cleared black', () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'light');
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = 0;
    sourceCanvas.height = 0;
    root.appendChild(sourceCanvas);

    const ctx = createTargetCtx();
    drawCanvasWithLightFallback(ctx, sourceCanvas, { x: 0, y: 0, w: 120, h: 40 });

    expect(ctx.fillStyle).toBe('#ffffff');
    expect(ctx.fillRect).toHaveBeenCalledWith(0, 0, 120, 40);
    expect(ctx.drawImage).not.toHaveBeenCalled();
  });

  it('does not paint white fallback in dark mode when canvas is empty', () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'dark');
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = 0;
    sourceCanvas.height = 0;
    root.appendChild(sourceCanvas);

    const ctx = createTargetCtx();
    drawCanvasWithLightFallback(ctx, sourceCanvas, { x: 0, y: 0, w: 120, h: 40 });

    expect(ctx.fillRect).not.toHaveBeenCalled();
    expect(ctx.drawImage).not.toHaveBeenCalled();
  });

  it('alpha-composites translucent ancestors over pure white in light mode', () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'light');
    root.style.backgroundColor = 'rgba(0, 0, 0, 0.05)';
    const child = document.createElement('div');
    root.appendChild(child);
    document.body.appendChild(root);

    const color = resolveSurfaceCssColor(child, (css) => {
      if (css.replace(/\s+/g, '') === 'rgba(0,0,0,0.05)') return [0, 0, 0, 0.05];
      return [1, 1, 1, 1];
    });
    root.remove();

    expect(color).toBe('rgb(242 242 242)');
  });

  it('defaults to pure white rgb(255 255 255) when no ancestor background exists in light mode', () => {
    const root = document.createElement('div');
    root.setAttribute('data-theme', 'light');
    const child = document.createElement('div');
    root.appendChild(child);

    expect(resolveSurfaceCssColor(child)).toBe('rgb(255 255 255)');
  });

  it('enables preserveDrawingBuffer in IsoWebGLRenderer', () => {
    expect(isoRendererSource).toContain('preserveDrawingBuffer: true');
  });
});
