import type { IsoSpriteKey } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — TEXTURE & SPRITE CACHE (WebGL + Canvas2D Dual Support)
 * ============================================================================
 * Asynchronously loads Nano Banana PNG sprites, binds them as WebGL textures
 * with NPOT-safe clamping, and disposes every GPU texture cleanly on unmount.
 */

export const ISO_SPRITE_BASE_PATH = '/demos/isogl/sprites';

export function getSpriteUrl(spriteKey: IsoSpriteKey): string {
  return `${ISO_SPRITE_BASE_PATH}/${spriteKey}.png`;
}

export class IsoTextureLoader {
  private gl: WebGLRenderingContext | null;
  private textures = new Map<IsoSpriteKey, WebGLTexture>();
  private images = new Map<IsoSpriteKey, HTMLImageElement>();
  private loading = new Set<IsoSpriteKey>();
  private disposed = false;
  private onLoaded: () => void;

  constructor(gl: WebGLRenderingContext | null, onLoaded: () => void) {
    this.gl = gl;
    this.onLoaded = onLoaded;
  }

  getTexture(key: IsoSpriteKey): WebGLTexture | null {
    const existing = this.textures.get(key);
    if (existing) return existing;
    this.requestLoad(key);
    return null;
  }

  getImage(key: IsoSpriteKey): HTMLImageElement | null {
    const existing = this.images.get(key);
    if (existing && existing.complete && existing.naturalWidth > 0) {
      return existing;
    }
    this.requestLoad(key);
    return null;
  }

  private requestLoad(key: IsoSpriteKey): void {
    if (this.disposed || this.loading.has(key)) return;
    if (typeof Image === 'undefined') return;
    this.loading.add(key);

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (this.disposed) return;
      this.images.set(key, img);
      if (this.gl) {
        const tex = this.uploadToWebGL(this.gl, img);
        if (tex) this.textures.set(key, tex);
      }
      this.onLoaded();
    };
    img.onerror = () => {
      this.loading.delete(key);
    };
    img.src = getSpriteUrl(key);
  }

  private uploadToWebGL(
    gl: WebGLRenderingContext,
    img: HTMLImageElement,
  ): WebGLTexture | null {
    const tex = gl.createTexture();
    if (!tex) return null;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.bindTexture(gl.TEXTURE_2D, null);
    return tex;
  }

  dispose(): void {
    this.disposed = true;
    if (this.gl) {
      for (const tex of this.textures.values()) {
        this.gl.deleteTexture(tex);
      }
    }
    this.textures.clear();
    this.images.clear();
    this.loading.clear();
  }
}
