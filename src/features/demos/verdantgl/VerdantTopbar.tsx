import React from 'react';
import { Bell, Search } from 'lucide-react';
import type { VerdantPatientProfile } from './verdantTypes';

export interface VerdantTopbarProps {
  patient: VerdantPatientProfile;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onBellClick: () => void;
}

export const VerdantTopbar: React.FC<VerdantTopbarProps> = ({
  patient,
  searchQuery,
  onSearchChange,
  onBellClick,
}) => {
  return (
    <header className="vg-topbar">
      <div className="vg-search-box">
        <Search size={16} strokeWidth={2} aria-hidden="true" style={{ color: 'var(--vg-text-muted)' }} />
        <input
          type="search"
          className="vg-search-input"
          value={searchQuery}
          placeholder="Search tests, medications, doctors..."
          aria-label="Search tests, medications, or doctors"
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <span className="vg-search-kbd" aria-hidden="true">/</span>
      </div>

      <div className="vg-topbar-actions">
        <div className="vg-date-pill">{patient.dateLabel}</div>

        <button
          type="button"
          className="vg-icon-pill"
          aria-label="Notifications"
          onClick={onBellClick}
        >
          <Bell size={18} strokeWidth={1.9} />
          <span className="vg-icon-dot" aria-hidden="true" />
        </button>

        <div className="vg-profile-pill">
          <div className="vg-avatar" aria-hidden="true">
            {patient.initials}
          </div>
          <div className="vg-profile-meta">
            <span className="vg-profile-name">{patient.name}</span>
            <span className="vg-profile-id">{patient.patientId}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
