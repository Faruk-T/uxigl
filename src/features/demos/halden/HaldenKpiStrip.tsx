import React from 'react';
import type { HaldenKpiCard } from './types';

export interface HaldenKpiStripProps {
  items: HaldenKpiCard[];
  swapApplied: boolean;
}

export const HaldenKpiStrip: React.FC<HaldenKpiStripProps> = ({
  items,
  swapApplied,
}) => (
  <section className="halden-kpi-strip" aria-label="On-call fairness metrics">
    {items.map((item) => {
      const displayValue =
        item.id === 'fairness-score' && swapApplied ? '0.98' : item.value;
      const displayDelta =
        item.id === 'fairness-score' && swapApplied ? '+0.40' : item.deltaHighlight;

      return (
        <article key={item.id} className="halden-kpi-cell">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
            <span style={{ fontSize: 12, color: 'var(--hl-muted)', fontWeight: 500 }}>
              {item.title}
            </span>
            <span
              style={{
                fontSize: 28,
                fontWeight: 500,
                letterSpacing: '-0.03em',
                color: 'var(--hl-text)',
                lineHeight: 1.05,
              }}
            >
              {displayValue}
            </span>
            <span style={{ fontSize: 11.5, color: 'var(--hl-muted)' }}>
              <strong
                style={{
                  color:
                    item.deltaTone === 'positive'
                      ? 'var(--hl-green)'
                      : 'var(--hl-text)',
                  fontWeight: 600,
                }}
              >
                {displayDelta}
              </strong>{' '}
              {item.deltaSuffix}
            </span>
          </div>

          {/* Right mini bar sparkline */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'flex-end',
              gap: 3,
              height: 36,
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            {item.bars.map((val, idx) => {
              const isLast = idx === item.bars.length - 1;
              let color = 'rgba(184, 176, 224, 0.55)';
              if (item.highlightLast && isLast) {
                color = 'var(--hl-orange)';
              } else if (item.id === 'fairness-score' && idx >= item.bars.length - 5) {
                color = 'var(--hl-lavender)';
              } else if (item.fadeTrail && val <= 16) {
                color = 'rgba(168, 156, 232, 0.35)';
              }

              return (
                <span
                  key={idx}
                  style={{
                    width: 3.5,
                    height: `${Math.max(10, val)}%`,
                    borderRadius: 99,
                    background: color,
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
