import React from 'react';
import { Check, Pill, Plus } from 'lucide-react';
import type { VerdantMedicationItem } from './verdantTypes';

export interface VerdantMedicationStripProps {
  items: readonly VerdantMedicationItem[];
  onToggleTaken: (id: string) => void;
  onAddMedication: () => void;
}

export const VerdantMedicationStrip: React.FC<VerdantMedicationStripProps> = ({
  items,
  onToggleTaken,
  onAddMedication,
}) => {
  const takenCount = items.filter((item) => item.taken).length;
  const totalCount = items.length;
  const pct = totalCount === 0 ? 0 : takenCount / totalCount;
  const circumference = 2 * Math.PI * 10;

  return (
    <section aria-label="Medication tracker" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="vg-section-head">
        <div className="vg-section-title-group">
          <h2 className="vg-section-title">Medication</h2>
          <div className="vg-med-progress">
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="10" fill="none" stroke="var(--vg-border)" strokeWidth="2.5" />
              <circle
                cx="12"
                cy="12"
                r="10"
                fill="none"
                stroke="#85c92b"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={`${pct * circumference} ${circumference}`}
                transform="rotate(-90 12 12)"
              />
            </svg>
            <span>
              <strong>{takenCount}</strong> of {totalCount} taken today
            </span>
          </div>
        </div>

        <button
          type="button"
          className="vg-add-btn"
          aria-label="Add medication"
          onClick={onAddMedication}
        >
          <Plus size={18} strokeWidth={2.4} />
        </button>
      </div>

      <div className="vg-med-grid">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`vg-med-card${item.taken ? ' is-taken' : ''}`}
            aria-pressed={item.taken}
            onClick={() => onToggleTaken(item.id)}
          >
            <span className="vg-med-icon" aria-hidden="true">
              {item.taken ? <Check size={16} strokeWidth={2.8} /> : <Pill size={15} strokeWidth={2} />}
            </span>
            <span className="vg-med-copy">
              <span className="vg-med-title">
                {item.name} <span className="vg-med-dose">{item.dose}</span>
              </span>
              <span className="vg-med-sub">{item.schedule}</span>
              <span className="vg-med-status">• {item.statusLabel}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
