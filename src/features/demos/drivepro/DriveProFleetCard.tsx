import React from 'react';
import { ArrowRight, CarFront } from 'lucide-react';
import { FLEET_TIMELINE } from './data';
import type { FleetVehicle } from './types';

export interface DriveProFleetCardProps {
  vehicle: FleetVehicle;
  activeMonth: string;
  onSelectMonth: (month: string) => void;
  onViewDetails: () => void;
}

const STATUS_BADGE_MAP: Record<
  FleetVehicle['status'],
  { bg: string; color: string; dot: string }
> = {
  Available: { bg: '#ecfdf5', color: '#15803d', dot: '#22c55e' },
  Booked: { bg: '#eff6ff', color: '#1d4ed8', dot: '#3b82f6' },
  'In Service': { bg: '#fff7ed', color: '#c2410c', dot: '#f97316' },
};

export const DriveProFleetCard: React.FC<DriveProFleetCardProps> = ({
  vehicle,
  activeMonth,
  onSelectMonth,
  onViewDetails,
}) => {
  const statusStyle = STATUS_BADGE_MAP[vehicle.status];
  const timelinePoint = FLEET_TIMELINE.find((pt) => pt.month === activeMonth);
  const displayedBookings = Math.max(
    1,
    vehicle.totalBookings + (timelinePoint?.bookingsDelta ?? 0)
  );
  const displayedTrend = timelinePoint?.trend ?? vehicle.trend;

  return (
    <section
      className="drivepro-card"
      style={{ padding: '18px 20px 18px' }}
      aria-label="Fleet Overview"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <CarFront size={18} color="var(--dp-text)" aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--dp-text)' }}>
            Fleet Overview
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewDetails}
          style={{
            border: 'none',
            background: 'transparent',
            color: 'var(--dp-text)',
            fontSize: 13,
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <span>View Details</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="drivepro-fleet-stage">
        <div className="drivepro-fleet-info">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 15, color: 'var(--dp-text)', lineHeight: 1.25 }}>
              <strong>{vehicle.name}</strong>{' '}
              <span style={{ color: 'var(--dp-muted)', fontWeight: 500 }}>{vehicle.year}</span>
            </div>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                width: 'fit-content',
                padding: '3px 9px',
                borderRadius: 999,
                background: statusStyle.bg,
                color: statusStyle.color,
                fontSize: 11.5,
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: statusStyle.dot,
                }}
                aria-hidden="true"
              />
              {vehicle.status}
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 11.5, color: 'var(--dp-muted)' }}>Rental Rate</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: 'var(--dp-text)',
                }}
              >
                ${vehicle.dailyRate}
              </span>
              <span style={{ fontSize: 12.5, color: 'var(--dp-muted)' }}>/ day</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <span style={{ fontSize: 11.5, color: 'var(--dp-muted)' }}>Total Bookings</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 17, fontWeight: 800, color: 'var(--dp-text)' }}>
                {displayedBookings}
              </span>
              <span className="drivepro-trend-pill">↑ {displayedTrend}</span>
            </div>
          </div>
        </div>

        <div className="drivepro-car-stage">
          <div className="drivepro-car-halo" aria-hidden="true" />
          <img
            src={vehicle.imageSrc}
            alt={vehicle.imageAlt}
            className="drivepro-car-hero-img"
            data-testid="drivepro-hero-car-img"
          />
        </div>
      </div>

      <div className="drivepro-timeline" role="group" aria-label="Monthly fleet timeline">
        {FLEET_TIMELINE.map((pt) => {
          const isActive = pt.month === activeMonth;
          return (
            <button
              key={pt.month}
              type="button"
              onClick={() => onSelectMonth(pt.month)}
              aria-pressed={isActive}
              className={`drivepro-timeline-btn${isActive ? ' drivepro-timeline-btn--active' : ''}`}
            >
              <span className="drivepro-timeline-dot" aria-hidden="true" />
              <span>{pt.month}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
};
