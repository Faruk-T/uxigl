import React from 'react';
import type { IsoFacility, IsoProcessLink } from '../domain/types';
import { IsoGlassCapsuleLayer } from './IsoGlassPrimitives';

export interface IsoMiniMapProps {
  gridRadius: number;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  selectedFacilityId: string | null;
  camera?: { x: number; y: number; zoom: number };
  viewport?: { width: number; height: number };
  onPanToGrid?: (gx: number, gy: number) => void;
  onFocusFacility: (facility: IsoFacility) => void;
}

/**
 * ============================================================================
 * IsoGL — COMPACT TACTICAL RADAR MINIMAP
 * ============================================================================
 */
export const IsoMiniMap: React.FC<IsoMiniMapProps> = ({
  gridRadius,
  facilities,
  links,
  selectedFacilityId,
  camera,
  viewport,
  onPanToGrid,
  onFocusFacility,
}) => {
  const size = 124;
  const center = size * 0.5;
  const scale = (size * 0.42) / Math.max(1, gridRadius);
  const draggingRef = React.useRef(false);

  const toRadar = (gx: number, gy: number) => ({
    x: center + (gx - gy) * scale * 0.65,
    y: center + (gx + gy) * scale * 0.42,
  });

  const panFromPointer = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!onPanToGrid) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width) * size - center;
    const ry = ((e.clientY - rect.top) / rect.height) * size - center;
    const diff = rx / (scale * 0.65);
    const sum = ry / (scale * 0.42);
    const gx = Math.max(-gridRadius, Math.min(gridRadius, (sum + diff) * 0.5));
    const gy = Math.max(-gridRadius, Math.min(gridRadius, (sum - diff) * 0.5));
    onPanToGrid(gx, gy);
  };

  const byId = new Map(facilities.map((f) => [f.id, f]));

  const viewRect = (() => {
    if (!camera || !viewport || viewport.width < 1 || viewport.height < 1) {
      return null;
    }
    const worldSpan = Math.max(1, gridRadius) * 2 * 64;
    const zoom = Math.max(0.2, camera.zoom);
    const rw = Math.min(size - 16, Math.max(16, (viewport.width / (worldSpan * zoom)) * (size - 20)));
    const rh = Math.min(size - 16, Math.max(12, (viewport.height / (worldSpan * 0.65 * zoom)) * (size - 24)));
    const cx = center + (camera.x / (worldSpan * 0.5)) * (size * 0.34);
    const cy = center + (camera.y / (worldSpan * 0.35)) * (size * 0.34);
    return {
      x: Math.max(4, Math.min(size - rw - 4, cx - rw * 0.5)),
      y: Math.max(4, Math.min(size - rh - 4, cy - rh * 0.5)),
      width: rw,
      height: rh,
    };
  })();

  return (
    <aside
      className="iso-minimap iso-glass-capsule"
      data-glass-host=""
      aria-label="Mini Harita"
    >
      <IsoGlassCapsuleLayer />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="iso-minimap-svg"
        style={{ cursor: onPanToGrid ? 'grab' : undefined, touchAction: 'none' }}
        onPointerDown={(e) => {
          if (!onPanToGrid) return;
          draggingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          panFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          panFromPointer(e);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
      >
        <polygon
          points={`${center},12 ${size - 10},${center} ${center},${size - 12} 10,${center}`}
          className="iso-minimap-plate"
        />
        {links.map((link) => {
          const from = byId.get(link.fromId);
          const to = byId.get(link.toId);
          if (!from || !to) return null;
          const p0 = toRadar(from.grid.gx, from.grid.gy);
          const p1 = toRadar(to.grid.gx, to.grid.gy);
          return (
            <line
              key={link.id}
              x1={p0.x}
              y1={p0.y}
              x2={p1.x}
              y2={p1.y}
              className="iso-minimap-link"
            />
          );
        })}
        {facilities.map((f) => {
          const p = toRadar(f.grid.gx, f.grid.gy);
          const active = f.id === selectedFacilityId;
          return (
            <g
              key={f.id}
              className="iso-minimap-node"
              onClick={() => onFocusFacility(f)}
            >
              <circle
                cx={p.x}
                cy={p.y}
                r={f.isNexus ? 5.5 : active ? 5 : 3.8}
                fill={f.accent}
                stroke={active ? '#FFFFFF' : 'none'}
                strokeWidth={1.5}
              >
                <title>{f.label}</title>
              </circle>
            </g>
          );
        })}
        {viewRect && (
          <rect
            x={viewRect.x}
            y={viewRect.y}
            width={viewRect.width}
            height={viewRect.height}
            rx={3}
            fill="rgba(16, 185, 129, 0.22)"
            stroke="#10B981"
            strokeWidth={2}
            style={{ pointerEvents: 'none' }}
          />
        )}
      </svg>
    </aside>
  );
};
