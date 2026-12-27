import React, { useState } from 'react';
import type { VerdantHeartRatePoint, VerdantRangeKey } from './verdantTypes';

export interface VerdantHeartRateCardProps {
  data: readonly VerdantHeartRatePoint[];
  restingBpm?: number;
}

export const VerdantHeartRateCard: React.FC<VerdantHeartRateCardProps> = ({
  data,
  restingBpm = 61,
}) => {
  const [range, setRange] = useState<VerdantRangeKey>('live');
  const latest = data[data.length - 1];
  const width = 260;
  const height = 98;
  const stepX = width / Math.max(1, data.length - 1);

  const pathD = data
    .map((pt, i) => {
      const x = i * stepX;
      const y = height - 16 - ((pt.bpm - 56) / 36) * (height - 32);
      if (i === 0) return `M ${x.toFixed(1)} ${y.toFixed(1)}`;
      const prev = data[i - 1];
      const px = (i - 1) * stepX;
      const py = height - 16 - ((prev.bpm - 56) / 36) * (height - 32);
      const cx = (px + x) / 2;
      return `C ${cx.toFixed(1)} ${py.toFixed(1)}, ${cx.toFixed(1)} ${y.toFixed(1)}, ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <article className="vg-card" aria-label="Heart rate">
      <div className="vg-card-head">
        <h3 className="vg-card-title">Heart rate</h3>
        <select
          className="vg-chip-select"
          aria-label="Heart rate range"
          value={range}
          onChange={(e) => setRange(e.target.value as VerdantRangeKey)}
        >
          <option value="live">Live</option>
          <option value="1h">1 hour</option>
          <option value="24h">24 hours</option>
        </select>
      </div>

      <div className="vg-metric-body">
        <div>
          <svg viewBox={`0 0 ${width} ${height + 16}`} width="100%" height="114" role="img" aria-label="Heart rate live wave chart">
            {data.map((pt, i) => {
              const x = i * stepX;
              const barH = (pt.barLevel / 100) * 62;
              const y = height - 12 - barH;
              return (
                <rect
                  key={pt.label}
                  x={x - 3}
                  y={y}
                  width="6"
                  height={barH}
                  rx="3"
                  fill="rgba(165, 222, 68, 0.24)"
                />
              );
            })}
            <path d={pathD} fill="none" stroke="#9ad63a" strokeWidth="3" strokeLinecap="round" />
            <circle cx={width} cy={height - 16 - ((latest.bpm - 56) / 36) * (height - 32)} r="5" fill="#9ad63a" stroke="var(--vg-surface)" strokeWidth="2.5" />
            <g transform={`translate(${width - 54}, 20)`}>
              <rect width="48" height="20" rx="10" fill="var(--vg-pine)" />
              <text x="24" y="13.5" textAnchor="middle" fill="#f3f7f0" fontSize="9.5" fontWeight="700">
                {latest.bpm} bpm
              </text>
            </g>
            {['-60s', '-45s', '-30s', '-15s', 'now'].map((lbl, idx) => (
              <text
                key={lbl}
                x={idx * (width / 4)}
                y={height + 10}
                textAnchor={idx === 0 ? 'start' : idx === 4 ? 'end' : 'middle'}
                fill="var(--vg-text-muted)"
                fontSize="9.5"
              >
                {lbl}
              </text>
            ))}
          </svg>
        </div>

        <div className="vg-metric-side">
          <span className="vg-metric-num">{latest.bpm}</span>
          <span className="vg-metric-unit">bpm · resting {restingBpm}</span>
          <span className="vg-status-pill">
            <span className="vg-status-dot" aria-hidden="true" />
            Normal
          </span>
        </div>
      </div>
    </article>
  );
};
