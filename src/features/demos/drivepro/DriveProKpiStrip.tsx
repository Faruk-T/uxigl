import React from 'react';
import { Calendar, CarFront, Wallet } from 'lucide-react';
import type { DriveProKpiIconKind, DriveProKpiItem } from './types';

export interface DriveProKpiStripProps {
  items: DriveProKpiItem[];
}

const KPI_ICON_STYLES: Record<
  DriveProKpiIconKind,
  { bg: string; color: string; icon: React.ReactNode }
> = {
  rentals: {
    bg: '#eff6ff',
    color: '#2563eb',
    icon: <CarFront size={20} strokeWidth={2} aria-hidden="true" />,
  },
  bookings: {
    bg: '#ecfdf5',
    color: '#16a34a',
    icon: <Calendar size={20} strokeWidth={2} aria-hidden="true" />,
  },
  revenue: {
    bg: '#fff7ed',
    color: '#ea580c',
    icon: <Wallet size={20} strokeWidth={2} aria-hidden="true" />,
  },
  cars: {
    bg: '#f5f3ff',
    color: '#7c3aed',
    icon: <CarFront size={20} strokeWidth={2} aria-hidden="true" />,
  },
};

export const DriveProKpiStrip: React.FC<DriveProKpiStripProps> = ({ items }) => (
  <section className="drivepro-kpi-grid" aria-label="Key rental metrics">
    {items.map((item) => {
      const style = KPI_ICON_STYLES[item.icon];
      return (
        <article key={item.id} className="drivepro-card drivepro-kpi-card">
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: 14,
              background: style.bg,
              color: style.color,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {style.icon}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
            <span style={{ fontSize: 12.5, color: 'var(--dp-muted)', fontWeight: 500 }}>
              {item.label}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--dp-text)',
                  lineHeight: 1.1,
                }}
              >
                {item.value}
              </span>
              <span className="drivepro-trend-pill">↑ {item.trend}</span>
            </div>
          </div>
        </article>
      );
    })}
  </section>
);
