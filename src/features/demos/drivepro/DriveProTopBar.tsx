import React from 'react';
import {
  Bell,
  Calendar,
  ChevronDown,
  Menu,
  Search,
} from 'lucide-react';
import { DRIVEPRO_PERIODS, DRIVEPRO_TOP_TABS } from './data';
import type { DriveProPeriodId, DriveProTabId } from './types';

export interface DriveProTopBarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeTab: DriveProTabId;
  onTabChange: (tab: DriveProTabId) => void;
  period: DriveProPeriodId;
  onPeriodChange: (period: DriveProPeriodId) => void;
  onOpenMobileMenu: () => void;
  onNotificationClick: () => void;
  onMoreClick: () => void;
}

export const DriveProTopBar: React.FC<DriveProTopBarProps> = ({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  period,
  onPeriodChange,
  onOpenMobileMenu,
  onNotificationClick,
  onMoreClick,
}) => {
  const nextPeriod = () => {
    const idx = DRIVEPRO_PERIODS.findIndex((p) => p.id === period);
    const next = DRIVEPRO_PERIODS[(idx + 1) % DRIVEPRO_PERIODS.length];
    onPeriodChange(next.id);
  };

  const currentPeriodLabel =
    DRIVEPRO_PERIODS.find((p) => p.id === period)?.label ?? 'This Month';

  return (
    <>
      <header className="drivepro-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 }}>
          <button
            type="button"
            className="drivepro-mobile-menu-btn"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={18} aria-hidden="true" />
          </button>

          <label className="drivepro-search-wrap">
            <Search size={16} color="#64748b" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search cars, bookings..."
              aria-label="Search cars, bookings"
              className="drivepro-search-input"
            />
          </label>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          <button
            type="button"
            onClick={onNotificationClick}
            aria-label="Notifications (2 unread)"
            style={{
              position: 'relative',
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid var(--dp-border)',
              background: 'var(--dp-surface)',
              color: 'var(--dp-text)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <Bell size={18} aria-hidden="true" />
            <span
              style={{
                position: 'absolute',
                top: 2,
                right: 2,
                minWidth: 16,
                height: 16,
                borderRadius: 999,
                background: '#ef4444',
                color: '#ffffff',
                fontSize: 10,
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
              }}
            >
              2
            </span>
          </button>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12.5,
                fontWeight: 700,
              }}
              aria-hidden="true"
            >
              DO
            </span>
            <ChevronDown size={15} color="#64748b" aria-hidden="true" />
          </div>
        </div>
      </header>

      <div className="drivepro-tabs-row">
        <div className="drivepro-tabs-list" role="tablist" aria-label="Dashboard sections">
          {DRIVEPRO_TOP_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.id)}
                className={`drivepro-pill-tab${isActive ? ' drivepro-pill-tab--active' : ''}`}
              >
                {tab.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onMoreClick}
            className="drivepro-pill-tab"
          >
            <span>More</span>
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={nextPeriod}
          className="drivepro-pill-tab"
          aria-label={`Selected period: ${currentPeriodLabel}. Click to cycle period`}
        >
          <Calendar size={14} color="currentColor" aria-hidden="true" />
          <span>{currentPeriodLabel}</span>
          <ChevronDown size={14} aria-hidden="true" />
        </button>
      </div>
    </>
  );
};
