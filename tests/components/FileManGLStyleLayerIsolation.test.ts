// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import {
  disconnectFileManGLStyleLayerObserver,
  ensureFileManGLStyleLayer,
} from '../../src/components/composites/FileManGLExplorerAdapter/ensureFileManGLStyleLayer';

describe('ensureFileManGLStyleLayer', () => {
  afterEach(() => {
    disconnectFileManGLStyleLayerObserver();
    document.getElementById('filemangl-core-styles')?.remove();
  });

  it('wraps unlayered runtime-injected #filemangl-core-styles inside @layer filemangl', () => {
    const style = document.createElement('style');
    style.id = 'filemangl-core-styles';
    style.textContent = '*,:before,:after{box-sizing:border-box}button{background-color:transparent}';
    document.head.appendChild(style);

    ensureFileManGLStyleLayer();

    expect(style.dataset.uxiglLayered).toBe('true');
    expect(style.textContent).toContain('@layer filemangl, theme, base, utilities;');
    expect(style.textContent).toContain('@layer filemangl {');
    expect(style.textContent).toContain('*,:before,:after{box-sizing:border-box}');
  });

  it('automatically wraps #filemangl-core-styles when injected lazily via MutationObserver', async () => {
    ensureFileManGLStyleLayer();

    const lazyStyle = document.createElement('style');
    lazyStyle.id = 'filemangl-core-styles';
    lazyStyle.textContent = 'button{padding:0;background-color:transparent}';
    document.head.appendChild(lazyStyle);

    await Promise.resolve();

    expect(lazyStyle.dataset.uxiglLayered).toBe('true');
    expect(lazyStyle.textContent).toContain('@layer filemangl {');
    expect(lazyStyle.textContent).toContain('button{padding:0;background-color:transparent}');
  });

  it('is idempotent when called multiple times', () => {
    const style = document.createElement('style');
    style.id = 'filemangl-core-styles';
    style.textContent = 'button{padding:0}';
    document.head.appendChild(style);

    ensureFileManGLStyleLayer();
    const firstPass = style.textContent;

    ensureFileManGLStyleLayer();

    expect(style.textContent).toBe(firstPass);
    const layerMatches = style.textContent?.match(/@layer filemangl \{/g) ?? [];
    expect(layerMatches).toHaveLength(1);
  });

  it('no-ops cleanly when #filemangl-core-styles is not present', () => {
    expect(() => ensureFileManGLStyleLayer()).not.toThrow();
  });

  it('does not prematurely mark an empty #filemangl-core-styles tag as layered', () => {
    const style = document.createElement('style');
    style.id = 'filemangl-core-styles';
    style.textContent = '';
    document.head.appendChild(style);

    ensureFileManGLStyleLayer();
    expect(style.dataset.uxiglLayered).toBeUndefined();

    style.textContent = 'button{padding:0}';
    ensureFileManGLStyleLayer();
    expect(style.dataset.uxiglLayered).toBe('true');
    expect(style.textContent).toContain('@layer filemangl {');
  });
});
