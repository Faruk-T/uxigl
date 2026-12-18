import React from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  FileSpreadsheet,
} from 'lucide-react';
import type {
  BatchStatus,
  BookingStatus,
  RentalBatch,
  UpcomingBooking,
} from './types';

export interface DriveProBottomGridProps {
  batches: RentalBatch[];
  bookings: UpcomingBooking[];
  selectedVehicleId: string;
  periodLabel: string;
  onCyclePeriod: () => void;
  onSelectVehicle: (vehicleId: string) => void;
  onViewAllBookings: () => void;
}

const BATCH_STATUS_STYLE: Record<BatchStatus, { bg: string; color: string }> = {
  Completed: { bg: '#ecfdf5', color: '#15803d' },
  Ongoing: { bg: '#eff6ff', color: '#2563eb' },
  Pending: { bg: '#f1f5f9', color: '#475569' },
};

const BOOKING_STATUS_STYLE: Record<
  BookingStatus,
  { bg: string; color: string; bar: string }
> = {
  Confirmed: { bg: '#ecfdf5', color: '#15803d', bar: '#22c55e' },
  Pending: { bg: '#eff6ff', color: '#2563eb', bar: '#3b82f6' },
  Scheduled: { bg: '#f1f5f9', color: '#475569', bar: '#cbd5e1' },
};

export const DriveProBottomGrid: React.FC<DriveProBottomGridProps> = ({
  batches,
  bookings,
  selectedVehicleId,
  periodLabel,
  onCyclePeriod,
  onSelectVehicle,
  onViewAllBookings,
}) => (
  <div className="drivepro-bottom-grid">
    {/* Rental Batches */}
    <section
      className="drivepro-card"
      style={{ padding: '18px 20px' }}
      aria-label="Rental Batches"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <FileSpreadsheet size={18} color="var(--dp-text)" aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--dp-text)' }}>
            Rental Batches
          </h2>
        </div>

        <button
          type="button"
          onClick={onCyclePeriod}
          className="drivepro-pill-tab"
          style={{ padding: '6px 12px', fontSize: 12.5 }}
        >
          <span>{periodLabel}</span>
          <ChevronDown size={13} aria-hidden="true" />
        </button>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="drivepro-batch-table">
          <thead>
            <tr>
              <th>Batch</th>
              <th>Cars</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {batches.map((batch) => {
              const badge = BATCH_STATUS_STYLE[batch.status];
              return (
                <tr key={batch.id}>
                  <td style={{ fontWeight: 600 }}>{batch.id}</td>
                  <td>{batch.cars}</td>
                  <td style={{ fontWeight: 600 }}>{batch.amount}</td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '4px 12px',
                        borderRadius: 999,
                        background: badge.bg,
                        color: badge.color,
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {batch.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>

    {/* Upcoming Bookings */}
    <section
      className="drivepro-card"
      style={{ padding: '18px 20px' }}
      aria-label="Upcoming Bookings"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          marginBottom: 12,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <Calendar size={18} color="var(--dp-text)" aria-hidden="true" />
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: 'var(--dp-text)' }}>
            Upcoming Bookings
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewAllBookings}
          style={{
            border: 'none',
            background: 'transparent',
            color: '#2563eb',
            fontSize: 13,
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 5,
            cursor: 'pointer',
          }}
        >
          <span>View All</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {bookings.map((booking) => {
          const style = BOOKING_STATUS_STYLE[booking.status];
          const isSelected = booking.vehicleId === selectedVehicleId;
          return (
            <button
              key={booking.id}
              type="button"
              onClick={() => onSelectVehicle(booking.vehicleId)}
              className={`drivepro-booking-row${
                isSelected ? ' drivepro-booking-row--selected' : ''
              }`}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  minWidth: 0,
                }}
              >
                <span
                  style={{
                    width: 3,
                    height: 36,
                    borderRadius: 99,
                    background: style.bar,
                    flexShrink: 0,
                  }}
                  aria-hidden="true"
                />
                <img
                  src={booking.imageSrc}
                  alt={booking.vehicleLabel}
                  style={{
                    width: 56,
                    height: 30,
                    objectFit: 'contain',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: 13.5,
                      fontWeight: 700,
                      color: 'var(--dp-text)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {booking.vehicleLabel}
                  </span>
                  <span style={{ fontSize: 12, color: 'var(--dp-muted)' }}>
                    {booking.schedule}
                  </span>
                </span>
              </span>

              <span
                style={{
                  padding: '4px 12px',
                  borderRadius: 999,
                  background: style.bg,
                  color: style.color,
                  fontSize: 12,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {booking.status}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  </div>
);
