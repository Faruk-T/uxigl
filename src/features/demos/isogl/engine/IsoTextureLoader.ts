import type { IsoBrandLogoConfig, IsoSpriteKey } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — TEXTURE & SPRITE CACHE (WebGL + Canvas2D Dual Support)
 * ============================================================================
 * Asynchronously loads Nano Banana PNG sprites or custom isometric brand logo
 * URLs, binds them as WebGL textures with NPOT-safe clamping, and disposes
 * every GPU texture cleanly on unmount.
 */

export const ISO_SPRITE_BASE_PATH = '/demos/isogl/sprites';
export const DEFAULT_ISO_BRAND_LOGO_KEY: IsoSpriteKey = 'iso-uxigl-logo';

export function getSpriteUrl(spriteKey: IsoSpriteKey): string {
  return `${ISO_SPRITE_BASE_PATH}/${spriteKey}.png`;
}

export function resolveBrandLogoUrl(brandLogo?: IsoBrandLogoConfig): string {
  if (brandLogo?.src) return brandLogo.src;
  return getSpriteUrl(brandLogo?.spriteKey ?? DEFAULT_ISO_BRAND_LOGO_KEY);
}

export class IsoTextureLoader {
  private gl: WebGLRenderingContext | null;
  private textures = new Map<string, WebGLTexture>();
  private images = new Map<string, HTMLImageElement>();
  private loading = new Set<string>();
  private disposed = false;
  private onLoaded: () => void;

  constructor(gl: WebGLRenderingContext | null, onLoaded: () => void) {
    this.gl = gl;
    this.onLoaded = onLoaded;
  }

  getTexture(key: IsoSpriteKey, customSrc?: string): WebGLTexture | null {
    const url = customSrc || getSpriteUrl(key);
    const existing = this.textures.get(url);
    if (existing) return existing;
    this.requestLoad(url);
    return null;
  }

  getImage(key: IsoSpriteKey, customSrc?: string): HTMLImageElement | null {
    const url = customSrc || getSpriteUrl(key);
    const existing = this.images.get(url);
    if (existing && existing.complete && existing.naturalWidth > 0) {
      return existing;
    }
    this.requestLoad(url);
    return null;
  }

  private requestLoad(url: string): void {
    if (this.disposed || this.loading.has(url)) return;
    if (typeof Image === 'undefined') return;
    this.loading.add(url);

    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (this.disposed) return;
      this.images.set(url, img);
      if (this.gl) {
        const tex = this.uploadToWebGL(this.gl, img);
        if (tex) this.textures.set(url, tex);
      }
      this.onLoaded();
    };
    img.onerror = () => {
      this.loading.delete(url);
    };
    img.src = url;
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
