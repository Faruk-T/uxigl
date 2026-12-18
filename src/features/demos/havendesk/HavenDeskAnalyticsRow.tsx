import React from 'react';
import { ArrowUp } from 'lucide-react';
import type { RevenueMonthPoint } from './types';

export interface HavenDeskAnalyticsRowProps {
  revenueSeries: RevenueMonthPoint[];
  revenueTotal: string;
  revenueDelta: string;
  occupancyRate: number;
  occupancyDelta: string;
  selectedMonth: string | null;
  isDark: boolean;
  onSelectMonth: (point: RevenueMonthPoint) => void;
}

const MAX_REVENUE = 15;
const RING_RADIUS = 56;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export const HavenDeskAnalyticsRow: React.FC<HavenDeskAnalyticsRowProps> = ({
  revenueSeries,
  revenueTotal,
  revenueDelta,
  occupancyRate,
  occupancyDelta,
  selectedMonth,
  isDark,
  onSelectMonth,
}) => {
  const dashOffset = RING_CIRCUMFERENCE * (1 - Math.min(Math.max(occupancyRate, 0), 100) / 100);
  const trackColor = isDark ? 'rgba(148, 163, 184, 0.2)' : '#e6edf7';

  return (
    <section className="hdesk-analytics-grid" aria-label="Revenue and occupancy analytics">
      <article className="hdesk-card">
        <div className="hdesk-card-head">
          <h2>Revenue Overview</h2>
          <div className="hdesk-legend" aria-hidden="true">
            <span className="hdesk-legend-item">
              <span className="hdesk-dot" style={{ background: '#2563eb' }} />
              This Month
            </span>
            <span className="hdesk-legend-item">
              <span
                className="hdesk-dot"
                style={{ background: isDark ? 'rgba(148, 163, 184, 0.5)' : '#bfdbfe' }}
              />
              Last Month
            </span>
          </div>
        </div>

        <div className="hdesk-chart-wrap">
          <div className="hdesk-y-axis" aria-hidden="true">
            <span>15k</span>
            <span>10k</span>
            <span>5k</span>
            <span>0k</span>
          </div>

          <div className="hdesk-bars-stage">
            <div className="hdesk-revenue-callout">
              <strong>{revenueTotal}</strong>
              <span>↑ {revenueDelta}</span>
            </div>

            {revenueSeries.map((pt) => {
              const currentPct = Math.min((pt.thisMonth / MAX_REVENUE) * 100, 100);
              const prevPct = Math.min((pt.lastMonth / MAX_REVENUE) * 100, 100);
              const isSelected = selectedMonth === pt.month;

              return (
                <button
                  key={pt.month}
                  type="button"
                  className={`hdesk-bar-group${isSelected ? ' is-selected' : ''}`}
                  onClick={() => onSelectMonth(pt)}
                  aria-label={`${pt.month}: This Month $${pt.thisMonth.toFixed(1)}k, Last Month $${pt.lastMonth.toFixed(1)}k`}
                >
                  <span className="hdesk-bar-pair">
                    <span
                      className="hdesk-bar hdesk-bar--current"
                      style={{ height: `${currentPct}%` }}
                    />
                    <span
                      className="hdesk-bar hdesk-bar--previous"
                      style={{ height: `${prevPct}%` }}
                    />
                  </span>
                  <span className="hdesk-bar-label">{pt.month}</span>
                </button>
              );
            })}
          </div>
        </div>
      </article>

      <article className="hdesk-card">
        <div className="hdesk-card-head">
          <h2>Occupancy Rate</h2>
        </div>

        <div className="hdesk-donut-body">
          <div className="hdesk-donut-box">
            <svg width="142" height="142" viewBox="0 0 142 142" aria-hidden="true">
              <circle
                cx="71"
                cy="71"
                r={RING_RADIUS}
                fill="none"
                stroke={trackColor}
                strokeWidth="12"
              />
              <circle
                cx="71"
                cy="71"
                r={RING_RADIUS}
                fill="none"
                stroke="#2563eb"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 71 71)"
              />
            </svg>
            <div className="hdesk-donut-center">
              <strong>{occupancyRate}%</strong>
              <span>Occupied</span>
            </div>
          </div>

          <div className="hdesk-occupancy-pill">
            <ArrowUp size={12} aria-hidden="true" />
            <span>{occupancyDelta}</span>
          </div>
        </div>
      </article>
    </section>
  );
};
