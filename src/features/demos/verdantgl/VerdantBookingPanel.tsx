import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Star,
  Users,
} from 'lucide-react';
import {
  VERDANT_DEC_2026_DAYS,
  VERDANT_DOCTORS,
  VERDANT_TIME_SLOTS,
  VERDANT_WEEKDAYS,
} from './verdantData';
import type { VerdantDoctor } from './verdantTypes';

export interface VerdantBookingPanelProps {
  clinicName: string;
  doctors?: readonly VerdantDoctor[];
  onBookVisit: (details: { doctor: VerdantDoctor; day: number; time: string }) => void;
}

export const VerdantBookingPanel: React.FC<VerdantBookingPanelProps> = ({
  clinicName,
  doctors = VERDANT_DOCTORS,
  onBookVisit,
}) => {
  const [doctorSearch, setDoctorSearch] = useState('');
  const [doctorIdx, setDoctorIdx] = useState(0);
  const [selectedDay, setSelectedDay] = useState(23);
  const [selectedTime, setSelectedTime] = useState('10:30');

  const filteredDoctors = useMemo(() => {
    const q = doctorSearch.trim().toLowerCase();
    if (!q) return doctors;
    const matches = doctors.filter(
      (doc) =>
        doc.name.toLowerCase().includes(q) ||
        doc.specialty.toLowerCase().includes(q),
    );
    return matches.length > 0 ? matches : doctors;
  }, [doctorSearch, doctors]);

  const activeDoctor = filteredDoctors[doctorIdx % filteredDoctors.length] ?? doctors[0];

  const handleStepDoctor = (delta: number) => {
    setDoctorIdx((prev) => (prev + delta + filteredDoctors.length) % filteredDoctors.length);
  };

  return (
    <aside className="vg-booking-panel" aria-label="Book a visit">
      <div className="vg-booking-head">
        <h2 className="vg-booking-title">Book a visit</h2>
        <span className="vg-clinic-badge">{clinicName}</span>
      </div>

      <div className="vg-booking-search">
        <Search size={14} aria-hidden="true" style={{ color: 'var(--vg-on-pine-muted)' }} />
        <input
          type="search"
          value={doctorSearch}
          placeholder="Search doctor or specialty"
          aria-label="Search doctor or specialty"
          onChange={(e) => {
            setDoctorSearch(e.target.value);
            setDoctorIdx(0);
          }}
        />
        <button type="button" className="vg-filter-btn" aria-label="Filter specialists">
          <SlidersHorizontal size={13} strokeWidth={2.2} />
        </button>
      </div>

      <div className="vg-doctor-card">
        <div className="vg-doctor-identity">
          <div className="vg-doctor-avatar" style={{ background: activeDoctor.accentBg }} aria-hidden="true">
            {activeDoctor.initials}
          </div>
          <div>
            <div className="vg-doctor-name">{activeDoctor.name}</div>
            <div className="vg-doctor-spec">{activeDoctor.specialty}</div>
          </div>
        </div>
        <div className="vg-nav-pair">
          <button
            type="button"
            className="vg-round-nav"
            aria-label="Previous doctor"
            onClick={() => handleStepDoctor(-1)}
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            className="vg-round-nav"
            aria-label="Next doctor"
            onClick={() => handleStepDoctor(1)}
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="vg-doctor-stats">
        <span className="vg-stat-pill">
          <span className="vg-stat-icon" aria-hidden="true"><Users size={11} /></span>
          {activeDoctor.patientsLabel}
        </span>
        <span className="vg-stat-pill">
          <span className="vg-stat-icon" aria-hidden="true"><Award size={11} /></span>
          {activeDoctor.experienceLabel}
        </span>
        <span className="vg-stat-pill">
          <span className="vg-stat-icon" aria-hidden="true"><Star size={11} /></span>
          {activeDoctor.rating} <span style={{ opacity: 0.65 }}>({activeDoctor.reviewCount})</span>
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="vg-cal-head">
          <span>Select date</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button type="button" className="vg-round-nav" aria-label="Previous month">
              <ChevronLeft size={12} />
            </button>
            <span style={{ fontSize: '0.76rem' }}>Dec 2026</span>
            <button type="button" className="vg-round-nav" aria-label="Next month">
              <ChevronRight size={12} />
            </button>
          </div>
        </div>

        <div className="vg-cal-grid" role="grid" aria-label="December 2026">
          {VERDANT_WEEKDAYS.map((day) => (
            <span key={day} className="vg-cal-weekday">{day}</span>
          ))}
          {VERDANT_DEC_2026_DAYS.map((cell, idx) => {
            const isSelected = cell.status === 'available' && cell.day === selectedDay;
            const cls = [
              'vg-cal-day',
              cell.status === 'available' ? 'is-available' : '',
              cell.status === 'booked' ? 'is-booked' : '',
              cell.isToday ? 'is-today' : '',
              isSelected ? 'is-selected' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <button
                key={`${cell.day}-${idx}`}
                type="button"
                className={cls}
                disabled={cell.status !== 'available'}
                aria-label={`December ${cell.day}, ${cell.status}`}
                aria-pressed={isSelected}
                onClick={() => setSelectedDay(cell.day)}
              >
                {cell.day}
              </button>
            );
          })}
        </div>

        <div className="vg-cal-legend">
          <span>● Available</span>
          <span>⊘ Fully booked</span>
          <span>○ Closed</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div className="vg-cal-head">
          <span>Select time</span>
          <span style={{ fontSize: '0.68rem', color: 'var(--vg-on-pine-muted)', fontWeight: 500 }}>
            30 min · in person
          </span>
        </div>

        <div className="vg-time-grid" role="group" aria-label="Available visit times">
          {VERDANT_TIME_SLOTS.map((slot) => (
            <button
              key={slot.time}
              type="button"
              className={`vg-time-pill${selectedTime === slot.time ? ' is-selected' : ''}`}
              disabled={!slot.available}
              aria-pressed={selectedTime === slot.time}
              onClick={() => setSelectedTime(slot.time)}
            >
              {slot.time}
            </button>
          ))}
        </div>
      </div>

      <div className="vg-booking-summary">
        Wed {selectedDay} Dec · {selectedTime} · {activeDoctor.room}
      </div>

      <button
        type="button"
        className="vg-slide-btn"
        onClick={() =>
          onBookVisit({
            doctor: activeDoctor,
            day: selectedDay,
            time: selectedTime,
          })
        }
      >
        <span className="vg-slide-knob" aria-hidden="true">
          <ArrowRight size={17} strokeWidth={2.4} />
        </span>
        <span>Slide to book</span>
        <span aria-hidden="true" style={{ opacity: 0.45, fontSize: '0.78rem', letterSpacing: 1 }}>
          ›››
        </span>
      </button>
    </aside>
  );
};
