import type {
  IsoFacility,
  IsoGridCoord,
  IsoGridSpan,
  IsoProcessLink,
  IsoSpriteKey,
} from '../domain/types';
import {
  computeManhattanRoute,
  getFootprintCells,
} from '../domain/isoWorldRules';
import {
  ISO_SPRITE_Y_OFFSET,
  ISO_TILE_H,
  ISO_TILE_W,
  footprintCenterWorld,
  gridToWorld,
  hexToRgba,
  sortFacilitiesByDepth,
  spriteSizeForSpan,
  type IsoCameraState,
} from './isoMath';
import {
  SOLID_FRAGMENT_SHADER,
  SOLID_VERTEX_SHADER,
  SPRITE_FRAGMENT_SHADER,
  SPRITE_VERTEX_SHADER,
  compileProgram,
} from './IsoShaders';
import { IsoTextureLoader } from './IsoTextureLoader';

export interface IsoRenderScene {
  gridRadius: number;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  isDark: boolean;
  hoveredFacilityId: string | null;
  selectedFacilityId: string | null;
  connectSourceId: string | null;
  connectWaypoints?: readonly IsoGridCoord[];
  linkVisibility?: 'all' | 'hover' | 'selected' | 'hidden';
  hoveredTile: IsoGridCoord | null;
  ghostTile: {
    grid: IsoGridCoord;
    span: IsoGridSpan;
    spriteKey: IsoSpriteKey;
    valid: boolean;
  } | null;
  draggingFacilityId: string | null;
}

const LINK_COLORS: Record<string, string> = {
  pipeline: '#0EA5E9',
  workflow: '#8B5CF6',
  data: '#06B6D4',
  power: '#10B981',
};

/**
 * ============================================================================
 * IsoGL — WEBGL2 / WEBGL1 ISOMETRIC RENDERER (+ Canvas2D Fallback)
 * ============================================================================
 */
export class IsoWebGLRenderer {
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext | null = null;
  private ctx2d: CanvasRenderingContext2D | null = null;
  private solidProg: WebGLProgram | null = null;
  private spriteProg: WebGLProgram | null = null;
  private vbo: WebGLBuffer | null = null;
  private solidLocs: {
    aPos: number;
    uViewport: WebGLUniformLocation | null;
    uCamPos: WebGLUniformLocation | null;
    uCamZoom: WebGLUniformLocation | null;
    uColor: WebGLUniformLocation | null;
  } | null = null;
  private spriteLocs: {
    aPos: number;
    aUv: number;
    uTex: WebGLUniformLocation | null;
    uViewport: WebGLUniformLocation | null;
    uCamPos: WebGLUniformLocation | null;
    uCamZoom: WebGLUniformLocation | null;
    uAlpha: WebGLUniformLocation | null;
    uTint: WebGLUniformLocation | null;
    uTintStrength: WebGLUniformLocation | null;
  } | null = null;
  private gridCache: {
    radius: number;
    even: Float32Array;
    odd: Float32Array;
    lines: Float32Array;
  } | null = null;
  private spriteQuadData = new Float32Array(24);
  private textures: IsoTextureLoader;
  readonly isWebGL: boolean;

  constructor(canvas: HTMLCanvasElement, onAssetReady: () => void) {
    this.canvas = canvas;
    let gl: WebGLRenderingContext | null = null;
    try {
      const glAttrs: WebGLContextAttributes = {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: true,
      };
      gl =
        (canvas.getContext('webgl2', glAttrs) as
          | WebGLRenderingContext
          | null) ?? canvas.getContext('webgl', glAttrs);
    } catch {
      gl = null;
    }

    if (gl) {
      const sp = compileProgram(gl, SOLID_VERTEX_SHADER, SOLID_FRAGMENT_SHADER);
      const tp = compileProgram(
        gl,
        SPRITE_VERTEX_SHADER,
        SPRITE_FRAGMENT_SHADER,
      );
      if (sp && tp) {
        this.gl = gl;
        this.solidProg = sp;
        this.spriteProg = tp;
        this.vbo = gl.createBuffer();
        this.solidLocs = {
          aPos: gl.getAttribLocation(sp, 'a_pos'),
          uViewport: gl.getUniformLocation(sp, 'u_viewport'),
          uCamPos: gl.getUniformLocation(sp, 'u_camPos'),
          uCamZoom: gl.getUniformLocation(sp, 'u_camZoom'),
          uColor: gl.getUniformLocation(sp, 'u_color'),
        };
        this.spriteLocs = {
          aPos: gl.getAttribLocation(tp, 'a_pos'),
          aUv: gl.getAttribLocation(tp, 'a_uv'),
          uTex: gl.getUniformLocation(tp, 'u_tex'),
          uViewport: gl.getUniformLocation(tp, 'u_viewport'),
          uCamPos: gl.getUniformLocation(tp, 'u_camPos'),
          uCamZoom: gl.getUniformLocation(tp, 'u_camZoom'),
          uAlpha: gl.getUniformLocation(tp, 'u_alpha'),
          uTint: gl.getUniformLocation(tp, 'u_tint'),
          uTintStrength: gl.getUniformLocation(tp, 'u_tintStrength'),
        };
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      }
    }

    if (!this.gl) {
      this.ctx2d = canvas.getContext('2d');
    }

    this.isWebGL = Boolean(this.gl);
    this.textures = new IsoTextureLoader(this.gl, onAssetReady);
  }

  resize(width: number, height: number, dpr: number): void {
    const safeW = Math.max(1, Math.floor(width * dpr));
    const safeH = Math.max(1, Math.floor(height * dpr));
    if (this.canvas.width !== safeW || this.canvas.height !== safeH) {
      this.canvas.width = safeW;
      this.canvas.height = safeH;
    }
    if (this.gl) {
      this.gl.viewport(0, 0, safeW, safeH);
    }
  }

  render(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    viewportW: number,
    viewportH: number,
    timeSec: number,
  ): void {
    if (this.gl && this.solidProg && this.spriteProg && this.vbo) {
      this.renderWebGL(scene, camera, viewportW, viewportH, timeSec);
      return;
    }
    if (this.ctx2d) {
      this.renderCanvas2D(scene, camera, viewportW, viewportH, timeSec);
    }
  }

  private renderWebGL(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    vw: number,
    vh: number,
    timeSec: number,
  ): void {
    const gl = this.gl!;
    if (scene.isDark) {
      gl.clearColor(0.039, 0.059, 0.106, 1);
    } else {
      gl.clearColor(0.918, 0.941, 0.969, 1);
    }
    gl.clear(gl.COLOR_BUFFER_BIT);

    this.drawIsoGridGL(scene, camera, vw, vh);
    this.drawLinksGL(scene, camera, vw, vh, timeSec);
    this.drawHighlightsGL(scene, camera, vw, vh);
    this.drawFacilitiesGL(scene, camera, vw, vh);
  }

  private drawSolid(
    mode: number,
    verts: number[] | Float32Array,
    color: [number, number, number, number],
    camera: IsoCameraState,
    vw: number,
    vh: number,
  ): void {
    const gl = this.gl!;
    const prog = this.solidProg!;
    const locs = this.solidLocs!;
    const data = verts instanceof Float32Array ? verts : new Float32Array(verts);
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);

    gl.enableVertexAttribArray(locs.aPos);
    gl.vertexAttribPointer(locs.aPos, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(locs.uViewport, vw, vh);
    gl.uniform2f(locs.uCamPos, camera.x, camera.y);
    gl.uniform1f(locs.uCamZoom, camera.zoom);
    gl.uniform4f(locs.uColor, color[0], color[1], color[2], color[3]);
    gl.drawArrays(mode, 0, data.length / 2);
  }

  private buildDiamondVerts(gx: number, gy: number, scale = 1): number[] {
    const c = gridToWorld(gx, gy);
    const hw = ISO_TILE_W * 0.5 * scale;
    const hh = ISO_TILE_H * 0.5 * scale;
    return [
      c.wx,
      c.wy - hh,
      c.wx + hw,
      c.wy,
      c.wx,
      c.wy + hh,
      c.wx,
      c.wy - hh,
      c.wx,
      c.wy + hh,
      c.wx - hw,
      c.wy,
    ];
  }

  private getGridGeometry(radius: number) {
    if (this.gridCache && this.gridCache.radius === radius) {
      return this.gridCache;
    }
    const evenVerts: number[] = [];
    const oddVerts: number[] = [];
    const lineVerts: number[] = [];

    for (let gx = -radius; gx <= radius; gx += 1) {
      for (let gy = -radius; gy <= radius; gy += 1) {
        const target = (gx + gy) % 2 === 0 ? evenVerts : oddVerts;
        target.push(...this.buildDiamondVerts(gx, gy, 0.985));
        const c = gridToWorld(gx, gy);
        const hw = ISO_TILE_W * 0.5;
        const hh = ISO_TILE_H * 0.5;
        lineVerts.push(
          c.wx, c.wy - hh, c.wx + hw, c.wy,
          c.wx + hw, c.wy, c.wx, c.wy + hh,
          c.wx, c.wy + hh, c.wx - hw, c.wy,
          c.wx - hw, c.wy, c.wx, c.wy - hh,
        );
      }
    }

    this.gridCache = {
      radius,
      even: new Float32Array(evenVerts),
      odd: new Float32Array(oddVerts),
      lines: new Float32Array(lineVerts),
    };
    return this.gridCache;
  }

  private drawIsoGridGL(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    vw: number,
    vh: number,
  ): void {
    const gl = this.gl!;
    const grid = this.getGridGeometry(scene.gridRadius);
    const baseFill: [number, number, number, number] = scene.isDark
      ? [0.068, 0.102, 0.172, 1]
      : [0.976, 0.984, 0.996, 1];
    const altFill: [number, number, number, number] = scene.isDark
      ? [0.078, 0.118, 0.196, 1]
      : [0.945, 0.961, 0.984, 1];

    this.drawSolid(gl.TRIANGLES, grid.even, baseFill, camera, vw, vh);
    this.drawSolid(gl.TRIANGLES, grid.odd, altFill, camera, vw, vh);
    this.drawSolid(
      gl.LINES,
      grid.lines,
      scene.isDark ? [0.22, 0.36, 0.54, 0.35] : [0.58, 0.67, 0.78, 0.38],
      camera,
      vw,
      vh,
    );
  }

  private drawLinksGL(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    vw: number,
    vh: number,
    timeSec: number,
  ): void {
    const visibility = scene.linkVisibility ?? 'all';
    if (visibility === 'hidden') return;

    const gl = this.gl!;
    const byId = new Map(scene.facilities.map((f) => [f.id, f]));

    for (const link of scene.links) {
      const from = byId.get(link.fromId);
      const to = byId.get(link.toId);
      if (!from || !to) continue;

      if (visibility === 'hover') {
        const matchesHover =
          from.id === scene.hoveredFacilityId ||
          to.id === scene.hoveredFacilityId ||
          from.id === scene.connectSourceId ||
          to.id === scene.connectSourceId;
        if (!matchesHover) continue;
      } else if (visibility === 'selected') {
        const matchesSelected =
          from.id === scene.selectedFacilityId ||
          to.id === scene.selectedFacilityId ||
          from.id === scene.connectSourceId ||
          to.id === scene.connectSourceId;
        if (!matchesSelected) continue;
      }

      const points = [from.grid, ...(link.waypoints ?? []), to.grid];
      const route: IsoGridCoord[] = [];
      for (let p = 0; p < points.length - 1; p += 1) {
        const seg = computeManhattanRoute(points[p], points[p + 1]);
        if (p === 0) route.push(...seg);
        else route.push(...seg.slice(1));
      }
      const baseHex =
        link.flowState === 'alert'
          ? '#F59E0B'
          : LINK_COLORS[link.kind] ?? '#06B6D4';
      const quadVerts: number[] = [];
      const pulseVerts: number[] = [];

      for (let i = 0; i < route.length - 1; i += 1) {
        const p0 = gridToWorld(route[i].gx, route[i].gy);
        const p1 = gridToWorld(route[i + 1].gx, route[i + 1].gy);
        const dx = p1.wx - p0.wx;
        const dy = p1.wy - p0.wy;
        const len = Math.hypot(dx, dy) || 1;
        const nx = (-dy / len) * 3.4;
        const ny = (dx / len) * 3.4;

        quadVerts.push(
          p0.wx - nx, p0.wy - ny,
          p0.wx + nx, p0.wy + ny,
          p1.wx + nx, p1.wy + ny,
          p0.wx - nx, p0.wy - ny,
          p1.wx + nx, p1.wy + ny,
          p1.wx - nx, p1.wy - ny,
        );

        const pulseT = (timeSec * 0.65 + i * 0.25) % 1;
        const px = p0.wx + dx * pulseT;
        const py = p0.wy + dy * pulseT;
        const r = 5.5;
        pulseVerts.push(
          px, py - r, px + r, py, px, py + r,
          px, py - r, px, py + r, px - r, py,
        );
      }

      this.drawSolid(
        gl.TRIANGLES,
        quadVerts,
        hexToRgba(baseHex, scene.isDark ? 0.68 : 0.78),
        camera,
        vw,
        vh,
      );
      if (link.flowState !== 'paused') {
        this.drawSolid(
          gl.TRIANGLES,
          pulseVerts,
          scene.isDark ? [1, 1, 1, 0.92] : hexToRgba(baseHex, 1),
          camera,
          vw,
          vh,
        );
      }
    }

    // Live connection preview line + source/target anchor points in connect mode
    if (scene.connectSourceId) {
      const source = byId.get(scene.connectSourceId);
      if (source) {
        const hoveredTarget = scene.hoveredFacilityId
          ? byId.get(scene.hoveredFacilityId)
          : undefined;
        const targetGrid =
          hoveredTarget && hoveredTarget.id !== source.id
            ? hoveredTarget.grid
            : scene.hoveredTile;

        const srcPt = gridToWorld(source.grid.gx, source.grid.gy);
        const anchorVerts: number[] = [];
        const addDiamond = (cx: number, cy: number, r: number) => {
          anchorVerts.push(
            cx, cy - r, cx + r, cy, cx, cy + r,
            cx, cy - r, cx, cy + r, cx - r, cy,
          );
        };
        addDiamond(srcPt.wx, srcPt.wy, 10);
        const wps = scene.connectWaypoints ?? [];
        for (const wp of wps) {
          const wpt = gridToWorld(wp.gx, wp.gy);
          addDiamond(wpt.wx, wpt.wy, 7);
        }

        const routePoints: IsoGridCoord[] = [source.grid, ...wps];
        if (targetGrid) routePoints.push(targetGrid);

        if (routePoints.length > 1) {
          const previewRoute: IsoGridCoord[] = [];
          for (let p = 0; p < routePoints.length - 1; p += 1) {
            const seg = computeManhattanRoute(routePoints[p], routePoints[p + 1]);
            if (p === 0) previewRoute.push(...seg);
            else previewRoute.push(...seg.slice(1));
          }
          const previewVerts: number[] = [];
          const pulseVerts: number[] = [];
          for (let i = 0; i < previewRoute.length - 1; i += 1) {
            const p0 = gridToWorld(previewRoute[i].gx, previewRoute[i].gy);
            const p1 = gridToWorld(
              previewRoute[i + 1].gx,
              previewRoute[i + 1].gy,
            );
            const dx = p1.wx - p0.wx;
            const dy = p1.wy - p0.wy;
            const len = Math.hypot(dx, dy) || 1;
            const nx = (-dy / len) * 4;
            const ny = (dx / len) * 4;
            previewVerts.push(
              p0.wx - nx, p0.wy - ny,
              p0.wx + nx, p0.wy + ny,
              p1.wx + nx, p1.wy + ny,
              p0.wx - nx, p0.wy - ny,
              p1.wx + nx, p1.wy + ny,
              p1.wx - nx, p1.wy - ny,
            );
            const pulseT = (timeSec * 1.15 + i * 0.3) % 1;
            const px = p0.wx + dx * pulseT;
            const py = p0.wy + dy * pulseT;
            const pr = 6.5;
            pulseVerts.push(
              px, py - pr, px + pr, py, px, py + pr,
              px, py - pr, px, py + pr, px - pr, py,
            );
          }

          const previewColor =
            hoveredTarget && hoveredTarget.id !== source.id
              ? '#10B981'
              : '#0EA5E9';
          this.drawSolid(
            gl.TRIANGLES,
            previewVerts,
            hexToRgba(previewColor, scene.isDark ? 0.8 : 0.72),
            camera,
            vw,
            vh,
          );
          this.drawSolid(
            gl.TRIANGLES,
            pulseVerts,
            [1, 1, 1, 0.95],
            camera,
            vw,
            vh,
          );

          if (targetGrid) {
            const dstPt = gridToWorld(targetGrid.gx, targetGrid.gy);
            addDiamond(dstPt.wx, dstPt.wy, 10);
          }
        }

        this.drawSolid(
          gl.TRIANGLES,
          anchorVerts,
          hexToRgba(
            hoveredTarget && hoveredTarget.id !== source.id
              ? '#10B981'
              : '#0EA5E9',
            0.95,
          ),
          camera,
          vw,
          vh,
        );
      }
    }
  }

  private drawHighlightsGL(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    vw: number,
    vh: number,
  ): void {
    const gl = this.gl!;
    if (scene.hoveredTile) {
      this.drawSolid(
        gl.TRIANGLES,
        this.buildDiamondVerts(scene.hoveredTile.gx, scene.hoveredTile.gy, 0.94),
        scene.isDark ? [0.22, 0.74, 0.97, 0.16] : [0.05, 0.52, 0.92, 0.14],
        camera,
        vw,
        vh,
      );
    }

    if (scene.ghostTile) {
      const col: [number, number, number, number] = scene.ghostTile.valid
        ? [0.06, 0.72, 0.5, 0.35]
        : [0.94, 0.27, 0.27, 0.42];
      const verts: number[] = [];
      for (const cell of getFootprintCells(
        scene.ghostTile.grid,
        scene.ghostTile.span,
      )) {
        verts.push(...this.buildDiamondVerts(cell.gx, cell.gy, 0.96));
      }
      this.drawSolid(gl.TRIANGLES, verts, col, camera, vw, vh);
    }
  }

  private drawFacilitiesGL(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    vw: number,
    vh: number,
  ): void {
    const gl = this.gl!;
    const sorted = sortFacilitiesByDepth(scene.facilities);

    for (const f of sorted) {
      const span = f.span ?? 1;
      const isSelected =
        f.id === scene.selectedFacilityId || f.id === scene.connectSourceId;
      const isHovered = f.id === scene.hoveredFacilityId;
      const isDragging = f.id === scene.draggingFacilityId;
      const cells = getFootprintCells(f.grid, span);

      if (isSelected || isHovered) {
        const hiVerts: number[] = [];
        for (const c of cells) {
          hiVerts.push(...this.buildDiamondVerts(c.gx, c.gy, 0.94));
        }
        this.drawSolid(
          gl.TRIANGLES,
          hiVerts,
          hexToRgba(f.accent, isSelected ? 0.34 : 0.2),
          camera,
          vw,
          vh,
        );
      }

      const shadowVerts: number[] = [];
      for (const c of cells) {
        shadowVerts.push(...this.buildDiamondVerts(c.gx, c.gy, 0.74));
      }
      this.drawSolid(
        gl.TRIANGLES,
        shadowVerts,
        scene.isDark ? [0, 0, 0, 0.4] : [0.08, 0.15, 0.26, 0.14],
        camera,
        vw,
        vh,
      );

      this.drawSpriteGL(
        f.spriteKey,
        f.grid,
        span,
        isDragging ? 0.45 : 1,
        isHovered ? -5 : 0,
        f.accent,
        isSelected ? 0.14 : isHovered ? 0.08 : 0,
        camera,
        vw,
        vh,
      );
    }

    if (scene.ghostTile) {
      this.drawSpriteGL(
        scene.ghostTile.spriteKey,
        scene.ghostTile.grid,
        scene.ghostTile.span,
        0.65,
        -8,
        scene.ghostTile.valid ? '#10B981' : '#EF4444',
        0.28,
        camera,
        vw,
        vh,
      );
    }
  }

  private drawSpriteGL(
    spriteKey: IsoSpriteKey,
    grid: IsoGridCoord,
    span: IsoGridSpan,
    alpha: number,
    liftY: number,
    accentHex: string,
    tintStrength: number,
    camera: IsoCameraState,
    vw: number,
    vh: number,
  ): void {
    const gl = this.gl!;
    const tex = this.textures.getTexture(spriteKey);
    if (!tex) {
      this.drawSolid(
        gl.TRIANGLES,
        this.buildDiamondVerts(grid.gx, grid.gy, 0.6),
        hexToRgba(accentHex, 0.85 * alpha),
        camera,
        vw,
        vh,
      );
      return;
    }

    const c = footprintCenterWorld(grid, span);
    const size = spriteSizeForSpan(span);
    const half = size * 0.5;
    const cy = c.wy - ISO_SPRITE_Y_OFFSET * span + liftY;
    const x0 = c.wx - half;
    const x1 = c.wx + half;
    const y0 = cy - half;
    const y1 = cy + half;

    const data = this.spriteQuadData;
    data[0] = x0; data[1] = y0; data[2] = 0; data[3] = 0;
    data[4] = x1; data[5] = y0; data[6] = 1; data[7] = 0;
    data[8] = x1; data[9] = y1; data[10] = 1; data[11] = 1;
    data[12] = x0; data[13] = y0; data[14] = 0; data[15] = 0;
    data[16] = x1; data[17] = y1; data[18] = 1; data[19] = 1;
    data[20] = x0; data[21] = y1; data[22] = 0; data[23] = 1;

    const prog = this.spriteProg!;
    const locs = this.spriteLocs!;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);

    gl.enableVertexAttribArray(locs.aPos);
    gl.enableVertexAttribArray(locs.aUv);
    gl.vertexAttribPointer(locs.aPos, 2, gl.FLOAT, false, 16, 0);
    gl.vertexAttribPointer(locs.aUv, 2, gl.FLOAT, false, 16, 8);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(locs.uTex, 0);
    gl.uniform2f(locs.uViewport, vw, vh);
    gl.uniform2f(locs.uCamPos, camera.x, camera.y);
    gl.uniform1f(locs.uCamZoom, camera.zoom);
    gl.uniform1f(locs.uAlpha, alpha);
    const [tr, tg, tb] = hexToRgba(accentHex, 1);
    gl.uniform3f(locs.uTint, tr, tg, tb);
    gl.uniform1f(locs.uTintStrength, tintStrength);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  private renderCanvas2D(
    scene: IsoRenderScene,
    camera: IsoCameraState,
    vw: number,
    vh: number,
    _timeSec: number,
  ): void {
    const ctx = this.ctx2d!;
    const dpr = this.canvas.width / Math.max(1, vw);
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = scene.isDark ? '#0A0F1B' : '#EAF0F7';
    ctx.fillRect(0, 0, vw, vh);
    ctx.translate(vw * 0.5, vh * 0.5);
    ctx.scale(camera.zoom, camera.zoom);
    ctx.translate(-camera.x, -camera.y);

    const sorted = sortFacilitiesByDepth(scene.facilities);
    for (const f of sorted) {
      const span = f.span ?? 1;
      const c = footprintCenterWorld(f.grid, span);
      const sz = spriteSizeForSpan(span);
      const img = this.textures.getImage(f.spriteKey);
      if (img) {
        ctx.drawImage(
          img,
          c.wx - sz * 0.5,
          c.wy - ISO_SPRITE_Y_OFFSET * span - sz * 0.5,
          sz,
          sz,
        );
      } else {
        ctx.fillStyle = f.accent;
        ctx.beginPath();
        ctx.arc(c.wx, c.wy, 22 * span, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  dispose(): void {
    this.textures.dispose();
    this.gridCache = null;
    this.solidLocs = null;
    this.spriteLocs = null;
    if (this.gl) {
      if (this.vbo) this.gl.deleteBuffer(this.vbo);
      if (this.solidProg) this.gl.deleteProgram(this.solidProg);
      if (this.spriteProg) this.gl.deleteProgram(this.spriteProg);
    }
    this.gl = null;
    this.ctx2d = null;
  }
}
