import React, { useRef, useState } from 'react';
import { GripHorizontal, ZoomIn, ZoomOut } from 'lucide-react';
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
} from '../../../../components/liquid-glass';
import type { IsoFacility, IsoProcessLink } from '../domain/types';
import { ISO_TILE_H, ISO_TILE_W } from '../engine/isoMath';
import { IsoGlassCapsuleLayer } from './IsoGlassPrimitives';

export interface IsoMiniMapProps {
  gridRadius: number;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  selectedFacilityId: string | null;
  camera?: { x: number; y: number; zoom: number };
  viewport?: { width: number; height: number };
  onPanToGrid?: (gx: number, gy: number) => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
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
  onZoomIn,
  onZoomOut,
  onFocusFacility,
}) => {
  const size = 124;
  const center = size * 0.5;
  const scale = (size * 0.42) / Math.max(1, gridRadius);
  const draggingRef = useRef(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const moveRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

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
    const zoom = Math.max(0.2, camera.zoom);
    // Exact inverse of worldToScreen using real isometric tile dimensions
    const halfW = viewport.width / (2 * zoom);
    const halfH = viewport.height / (2 * zoom);
    const rxPerWx = (scale * 0.65) / (ISO_TILE_W * 0.5);
    const ryPerWy = (scale * 0.42) / (ISO_TILE_H * 0.5);
    const cx = center + camera.x * rxPerWx;
    const cy = center + camera.y * ryPerWy;
    const rw = Math.min(size - 8, Math.max(12, halfW * 2 * rxPerWx));
    const rh = Math.min(size - 8, Math.max(10, halfH * 2 * ryPerWy));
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
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      }}
    >
      <IsoGlassCapsuleLayer />
      <div
        aria-label="Mini haritayı taşı"
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          cursor: 'grab',
          color: 'var(--iso-text-muted)',
          touchAction: 'none',
          lineHeight: 0,
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          e.currentTarget.setPointerCapture(e.pointerId);
          moveRef.current = { sx: e.clientX, sy: e.clientY, ox: offset.x, oy: offset.y };
        }}
        onPointerMove={(e) => {
          const m = moveRef.current;
          if (!m) return;
          setOffset({ x: m.ox + (e.clientX - m.sx), y: m.oy + (e.clientY - m.sy) });
        }}
        onPointerUp={() => { moveRef.current = null; }}
        onPointerCancel={() => { moveRef.current = null; }}
      >
        <GripHorizontal size={14} aria-hidden="true" />
      </div>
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
      {(onZoomOut || onZoomIn) && (
        <div style={{ paddingTop: 2, paddingBottom: 2 }}>
          <GlassButtonGroup size="sm" aria-label="Yakınlaştırma Kontrolleri">
            {onZoomOut && (
              <GlassButtonGroupItem
                type="button"
                onClick={onZoomOut}
                aria-label="Uzaklaştır"
                title="Uzaklaştır"
              >
                <ZoomOut size={14} aria-hidden="true" />
              </GlassButtonGroupItem>
            )}
            {onZoomIn && (
              <GlassButtonGroupItem
                type="button"
                onClick={onZoomIn}
                aria-label="Yakınlaştır"
                title="Yakınlaştır"
              >
                <ZoomIn size={14} aria-hidden="true" />
              </GlassButtonGroupItem>
            )}
          </GlassButtonGroup>
        </div>
      )}
    </aside>
  );
};
