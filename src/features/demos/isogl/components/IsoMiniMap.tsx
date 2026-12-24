import React from 'react';
import type { IsoFacility, IsoProcessLink } from '../domain/types';
import { IsoGlassCapsuleLayer } from './IsoGlassPrimitives';

export interface IsoMiniMapProps {
  gridRadius: number;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  selectedFacilityId: string | null;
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
  onFocusFacility,
}) => {
  const size = 124;
  const center = size * 0.5;
  const scale = (size * 0.42) / Math.max(1, gridRadius);

  const toRadar = (gx: number, gy: number) => ({
    x: center + (gx - gy) * scale * 0.65,
    y: center + (gx + gy) * scale * 0.42,
  });

  const byId = new Map(facilities.map((f) => [f.id, f]));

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
      </svg>
    </aside>
  );
};
