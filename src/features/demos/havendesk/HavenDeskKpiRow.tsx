import React from 'react';
import { ArrowDown, ArrowUp, Building2, TrendingUp, Users, Wrench } from 'lucide-react';
import type { HavenDeskAccent, HavenDeskKpiItem } from './types';

export interface HavenDeskKpiRowProps {
  items: HavenDeskKpiItem[];
}

const ICON_MAP: Record<string, React.ComponentType<{ size?: number }>> = {
  buildings: Building2,
  residents: Users,
  'work-orders': Wrench,
  revenue: TrendingUp,
};

const SPARK_COLORS: Record<HavenDeskAccent, { stroke: string; fill: string }> = {
  blue: { stroke: '#3b82f6', fill: 'rgba(59, 130, 246, 0.22)' },
  violet: { stroke: '#8b5cf6', fill: 'rgba(139, 92, 246, 0.2)' },
  amber: { stroke: '#f59e0b', fill: 'rgba(245, 158, 11, 0.22)' },
  green: { stroke: '#10b981', fill: 'rgba(16, 185, 129, 0.22)' },
};

function buildSparkPaths(points: number[]) {
  const width = 160;
  const height = 38;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const span = Math.max(max - min, 1);

  const coords = points.map((val, idx) => {
    const x = (idx / Math.max(points.length - 1, 1)) * width;
    const y = height - 4 - ((val - min) / span) * (height - 10);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const line = `M ${coords.join(' L ')}`;
  const area = `${line} L ${width},${height} L 0,${height} Z`;
  return { line, area };
}

export const HavenDeskKpiRow: React.FC<HavenDeskKpiRowProps> = ({ items }) => (
  <section className="hdesk-kpi-grid" aria-label="Key property metrics">
    {items.map((item) => {
      const Icon = ICON_MAP[item.id] ?? Building2;
      const palette = SPARK_COLORS[item.accent];
      const { line, area } = buildSparkPaths(item.points);
      const gradId = `hdesk-spark-${item.id}`;

      return (
        <article key={item.id} className="hdesk-kpi-card">
          <div className="hdesk-kpi-top">
            <span className="hdesk-kpi-icon" aria-hidden="true">
              <Icon size={16} />
            </span>
            <span className="hdesk-kpi-label">{item.label}</span>
          </div>

          <div className="hdesk-kpi-body">
            <div className="hdesk-kpi-value">{item.value}</div>
            <div className={`hdesk-kpi-delta ${item.positive ? 'is-up' : 'is-down'}`}>
              {item.positive ? (
                <ArrowUp size={12} aria-hidden="true" />
              ) : (
                <ArrowDown size={12} aria-hidden="true" />
              )}
              <span>{item.delta}</span>
            </div>
          </div>

          <svg
            className="hdesk-sparkline"
            viewBox="0 0 160 38"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={palette.fill} />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
            </defs>
            <path d={area} fill={`url(#${gradId})`} />
            <path
              d={line}
              fill="none"
              stroke={palette.stroke}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </article>
      );
    })}
  </section>
);
