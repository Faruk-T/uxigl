import React from 'react';
import { Bell, Calendar, ChevronDown, Menu, Moon, Search, Sun } from 'lucide-react';
import { PLUSGAP_TERMS } from './data';
import type { PlusgapTermId } from './types';

export interface PlusgapTopBarProps {
  searchQuery: string;
  term: PlusgapTermId;
  isDark: boolean;
  onSearchChange: (val: string) => void;
  onTermChange: (term: PlusgapTermId) => void;
  onToggleMode: () => void;
  onOpenNotifications: () => void;
  onOpenMobileMenu: () => void;
}

export const PlusgapTopBar: React.FC<PlusgapTopBarProps> = ({
  searchQuery,
  term,
  isDark,
  onSearchChange,
  onTermChange,
  onToggleMode,
  onOpenNotifications,
  onOpenMobileMenu,
}) => (
  <>
    <header className="plusgap-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
        <button
          type="button"
          className="plusgap-mobile-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={18} aria-hidden="true" />
        </button>

        <label className="plusgap-search-wrap">
          <Search size={16} aria-hidden="true" />
          <input
            type="search"
            className="plusgap-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search students or families..."
            aria-label="Search students or families"
          />
        </label>
      </div>

      <div className="plusgap-topbar-actions">
        <button
          type="button"
          className="plusgap-icon-btn"
          onClick={onToggleMode}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="plusgap-icon-btn"
          onClick={onOpenNotifications}
          aria-label="Notifications (2 unread)"
        >
          <Bell size={17} aria-hidden="true" />
          <span className="plusgap-notif-dot" aria-hidden="true">2</span>
        </button>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span className="plusgap-avatar" aria-hidden="true">DO</span>
          <ChevronDown size={15} style={{ color: 'var(--pg-muted)' }} aria-hidden="true" />
        </div>
      </div>
    </header>

    <div className="plusgap-greeting">
      <div>
        <h1>Good morning, David!</h1>
        <p>Here&apos;s a quick overview of your aid cycle.</p>
      </div>

      <label className="plusgap-term-select">
        <Calendar size={15} style={{ color: 'var(--pg-muted)' }} aria-hidden="true" />
        <select
          value={term}
          onChange={(e) => onTermChange(e.target.value as PlusgapTermId)}
          aria-label="Select aid cycle term"
        >
          {PLUSGAP_TERMS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  </>
);
