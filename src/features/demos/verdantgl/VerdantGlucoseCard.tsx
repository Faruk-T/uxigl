import React, { useState } from 'react';
import type { VerdantGlucosePoint, VerdantGlucoseRangeKey } from './verdantTypes';

export interface VerdantGlucoseCardProps {
  data: readonly VerdantGlucosePoint[];
}

export const VerdantGlucoseCard: React.FC<VerdantGlucoseCardProps> = ({ data }) => {
  const [range, setRange] = useState<VerdantGlucoseRangeKey>('today');
  const [activeIdx, setActiveIdx] = useState<number>(2);

  const selected = data[activeIdx] ?? data[0];
  const latest = data[data.length - 1];
  const inRangePct = Math.round(
    (data.filter((d) => d.inRange).length / Math.max(1, data.length)) * 100,
  );

  const width = 260;
  const height = 104;
  const stepX = (width - 20) / Math.max(1, data.length - 1);
  const toY = (val: number) => height - 16 - ((val - 70) / 56) * 66;

  const bandTop = toY(104);
  const bandBottom = toY(76);
  const tooltipX = Math.min(width - 96, Math.max(2, 10 + activeIdx * stepX - 46));

  return (
    <article className="vg-card" aria-label="Blood glucose">
      <div className="vg-card-head">
        <h3 className="vg-card-title">Blood glucose</h3>
        <select
          className="vg-chip-select"
          aria-label="Blood glucose range"
          value={range}
          onChange={(e) => setRange(e.target.value as VerdantGlucoseRangeKey)}
        >
          <option value="today">Today</option>
          <option value="week">7 days</option>
        </select>
      </div>

      <div className="vg-metric-body">
        <div>
          <svg viewBox={`0 0 ${width} ${height + 12}`} width="100%" height="114" role="img" aria-label="Blood glucose target range chart">
            <rect
              x="4"
              y={bandTop}
              width={width - 8}
              height={Math.max(18, bandBottom - bandTop)}
              rx="6"
              fill="rgba(181, 233, 82, 0.16)"
            />
            <line
              x1="4"
              x2={width - 4}
              y1={bandTop}
              y2={bandTop}
              stroke="#98d13b"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            {data.map((pt, i) => {
              const x = 10 + i * stepX;
              const yLow = toY(pt.low);
              const yHigh = toY(pt.high);
              const yVal = toY(pt.value);
              const isSelected = i === activeIdx;
              const strokeColor = pt.inRange ? (isSelected ? '#d86e58' : '#809184') : '#d86e58';
              return (
                <g
                  key={pt.time}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setActiveIdx(i)}
                  onClick={() => setActiveIdx(i)}
                >
                  <line x1={x} x2={x} y1={yHigh} y2={yLow} stroke={strokeColor} strokeWidth={isSelected ? 2 : 1.4} opacity={isSelected ? 1 : 0.72} />
                  <circle cx={x} cy={yVal} r={isSelected ? 4.5 : 3.2} fill="var(--vg-surface)" stroke={strokeColor} strokeWidth="2" />
                </g>
              );
            })}
            <g transform={`translate(${tooltipX}, 2)`}>
              <rect width="92" height="30" rx="8" fill="var(--vg-pine)" />
              <text x="8" y="13" fill="#f3f7f0" fontSize="9.2" fontWeight="700">
                {selected.value} mg/dL
              </text>
              <text x="8" y="24" fill="rgba(235,245,232,0.72)" fontSize="7.6">
                {selected.low}-{selected.high} · {selected.time}
              </text>
            </g>
            {['00', '04', '08', '12', '16', '20'].map((lbl, idx) => (
              <text
                key={lbl}
                x={10 + idx * ((width - 20) / 5)}
                y={height + 4}
                textAnchor="middle"
                fill="var(--vg-text-muted)"
                fontSize="9.2"
              >
                {lbl}
              </text>
            ))}
          </svg>
        </div>

        <div className="vg-metric-side">
          <span className="vg-metric-num">{latest.value}</span>
          <span className="vg-metric-unit">mg/dL now</span>
          <span className="vg-status-pill">{inRangePct}% in range</span>
        </div>
      </div>
    </article>
  );
};
