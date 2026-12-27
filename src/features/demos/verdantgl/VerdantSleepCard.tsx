import React, { useState } from 'react';
import type { VerdantSleepDay, VerdantSleepRangeKey } from './verdantTypes';

export interface VerdantSleepCardProps {
  data: readonly VerdantSleepDay[];
}

export const VerdantSleepCard: React.FC<VerdantSleepCardProps> = ({ data }) => {
  const [range, setRange] = useState<VerdantSleepRangeKey>('weekly');
  const [hoveredIdx, setHoveredIdx] = useState<number>(5);

  const avg = (data.reduce((sum, d) => sum + d.hours, 0) / data.length).toFixed(1);
  const peak = data.reduce((best, cur) => (cur.hours > best.hours ? cur : best), data[0]);
  const activeDay = data[hoveredIdx] ?? peak;

  const width = 260;
  const height = 104;
  const stepX = width / (data.length + 0.4);

  const points = data.map((d, i) => ({
    x: 18 + i * stepX,
    y: height - 18 - (d.hours / 9.4) * 66,
  }));

  const lineD = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');

  return (
    <article className="vg-card" aria-label="Sleep">
      <div className="vg-card-head">
        <h3 className="vg-card-title">Sleep</h3>
        <select
          className="vg-chip-select"
          aria-label="Sleep range"
          value={range}
          onChange={(e) => setRange(e.target.value as VerdantSleepRangeKey)}
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="vg-metric-body">
        <div>
          <svg viewBox={`0 0 ${width} ${height + 12}`} width="100%" height="114" role="img" aria-label="Weekly sleep duration chart">
            <defs>
              <linearGradient id="vgSleepBar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#a7e043" />
                <stop offset="100%" stopColor="rgba(167,224,67,0.12)" />
              </linearGradient>
            </defs>
            {data.map((d, i) => {
              const pt = points[i];
              const barH = Math.max(10, height - 18 - pt.y);
              const isActive = i === hoveredIdx;
              return (
                <g
                  key={`${d.fullLabel}-${i}`}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onClick={() => setHoveredIdx(i)}
                >
                  <rect
                    x={pt.x - 7}
                    y={pt.y}
                    width="14"
                    height={barH}
                    rx="7"
                    fill={isActive ? 'url(#vgSleepBar)' : 'rgba(167,224,67,0.28)'}
                  />
                  <circle cx={pt.x} cy={pt.y} r={isActive ? 4 : 3} fill={isActive ? '#8bc92b' : '#b2e35c'} />
                  <text
                    x={pt.x}
                    y={height + 4}
                    textAnchor="middle"
                    fontSize="9.5"
                    fontWeight={isActive ? 700 : 500}
                    fill={isActive ? 'var(--vg-text)' : 'var(--vg-text-muted)'}
                  >
                    {d.day}
                  </text>
                </g>
              );
            })}
            <path d={lineD} fill="none" stroke="rgba(108,136,102,0.5)" strokeWidth="1.3" strokeDasharray="3 3" />
            <g transform={`translate(${Math.min(width - 66, Math.max(4, points[hoveredIdx].x - 30))}, 2)`}>
              <rect width="60" height="19" rx="9.5" fill="var(--vg-lime)" />
              <text x="30" y="13" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--vg-lime-ink)">
                {activeDay.hours.toFixed(1)} hours
              </text>
            </g>
          </svg>
        </div>

        <div className="vg-metric-side">
          <span className="vg-metric-num">{avg}</span>
          <span className="vg-metric-unit">h / night</span>
          <span className="vg-status-pill">best on {peak.fullLabel}</span>
        </div>
      </div>
    </article>
  );
};
