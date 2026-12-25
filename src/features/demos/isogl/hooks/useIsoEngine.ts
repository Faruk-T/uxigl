import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  IsoBuildTemplate,
  IsoFacility,
  IsoGridCoord,
  IsoProcessLink,
  IsoToolMode,
} from '../domain/types';
import { canPlaceFacilityAt } from '../domain/isoWorldRules';
import { IsoCamera } from '../engine/IsoCamera';
import {
  IsoInputController,
} from '../engine/IsoInputController';
import {
  IsoWebGLRenderer,
  type IsoRenderScene,
} from '../engine/IsoWebGLRenderer';
import { gridToWorld, type IsoCameraState } from '../engine/isoMath';

export interface UseIsoEngineOptions {
  gridRadius: number;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  linkVisibility?: 'all' | 'hover' | 'selected' | 'hidden';
  isDark: boolean;
  reducedMotion: boolean;
  toolMode: IsoToolMode;
  activeTemplate: IsoBuildTemplate | null;
  selectedFacilityId: string | null;
  connectSourceId: string | null;
  connectWaypoints?: readonly IsoGridCoord[];
  onFacilityClick: (facility: IsoFacility) => void;
  onMoveFacility: (facilityId: string, target: IsoGridCoord) => boolean;
  onBuildAtTile: (coord: IsoGridCoord) => void;
  onConnectTileClick?: (coord: IsoGridCoord) => void;
  onContextMenu?: (payload: {
    clientX: number;
    clientY: number;
    facility: IsoFacility | null;
    tile: IsoGridCoord;
  }) => void;
}

export function useIsoEngine(options: UseIsoEngineOptions) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cameraRef = useRef<IsoCamera>(new IsoCamera());
  const rendererRef = useRef<IsoWebGLRenderer | null>(null);
  const viewportRef = useRef({ width: 1200, height: 720 });
  const hoveredFacilityRef = useRef<string | null>(null);
  const hoveredTileRef = useRef<IsoGridCoord | null>(null);
  const draggingRef = useRef<{ facility: IsoFacility; grid: IsoGridCoord } | null>(
    null,
  );
  const dirtyRef = useRef(true);
  const visibleRef = useRef(true);
  const [cameraSnapshot, setCameraSnapshot] = useState<IsoCameraState>(() =>
    cameraRef.current.getState(),
  );
  const [viewportSnapshot, setViewportSnapshot] = useState({
    width: 1200,
    height: 720,
  });
  const [isWebGL, setIsWebGL] = useState(true);
  const [hoveredFacilityId, setHoveredFacilityId] = useState<string | null>(
    null,
  );

  const optsRef = useRef(options);
  optsRef.current = options;

  const markDirty = useCallback(() => {
    dirtyRef.current = true;
  }, []);

  const syncCameraSnapshot = useCallback(() => {
    setCameraSnapshot(cameraRef.current.getState());
  }, []);

  const focusCenter = useCallback(
    (zoom = 1.02) => {
      cameraRef.current.flyTo(0, -10, zoom, 520);
      markDirty();
    },
    [markDirty],
  );

  const focusGrid = useCallback(
    (gx: number, gy: number, zoom = 1.12) => {
      const { wx, wy } = gridToWorld(gx, gy);
      cameraRef.current.flyTo(wx, wy, zoom, 420);
      markDirty();
    },
    [markDirty],
  );

  const zoomStep = useCallback(
    (factor: number) => {
      const vp = viewportRef.current;
      cameraRef.current.zoomAtScreenPoint(
        factor,
        vp.width * 0.5,
        vp.height * 0.5,
        vp.width,
        vp.height,
      );
      syncCameraSnapshot();
      markDirty();
    },
    [markDirty, syncCameraSnapshot],
  );

  useEffect(() => {
    dirtyRef.current = true;
  }, [
    options.gridRadius,
    options.facilities,
    options.links,
    options.linkVisibility,
    options.isDark,
    options.toolMode,
    options.activeTemplate,
    options.selectedFacilityId,
    options.connectSourceId,
    options.connectWaypoints,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const notifyGlassHosts = () => {
      const root = canvas.closest('[data-liquid-glass-root]') ?? document;
      root.querySelectorAll('[data-glass-host]').forEach((el) => {
        el.dispatchEvent(new Event('glass-measure'));
      });
    };

    const renderer = new IsoWebGLRenderer(canvas, () => {
      dirtyRef.current = true;
      notifyGlassHosts();
    });
    rendererRef.current = renderer;
    setIsWebGL(renderer.isWebGL);

    const renderCurrentFrame = (nowMs: number) => {
      const cur = optsRef.current;
      let ghostTile: IsoRenderScene['ghostTile'] = null;
      if (draggingRef.current) {
        const { facility, grid } = draggingRef.current;
        const span = facility.span ?? 1;
        ghostTile = {
          grid,
          span,
          spriteKey: facility.spriteKey,
          valid: canPlaceFacilityAt(
            cur.facilities,
            grid,
            cur.gridRadius,
            facility.id,
            span,
          ),
        };
      } else if (
        cur.toolMode === 'build' &&
        cur.activeTemplate &&
        hoveredTileRef.current
      ) {
        const span = cur.activeTemplate.defaultSpan ?? 1;
        ghostTile = {
          grid: hoveredTileRef.current,
          span,
          spriteKey: cur.activeTemplate.spriteKey,
          valid: canPlaceFacilityAt(
            cur.facilities,
            hoveredTileRef.current,
            cur.gridRadius,
            undefined,
            span,
          ),
        };
      }

      const scene: IsoRenderScene = {
        gridRadius: cur.gridRadius,
        facilities: cur.facilities,
        links: cur.links,
        isDark: cur.isDark,
        hoveredFacilityId: hoveredFacilityRef.current,
        selectedFacilityId: cur.selectedFacilityId,
        connectSourceId: cur.connectSourceId,
        connectWaypoints: cur.connectWaypoints,
        linkVisibility: cur.linkVisibility ?? 'all',
        hoveredTile: hoveredTileRef.current,
        ghostTile,
        draggingFacilityId: draggingRef.current?.facility.id ?? null,
      };

      const vp = viewportRef.current;
      renderer.render(
        scene,
        cameraRef.current.getState(),
        vp.width,
        vp.height,
        nowMs * 0.001,
      );
    };

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width || window.innerWidth));
      const h = Math.max(240, Math.round(rect.height || window.innerHeight));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewportRef.current = { width: w, height: h };
      setViewportSnapshot({ width: w, height: h });
      renderer.resize(w, h, dpr);
      dirtyRef.current = true;
    };
    updateSize();
    renderCurrentFrame(performance.now());
    notifyGlassHosts();

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateSize)
        : null;
    ro?.observe(canvas);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visibleRef.current = entries[0]?.isIntersecting ?? true;
              if (visibleRef.current) dirtyRef.current = true;
            },
            { threshold: 0.01 },
          )
        : null;
    io?.observe(canvas);

    const input = new IsoInputController(canvas, cameraRef.current, {
      getFacilities: () => optsRef.current.facilities,
      getToolMode: () => optsRef.current.toolMode,
      getViewport: () => viewportRef.current,
      onCameraChange: () => {
        dirtyRef.current = true;
        setCameraSnapshot(cameraRef.current.getState());
      },
      onHoverChange: (facilityId, tile) => {
        const facilityChanged = hoveredFacilityRef.current !== facilityId;
        const tileChanged =
          hoveredTileRef.current?.gx !== tile?.gx ||
          hoveredTileRef.current?.gy !== tile?.gy;
        if (facilityChanged || tileChanged) {
          hoveredFacilityRef.current = facilityId;
          hoveredTileRef.current = tile;
          dirtyRef.current = true;
          if (facilityChanged) {
            setHoveredFacilityId(facilityId);
          }
        }
      },
      onFacilityClick: (f) => optsRef.current.onFacilityClick(f),
      onFacilityDragStart: (f) => {
        draggingRef.current = { facility: f, grid: { ...f.grid } };
        dirtyRef.current = true;
      },
      onFacilityDragMove: (f, grid) => {
        draggingRef.current = { facility: f, grid };
        dirtyRef.current = true;
      },
      onFacilityDragEnd: (f, grid) => {
        draggingRef.current = null;
        optsRef.current.onMoveFacility(f.id, grid);
        dirtyRef.current = true;
      },
      onBuildTileClick: (grid) => {
        optsRef.current.onBuildAtTile(grid);
        dirtyRef.current = true;
      },
      onConnectTileClick: (grid) => {
        optsRef.current.onConnectTileClick?.(grid);
        dirtyRef.current = true;
      },
      onContextMenu: (payload) => {
        optsRef.current.onContextMenu?.(payload);
      },
    });

    let rafId = 0;
    let lastFlowRender = 0;
    const loop = (now: number) => {
      rafId = window.requestAnimationFrame(loop);
      if (!visibleRef.current) return;

      const cur = optsRef.current;
      const camMoved = cameraRef.current.tick(now);
      if (camMoved) {
        setCameraSnapshot(cameraRef.current.getState());
      }

      const hasLiveFlow =
        !cur.reducedMotion && cur.links.some((l) => l.flowState !== 'paused');
      const isUrgent = dirtyRef.current || camMoved;
      if (!isUrgent) {
        if (!hasLiveFlow || now - lastFlowRender < 33) return;
      }
      dirtyRef.current = false;
      lastFlowRender = now;

      renderCurrentFrame(now);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      input.dispose();
      ro?.disconnect();
      io?.disconnect();
      renderer.dispose();
      rendererRef.current = null;
    };
  }, []);

  return {
    canvasRef,
    cameraSnapshot,
    viewportSnapshot,
    hoveredFacilityId,
    isWebGL,
    focusCenter,
    focusGrid,
    zoomStep,
  };
}
