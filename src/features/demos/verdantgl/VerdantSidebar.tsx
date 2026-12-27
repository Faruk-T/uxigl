import React from 'react';
import {
  Calendar,
  LayoutGrid,
  Moon,
  Pill,
  SlidersHorizontal,
  Stethoscope,
  Sun,
} from 'lucide-react';
import type { VerdantNavId } from './verdantTypes';

export interface VerdantSidebarProps {
  activeNav: VerdantNavId;
  isDark: boolean;
  onSelectNav: (nav: VerdantNavId) => void;
  onSetThemeMode: (mode: 'light' | 'dark') => void;
}

const NAV_ITEMS: ReadonlyArray<{
  id: VerdantNavId;
  label: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}> = [
  { id: 'overview', label: 'Overview', Icon: LayoutGrid },
  { id: 'calendar', label: 'Schedule', Icon: Calendar },
  { id: 'medication', label: 'Medication', Icon: Pill },
  { id: 'clinicians', label: 'Clinicians', Icon: Stethoscope },
  { id: 'settings', label: 'Settings', Icon: SlidersHorizontal },
];

export const VerdantSidebar: React.FC<VerdantSidebarProps> = ({
  activeNav,
  isDark,
  onSelectNav,
  onSetThemeMode,
}) => {
  return (
    <aside className="vg-rail" aria-label="VerdantGL primary navigation">
      <button
        type="button"
        className="vg-brand-btn"
        aria-label="VerdantGL Home"
        onClick={() => onSelectNav('overview')}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="6.2" r="2.1" />
          <circle cx="17" cy="9.1" r="2.1" />
          <circle cx="17" cy="14.9" r="2.1" />
          <circle cx="12" cy="17.8" r="2.1" />
          <circle cx="7" cy="14.9" r="2.1" />
          <circle cx="7" cy="9.1" r="2.1" />
          <circle cx="12" cy="12" r="1.8" />
        </svg>
      </button>

      <nav className="vg-rail-nav" aria-label="Sections">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeNav === id;
          return (
            <button
              key={id}
              type="button"
              className={`vg-rail-btn${isActive ? ' is-active' : ''}`}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelectNav(id)}
            >
              <Icon size={19} strokeWidth={1.9} />
            </button>
          );
        })}
      </nav>

      <div className="vg-theme-pill" role="group" aria-label="Color theme">
        <button
          type="button"
          className={`vg-theme-btn${!isDark ? ' is-active' : ''}`}
          aria-label="Light theme"
          aria-pressed={!isDark}
          onClick={() => onSetThemeMode('light')}
        >
          <Sun size={16} strokeWidth={2} />
        </button>
        <button
          type="button"
          className={`vg-theme-btn${isDark ? ' is-active' : ''}`}
          aria-label="Dark theme"
          aria-pressed={isDark}
          onClick={() => onSetThemeMode('dark')}
        >
          <Moon size={16} strokeWidth={2} />
        </button>
      </div>
    </aside>
  );
};
