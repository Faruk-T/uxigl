import React, { useState } from 'react';
import type {
  IsoFacility,
  IsoLabelVisibility,
  IsoToolMode,
} from '../domain/types';
import {
  footprintCenterWorld,
  worldToScreen,
  type IsoCameraState,
} from '../engine/isoMath';

export interface IsoViewportCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  facilities: readonly IsoFacility[];
  camera: IsoCameraState;
  viewport: { width: number; height: number };
  toolMode: IsoToolMode;
  hoveredFacilityId: string | null;
  selectedFacilityId: string | null;
  connectSourceId: string | null;
  showLabels: boolean;
  labelVisibility: IsoLabelVisibility;
  onFacilityLabelClick: (facility: IsoFacility) => void;
  onFacilityContextMenu?: (
    facility: IsoFacility,
    clientX: number,
    clientY: number,
  ) => void;
}

/**
 * ============================================================================
 * IsoGL — WEBGL VIEWPORT + RAZOR-SHARP PROJECTED FACILITY MICRO-TAGS
 * ============================================================================
 */
export const IsoViewportCanvas: React.FC<IsoViewportCanvasProps> = ({
  canvasRef,
  facilities,
  camera,
  viewport,
  toolMode,
  hoveredFacilityId,
  selectedFacilityId,
  connectSourceId,
  showLabels,
  labelVisibility,
  onFacilityLabelClick,
  onFacilityContextMenu,
}) => {
  const [hoveredTagId, setHoveredTagId] = useState<string | null>(null);
  const renderLabelLayer = showLabels && labelVisibility !== 'hidden';

  return (
    <div className={`iso-viewport-stage mode-${toolMode}`}>
      <canvas
        ref={canvasRef}
        className="iso-webgl-canvas"
        data-testid="isogl-canvas"
        aria-label="IsoGL İzometrik WebGL Haritası"
      />

      {renderLabelLayer && (
        <div
          className={`iso-label-layer is-mode-${labelVisibility}`}
          data-label-visibility={labelVisibility}
          data-testid="isogl-label-layer"
          aria-label="Harita Birimleri"
        >
          {facilities.map((f) => {
            const span = f.span ?? 1;
            const world = footprintCenterWorld(f.grid, span);
            const screen = worldToScreen(
              world.wx,
              world.wy + 28 * span,
              camera,
              viewport.width,
              viewport.height,
            );
            const isSelected =
              f.id === selectedFacilityId || f.id === connectSourceId;
            const isVisible =
              labelVisibility === 'always' ||
              f.id === hoveredFacilityId ||
              f.id === hoveredTagId ||
              f.id === connectSourceId;

            return (
              <button
                key={f.id}
                type="button"
                className={`iso-facility-tag ${isVisible ? 'is-visible' : ''} ${isSelected ? 'is-selected' : ''} ${f.isNexus ? 'is-nexus' : ''}`}
                style={{
                  transform: `translate3d(${Math.round(screen.sx)}px, ${Math.round(screen.sy)}px, 0) translate(-50%, 0)`,
                  '--iso-tag-accent': f.accent,
                } as React.CSSProperties}
                onPointerEnter={() => setHoveredTagId(f.id)}
                onPointerLeave={() =>
                  setHoveredTagId((cur) => (cur === f.id ? null : cur))
                }
                onClick={() => onFacilityLabelClick(f)}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onFacilityContextMenu?.(f, e.clientX, e.clientY);
                }}
                data-testid={`isogl-facility-${f.id}`}
              >
                <span className={`iso-led is-${f.status}`} aria-hidden="true" />
                <span className="iso-tag-name">{f.label}</span>
                <span className="iso-tag-kpi">{f.kpi}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
