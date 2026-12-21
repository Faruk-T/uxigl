import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Bell,
  Calendar,
  ChevronDown,
  Flame,
  HelpCircle,
  LayoutGrid,
  MessageSquare,
  Share2,
  Users,
  X,
} from 'lucide-react';
import { SKILLORA_NAV_ITEMS } from './skilloraData';
import type { SkilloraNavId } from './skilloraTypes';

export interface SkilloraSidebarProps {
  activeNav: SkilloraNavId;
  mobileOpen: boolean;
  unreadNotifications: number;
  streakPercent: number;
  onSelectNav: (id: SkilloraNavId) => void;
  onCloseMobile: () => void;
  onHelpClick: () => void;
}

const NAV_ICONS: Record<SkilloraNavId, React.ReactNode> = {
  dashboard: <LayoutGrid size={16} aria-hidden="true" />,
  workspace: <Share2 size={16} aria-hidden="true" />,
  statistics: <BarChart3 size={16} aria-hidden="true" />,
  calendar: <Calendar size={16} aria-hidden="true" />,
  contacts: <Users size={16} aria-hidden="true" />,
  notifications: <Bell size={16} aria-hidden="true" />,
  messages: <MessageSquare size={16} aria-hidden="true" />,
};

export const SkilloraSidebar: React.FC<SkilloraSidebarProps> = ({
  activeNav,
  mobileOpen,
  unreadNotifications,
  streakPercent,
  onSelectNav,
  onCloseMobile,
  onHelpClick,
}) => {
  const learningItems = SKILLORA_NAV_ITEMS.filter((i) => i.section === 'learning');
  const connectItems = SKILLORA_NAV_ITEMS.filter((i) => i.section === 'connect');

  return (
    <>
      <div
        className={`skillora-sidebar-backdrop ${
          mobileOpen ? 'skillora-sidebar-backdrop--open' : ''
        }`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={`skillora-sidebar ${mobileOpen ? 'skillora-sidebar--open' : ''}`}
        aria-label="Skillora primary navigation"
      >
        <div className="skillora-brand-row">
          <div className="skillora-brand">
            <span className="skillora-brand-mark" aria-hidden="true">
              <LayoutGrid size={13} />
            </span>
            <span>Skillora</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="skillora-pro-pill">Pro</span>
            {mobileOpen && (
              <button
                type="button"
                className="skillora-icon-btn"
                onClick={onCloseMobile}
                aria-label="Close navigation menu"
                style={{ width: 28, height: 28 }}
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="skillora-profile-card">
          <div className="skillora-profile-head">
            <div className="skillora-avatar" aria-hidden="true">
              CS
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="skillora-profile-name">Chris Studio</div>
              <div className="skillora-profile-loc">New York, USA</div>
            </div>
            <ChevronDown size={14} aria-hidden="true" style={{ color: 'var(--sk-text-soft)' }} />
          </div>
          <div>
            <div className="skillora-streak-row" style={{ marginBottom: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <Flame size={12} style={{ color: 'var(--sk-accent)' }} aria-hidden="true" />
                12-day streak
              </span>
              <strong>{streakPercent}%</strong>
            </div>
            <div className="skillora-progress-track" aria-label={`Streak progress ${streakPercent}%`}>
              <div
                className="skillora-progress-fill"
                style={{ width: `${streakPercent}%` }}
              />
            </div>
          </div>
        </div>

        <nav className="skillora-nav-group" aria-label="Learning navigation">
          <div className="skillora-nav-label">
            <span>Learning</span>
            <span>04</span>
          </div>
          {learningItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`skillora-nav-item ${isActive ? 'skillora-nav-item--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onSelectNav(item.id);
                  onCloseMobile();
                }}
              >
                {NAV_ICONS[item.id]}
                <span>{item.label}</span>
                <span className="skillora-nav-spacer" />
                {item.badgeCount ? (
                  <span className="skillora-nav-count">{item.badgeCount}</span>
                ) : item.hasDot ? (
                  <span className="skillora-nav-dot" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </nav>

        <nav className="skillora-nav-group" aria-label="Connect navigation">
          <div className="skillora-nav-label">
            <span>Connect</span>
            {unreadNotifications > 0 && (
              <span className="skillora-nav-label-accent">{unreadNotifications} new</span>
            )}
          </div>
          {connectItems.map((item) => {
            const isActive = activeNav === item.id;
            const count = item.id === 'notifications' ? unreadNotifications : item.badgeCount;
            return (
              <button
                key={item.id}
                type="button"
                className={`skillora-nav-item ${isActive ? 'skillora-nav-item--active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  onSelectNav(item.id);
                  onCloseMobile();
                }}
              >
                {NAV_ICONS[item.id]}
                <span>{item.label}</span>
                <span className="skillora-nav-spacer" />
                {count && count > 0 ? (
                  <span className="skillora-nav-count skillora-nav-count--accent">{count}</span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="skillora-help-card">
          <div className="skillora-help-head">
            <span className="skillora-help-icon" aria-hidden="true">
              <HelpCircle size={15} />
            </span>
            <span className="skillora-help-pill">24/7 Support</span>
          </div>
          <h3 className="skillora-help-title">Help Center</h3>
          <p className="skillora-help-desc">
            Need a hand with your learning journey? Our support team is here to help.
          </p>
          <button
            type="button"
            className="skillora-btn skillora-btn--primary"
            style={{ width: '100%', justifyContent: 'space-between' }}
            onClick={onHelpClick}
          >
            <span>Go to Help Center</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </aside>
    </>
  );
};
