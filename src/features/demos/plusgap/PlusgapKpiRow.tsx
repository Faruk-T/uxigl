import React from 'react';
import { DollarSign, Phone, Users } from 'lucide-react';
import type { PlusgapKpiItem } from './types';

export interface PlusgapKpiRowProps {
  items: PlusgapKpiItem[];
}

const renderKpiIcon = (tone: PlusgapKpiItem['iconTone']): React.ReactNode => {
  if (tone === 'rose') return <Phone size={19} strokeWidth={2.1} aria-hidden="true" />;
  if (tone === 'mint') return <DollarSign size={20} strokeWidth={2.2} aria-hidden="true" />;
  return <Users size={19} strokeWidth={2.1} aria-hidden="true" />;
};

export const PlusgapKpiRow: React.FC<PlusgapKpiRowProps> = ({ items }) => (
  <section className="plusgap-grid-3" aria-label="Aid cycle KPI summary">
    {items.map((kpi) => (
      <article key={kpi.id} className="plusgap-card plusgap-kpi-card">
        <div className={`plusgap-kpi-icon plusgap-kpi-icon--${kpi.iconTone}`}>
          {renderKpiIcon(kpi.iconTone)}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, color: 'var(--pg-muted)', fontWeight: 500 }}>
            {kpi.label}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 8,
              flexWrap: 'wrap',
              marginTop: 4,
            }}
          >
            <span
              style={{
                fontSize: 27,
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              {kpi.value}
            </span>
            {kpi.secondary && (
              <span style={{ fontSize: 12.5, color: 'var(--pg-muted)' }}>
                {kpi.secondary}
              </span>
            )}
            <span
              className={`plusgap-pill plusgap-pill--${kpi.pillTone}`}
              style={{ marginLeft: 'auto' }}
            >
              {kpi.pillTone === 'alert' && (
                <span
                  aria-hidden="true"
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'currentColor',
                  }}
                />
              )}
              {kpi.pillText}
            </span>
          </div>
        </div>
      </article>
    ))}
  </section>
);
