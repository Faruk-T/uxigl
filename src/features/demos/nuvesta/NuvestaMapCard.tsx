import React, { useState } from 'react';
import { MapPin, Train } from 'lucide-react';
import type { NuvestaMapLayer, NuvestaProperty } from './nuvestaTypes';

export interface NuvestaMapCardProps {
  property: NuvestaProperty;
}

const LAYERS: Array<{ id: NuvestaMapLayer; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'transit', label: 'Transit' },
  { id: 'comps', label: 'Comps' },
];

export const NuvestaMapCard: React.FC<NuvestaMapCardProps> = ({ property }) => {
  const [layer, setLayer] = useState<NuvestaMapLayer>('all');
  const [zoom, setZoom] = useState<number>(1);

  const visiblePins = property.mapPins.filter(
    (pin) => layer === 'all' || pin.layer === layer
  );

  return (
    <section className="nv-map-card" aria-label="Neighborhood map preview">
      <div className="nv-map-head">
        <div>
          <div className="nv-map-title">{property.district}</div>
          <div className="nv-map-sub">
            Walk {property.walkScore} · Transit {property.transitScore}
          </div>
        </div>
        <div className="nv-map-layers" role="tablist" aria-label="Map layers">
          {LAYERS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={layer === item.id}
              className={`nv-layer-btn${layer === item.id ? ' is-active' : ''}`}
              onClick={() => setLayer(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="nv-map-canvas">
        <svg
          className="nv-map-svg"
          viewBox="0 0 320 160"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          style={{
            transform: `scale(${zoom})`,
            transition: 'transform 180ms ease',
            transformOrigin: 'center center',
          }}
        >
          <rect width="320" height="160" fill="var(--nv-map-bg)" />
          <path d="M0 0 H78 L64 68 H0 Z" fill="var(--nv-map-park)" />
          <path d="M235 160 C255 125, 290 112, 320 110 V160 Z" fill="var(--nv-map-water)" />
          <path
            d="M0 42 H320 M0 98 H320 M0 134 H320 M56 0 V160 M138 0 V160 M228 0 V160 M190 0 L265 160"
            stroke="var(--nv-map-road)"
            strokeWidth="5"
            fill="none"
          />
          <circle
            cx="148"
            cy="78"
            r="46"
            fill="rgba(37, 99, 235, 0.08)"
            stroke="rgba(37, 99, 235, 0.35)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle cx="148" cy="78" r="6" fill="var(--nv-primary)" />
          <circle cx="148" cy="78" r="11" fill="rgba(37, 99, 235, 0.2)" />
        </svg>

        {visiblePins.map((pin) => (
          <span
            key={pin.id}
            className={`nv-map-pin${pin.layer === 'transit' ? ' is-transit' : ''}`}
            style={{ left: `${pin.xPercent}%`, top: `${pin.yPercent}%` }}
          >
            {pin.layer === 'transit' && (
              <Train size={10} style={{ display: 'inline', marginRight: 3, verticalAlign: -1 }} />
            )}
            {pin.priceLabel}
          </span>
        ))}

        <div className="nv-map-callout">
          <img src={property.image} alt="" />
          <div style={{ minWidth: 0 }}>
            <div className="nv-map-callout-title">{property.title}</div>
            <div className="nv-map-callout-sub">
              {property.priceLabel.replace('.00', '')}/mo · {property.walkMinutes}m walk to{' '}
              {property.nearestTransit}
            </div>
          </div>
        </div>

        <div className="nv-map-zoom">
          <button
            type="button"
            aria-label="Zoom in map"
            onClick={() => setZoom((z) => Math.min(1.4, Number((z + 0.15).toFixed(2))))}
          >
            +
          </button>
          <button
            type="button"
            aria-label="Zoom out map"
            onClick={() => setZoom((z) => Math.max(0.9, Number((z - 0.15).toFixed(2))))}
          >
            −
          </button>
        </div>
      </div>

      <div className="nv-map-foot">
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          <span className="nv-walk-pill">
            <MapPin size={10} style={{ display: 'inline', marginRight: 3, verticalAlign: -1 }} />
            {property.walkMinutes}m
          </span>
          <span className="nv-walk-pill">Park 2m</span>
          <span className="nv-walk-pill">Cafe 5m</span>
        </div>
        <span className="nv-radius-pill">5m walk radius</span>
      </div>
    </section>
  );
};
