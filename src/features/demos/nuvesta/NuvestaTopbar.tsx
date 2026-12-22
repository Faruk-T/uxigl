import React from 'react';
import {
  Bell,
  ChevronDown,
  Home,
  MessageSquare,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import type { NuvestaNavMode } from './nuvestaTypes';

export interface NuvestaTopbarProps {
  activeMode: NuvestaNavMode;
  onModeChange: (mode: NuvestaNavMode) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  favoriteCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenFilters: () => void;
  onAction: (title: string, description: string) => void;
}

const MODE_OPTIONS: Array<{ id: NuvestaNavMode; label: string }> = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'favorites', label: 'Favorites' },
];

const SECONDARY_LINKS = ['Help', 'Services', 'Blog'];

export const NuvestaTopbar: React.FC<NuvestaTopbarProps> = ({
  activeMode,
  onModeChange,
  searchQuery,
  onSearchChange,
  favoriteCount,
  isDark,
  onToggleTheme,
  onOpenFilters,
  onAction,
}) => {
  return (
    <header className="nv-topbar">
      <div className="nv-topbar-left">
        <button
          type="button"
          className="nv-brand"
          onClick={() => onModeChange('buy')}
        >
          <span className="nv-brand-mark" aria-hidden="true">
            <Home size={16} />
          </span>
          <span>Nuvesta</span>
        </button>

        <nav className="nv-mode-nav" aria-label="Listing mode">
          {MODE_OPTIONS.map((item) => {
            const isActive = activeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nv-mode-btn${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onModeChange(item.id)}
              >
                {isActive && <span className="nv-mode-dot" aria-hidden="true" />}
                <span>{item.label}</span>
                {item.id === 'favorites' && favoriteCount > 0 && (
                  <span>({favoriteCount})</span>
                )}
              </button>
            );
          })}
        </nav>

        <span className="nv-divider" aria-hidden="true" />

        <div className="nv-secondary-links">
          {SECONDARY_LINKS.map((label) => (
            <button
              key={label}
              type="button"
              className="nv-text-link"
              onClick={() =>
                onAction(`${label} Center`, `Opening Nuvesta ${label.toLowerCase()} resources.`)
              }
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="nv-topbar-right">
        <div className="nv-search-wrap">
          <Search size={14} aria-hidden="true" />
          <input
            type="text"
            className="nv-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Anything..."
            aria-label="Search residences"
          />
          {searchQuery && (
            <button
              type="button"
              className="nv-search-clear"
              aria-label="Clear search"
              onClick={() => onSearchChange('')}
            >
              <X size={13} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="nv-icon-btn nv-mobile-filter-btn"
          aria-label="Open filters"
          onClick={onOpenFilters}
        >
          <SlidersHorizontal size={16} />
        </button>

        <button
          type="button"
          className="nv-icon-btn"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={onToggleTheme}
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button
          type="button"
          className="nv-icon-btn"
          aria-label="Messages"
          onClick={() => onAction('Messages', 'Olivia Hart replied regarding Midnight Ridge Villa.')}
        >
          <MessageSquare size={16} />
        </button>

        <button
          type="button"
          className="nv-icon-btn"
          aria-label="Notifications"
          onClick={() => onAction('Notifications', '3 verified homes match your saved search.')}
        >
          <Bell size={16} />
          <span className="nv-icon-dot" aria-hidden="true" />
        </button>

        <button
          type="button"
          className="nv-profile-chip"
          onClick={() => onAction('Chris Studio', 'Signed in as chrisstudio@gmail.com')}
        >
          <img
            src="/demos/nuvesta/avatar-chris.jpg"
            alt="Chris Studio"
            className="nv-profile-avatar"
          />
          <span className="nv-profile-meta">
            <span className="nv-profile-name">Chris Studio</span>
            <span className="nv-profile-email">chrisstudio@gmail.com</span>
          </span>
          <ChevronDown size={13} aria-hidden="true" />
        </button>
      </div>
    </header>
  );
};
