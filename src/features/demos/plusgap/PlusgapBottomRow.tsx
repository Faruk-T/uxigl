import React from 'react';
import { AlertCircle, ArrowUpRight, ExternalLink, TrendingUp } from 'lucide-react';
import type { PlusgapRetentionMetric } from './types';

export interface PlusgapBottomRowProps {
  metrics: PlusgapRetentionMetric[];
  onInspectMetric: (metric: PlusgapRetentionMetric) => void;
}

const BAR_COUNT = 28;
const BAR_INDICES = Array.from({ length: BAR_COUNT }, (_, i) => i);

const renderMetricIcon = (id: PlusgapRetentionMetric['id']): React.ReactNode => {
  if (id === 'returned') return <ExternalLink size={16} aria-hidden="true" />;
  if (id === 'enrolled') return <TrendingUp size={16} aria-hidden="true" />;
  return <AlertCircle size={16} aria-hidden="true" />;
};

export const PlusgapBottomRow: React.FC<PlusgapBottomRowProps> = ({
  metrics,
  onInspectMetric,
}) => (
  <section className="plusgap-grid-3" aria-label="Enrollment and risk breakdown">
    {metrics.map((metric) => {
      const activeBars = Math.max(1, Math.round(metric.fillRatio * BAR_COUNT));
      const accentHex = metric.tone === 'coral' ? '#E88D48' : '#22C57B';

      return (
        <article
          key={metric.id}
          className="plusgap-card"
          style={{ cursor: 'pointer' }}
          onClick={() => onInspectMetric(metric)}
        >
          <div className="plusgap-card-head" style={{ marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ color: 'var(--pg-text)', display: 'inline-flex' }}>
                {renderMetricIcon(metric.id)}
              </span>
              <h2 className="plusgap-card-title">{metric.title}</h2>
            </div>
            <ArrowUpRight size={17} style={{ color: 'var(--pg-muted)' }} aria-hidden="true" />
          </div>

          <div style={{ fontSize: 13, color: 'var(--pg-muted)' }}>{metric.subtitle}</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14 }}>
            <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em' }}>
              {metric.percentLabel}
            </span>
            <span
              aria-hidden="true"
              style={{
                width: 11,
                height: 11,
                borderRadius: '50%',
                border: `3px solid ${accentHex}`,
                display: 'inline-block',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12.5,
              color: 'var(--pg-muted)',
              marginTop: 8,
            }}
          >
            <span>{metric.leftLabel}</span>
            <span>{metric.rightLabel}</span>
          </div>

          <div className="plusgap-bar-strip" aria-hidden="true">
            {BAR_INDICES.map((idx) => {
              const isActive = idx < activeBars;
              const opacity = isActive
                ? 0.35 + (idx / Math.max(activeBars, 1)) * 0.55
                : 0.14;
              return (
                <span
                  key={idx}
                  className="plusgap-bar-tick"
                  style={{
                    backgroundColor: accentHex,
                    opacity,
                  }}
                />
              );
            })}
          </div>
        </article>
      );
    })}
  </section>
);
