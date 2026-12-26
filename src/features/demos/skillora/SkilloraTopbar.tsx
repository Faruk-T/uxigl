import React from 'react';
import {
  Bell,
  Menu,
  Moon,
  Palette,
  PenTool,
  Plus,
  Search,
  Sun,
  Type,
} from 'lucide-react';
import { SKILLORA_CATEGORIES } from './skilloraData';
import type { SkilloraTrackCategory } from './skilloraTypes';

export interface SkilloraTopbarProps {
  activeCategory: SkilloraTrackCategory;
  searchQuery: string;
  isDark: boolean;
  unreadNotifications: number;
  onSelectCategory: (id: SkilloraTrackCategory) => void;
  onSearchChange: (q: string) => void;
  onSetThemeMode: (mode: 'light' | 'dark') => void;
  onOpenMenu: () => void;
  onAddBoard: () => void;
  onBellClick: () => void;
}

const CAT_ICONS: Record<SkilloraTrackCategory, React.ReactNode> = {
  uiux: <Palette size={13} aria-hidden="true" />,
  illustration: <PenTool size={13} aria-hidden="true" />,
  typography: <Type size={13} aria-hidden="true" />,
};

export const SkilloraTopbar: React.FC<SkilloraTopbarProps> = ({
  activeCategory,
  searchQuery,
  isDark,
  unreadNotifications,
  onSelectCategory,
  onSearchChange,
  onSetThemeMode,
  onOpenMenu,
  onAddBoard,
  onBellClick,
}) => (
  <header className="skillora-card skillora-topbar">
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, maxWidth: '100%', minWidth: 0 }}>
      <button
        type="button"
        className="skillora-icon-btn skillora-mobile-menu-btn"
        onClick={onOpenMenu}
        aria-label="Open navigation menu"
      >
        <Menu size={16} aria-hidden="true" />
      </button>
      <div className="skillora-cat-group" role="tablist" aria-label="Course categories">
        {SKILLORA_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`skillora-cat-btn ${isActive ? 'skillora-cat-btn--active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {CAT_ICONS[cat.id]}
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>

    <div className="skillora-search-box">
      <Search size={14} aria-hidden="true" />
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search or type command"
        aria-label="Search courses and assignments"
        className="skillora-search-input"
      />
      <span className="skillora-kbd" aria-hidden="true">
        ⌘K
      </span>
    </div>

    <div className="skillora-topbar-actions">
      <div className="skillora-mode-switch" role="group" aria-label="Theme mode">
        <button
          type="button"
          className={`skillora-mode-btn ${!isDark ? 'skillora-mode-btn--active' : ''}`}
          aria-pressed={!isDark}
          onClick={() => onSetThemeMode('light')}
        >
          <Sun size={13} aria-hidden="true" />
          <span>Light</span>
        </button>
        <button
          type="button"
          className={`skillora-mode-btn ${isDark ? 'skillora-mode-btn--active' : ''}`}
          aria-pressed={isDark}
          onClick={() => onSetThemeMode('dark')}
        >
          <Moon size={13} aria-hidden="true" />
          <span>Dark</span>
        </button>
      </div>

      <button
        type="button"
        className="skillora-icon-btn"
        onClick={onBellClick}
        aria-label={`Notifications (${unreadNotifications} unread)`}
      >
        <Bell size={15} aria-hidden="true" />
        {unreadNotifications > 0 && <span className="skillora-dot-badge" aria-hidden="true" />}
      </button>

      <button
        type="button"
        className="skillora-btn skillora-btn--primary"
        onClick={onAddBoard}
      >
        <Plus size={14} aria-hidden="true" />
        <span>Add New Board</span>
      </button>
    </div>
  </header>
);
