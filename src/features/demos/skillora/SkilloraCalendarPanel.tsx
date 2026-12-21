import React from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import { SKILLORA_CALENDAR_DAYS, SKILLORA_EVENTS } from './skilloraData';
import type { SkilloraRsvpStatus } from './skilloraTypes';

export interface SkilloraCalendarPanelProps {
  selectedDayKey: string;
  rsvpStatus: SkilloraRsvpStatus;
  onSelectDay: (dayKey: string) => void;
  onRsvpAction: (status: SkilloraRsvpStatus) => void;
}

export const SkilloraCalendarPanel: React.FC<SkilloraCalendarPanelProps> = ({
  selectedDayKey,
  rsvpStatus,
  onSelectDay,
  onRsvpAction,
}) => {
  const dayEvents = SKILLORA_EVENTS.filter((e) => e.dayKey === selectedDayKey);
  const selectedDay =
    SKILLORA_CALENDAR_DAYS.find((d) => d.key === selectedDayKey) ?? SKILLORA_CALENDAR_DAYS[4];

  return (
    <section className="skillora-card skillora-pad" aria-label="Weekly schedule">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div>
          <span style={{ fontSize: 16, fontWeight: 700 }}>April 2026</span>
          <span style={{ fontSize: 11.5, color: 'var(--sk-text-soft)', marginLeft: 6 }}>Wk 16</span>
        </div>
        <div style={{ display: 'inline-flex', gap: 4 }}>
          <button
            type="button"
            className="skillora-icon-btn"
            style={{ width: 28, height: 28 }}
            aria-label="Previous day"
            onClick={() => {
              const idx = SKILLORA_CALENDAR_DAYS.findIndex((d) => d.key === selectedDayKey);
              const prev = SKILLORA_CALENDAR_DAYS[(idx - 1 + SKILLORA_CALENDAR_DAYS.length) % SKILLORA_CALENDAR_DAYS.length];
              onSelectDay(prev.key);
            }}
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="skillora-icon-btn"
            style={{ width: 28, height: 28 }}
            aria-label="Next day"
            onClick={() => {
              const idx = SKILLORA_CALENDAR_DAYS.findIndex((d) => d.key === selectedDayKey);
              const next = SKILLORA_CALENDAR_DAYS[(idx + 1) % SKILLORA_CALENDAR_DAYS.length];
              onSelectDay(next.key);
            }}
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="skillora-days-grid" role="group" aria-label="Week 16 days">
        {SKILLORA_CALENDAR_DAYS.map((day) => {
          const isActive = day.key === selectedDayKey;
          return (
            <button
              key={day.key}
              type="button"
              className={`skillora-day-btn ${isActive ? 'skillora-day-btn--active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelectDay(day.key)}
            >
              <span style={{ fontSize: 10.5, opacity: 0.75 }}>{day.weekday}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{day.dayNumber}</span>
              <span
                aria-hidden="true"
                style={{
                  width: 4,
                  height: 4,
                  borderRadius: 999,
                  background: isActive ? '#fff' : day.hasEvent ? 'var(--sk-accent)' : 'transparent',
                }}
              />
            </button>
          );
        })}
      </div>

      <div
        className="skillora-streak-row"
        style={{ margin: '14px 0 10px', paddingTop: 12, borderTop: '1px solid var(--sk-border)' }}
      >
        <span>
          {selectedDay.weekday} {selectedDay.dayNumber} · Week 16
        </span>
        <strong style={{ color: 'var(--sk-accent)' }}>{dayEvents.length} sessions</strong>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {dayEvents.length === 0 ? (
          <div style={{ fontSize: 12.5, color: 'var(--sk-text-soft)', padding: '12px 0' }}>
            No sessions scheduled for this day.
          </div>
        ) : (
          dayEvents.map((ev) =>
            ev.isFeatured ? (
              <div key={ev.id} className="skillora-event-featured">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11.5, color: 'var(--sk-text-muted)', fontVariantNumeric: 'tabular-nums' }}>
                    <strong style={{ color: 'var(--sk-accent)' }}>{ev.timeRange}</strong> · {ev.meta}
                  </span>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--sk-accent)' }}>
                    {rsvpStatus === 'pending' ? ev.rsvpTag : rsvpStatus === 'accepted' ? 'Accepted' : 'Rescheduled'}
                  </span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 700 }}>{ev.title}</div>
                <div style={{ fontSize: 12, color: 'var(--sk-text-muted)', lineHeight: 1.4 }}>
                  {ev.description}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginTop: 4 }}>
                  <div style={{ display: 'flex' }}>
                    {(ev.avatars ?? []).map((initials, idx) => (
                      <span
                        key={initials}
                        className="skillora-avatar skillora-avatar--sm"
                        aria-hidden="true"
                        style={{ marginLeft: idx > 0 ? -8 : 0, width: 24, height: 24, fontSize: 10 }}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'inline-flex', gap: 6 }}>
                    <button
                      type="button"
                      className="skillora-btn skillora-btn--sm"
                      onClick={() => onRsvpAction('rescheduled')}
                    >
                      Reschedule
                    </button>
                    <button
                      type="button"
                      className="skillora-btn skillora-btn--primary skillora-btn--sm"
                      onClick={() => onRsvpAction('accepted')}
                    >
                      Accept
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={ev.id}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: '6px 0' }}
              >
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--sk-text-soft)', fontVariantNumeric: 'tabular-nums' }}>
                    <strong style={{ color: 'var(--sk-accent)' }}>{ev.timeRange}</strong> · {ev.meta}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{ev.title}</div>
                </div>
                {ev.id === 'ev1' ? (
                  <ArrowUpRight size={14} style={{ color: 'var(--sk-text-soft)' }} aria-hidden="true" />
                ) : (
                  <MoreHorizontal size={14} style={{ color: 'var(--sk-text-soft)' }} aria-hidden="true" />
                )}
              </div>
            )
          )
        )}
      </div>
    </section>
  );
};
