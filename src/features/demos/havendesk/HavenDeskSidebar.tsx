import React from 'react';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  FileText,
  Home,
  Settings,
  TrendingUp,
  UserCog,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import type { HavenDeskNavId } from './types';

export interface HavenDeskSidebarProps {
  activeNav: HavenDeskNavId;
  mobileOpen: boolean;
  onSelectNav: (id: HavenDeskNavId) => void;
  onCloseMobile: () => void;
  onBrandClick: () => void;
  onUpgrade: () => void;
  onProfileClick: () => void;
}

const NAV_ITEMS: { id: HavenDeskNavId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'buildings', label: 'Buildings', icon: Building2 },
  { id: 'residents', label: 'Residents', icon: Users },
  { id: 'work-orders', label: 'Work Orders', icon: Wrench },
  { id: 'revenue', label: 'Revenue', icon: TrendingUp },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'team', label: 'Team', icon: UserCog },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const HavenDeskSidebar: React.FC<HavenDeskSidebarProps> = ({
  activeNav,
  mobileOpen,
  onSelectNav,
  onCloseMobile,
  onBrandClick,
  onUpgrade,
  onProfileClick,
}) => (
  <>
    <div
      className={`hdesk-backdrop${mobileOpen ? ' is-open' : ''}`}
      onClick={onCloseMobile}
      aria-hidden="true"
    />
    <aside
      className={`hdesk-sidebar-col${mobileOpen ? ' is-open' : ''}`}
      aria-label="HavenDesk navigation"
    >
      <div className="hdesk-sidebar">
        <div
          className="hdesk-sidebar-photo"
          style={{ backgroundImage: 'url(/demos/havendesk-building.jpg)' }}
          aria-hidden="true"
        />

        <div style={{ display: 'flex', alignItems: 'center', position: 'relative', zIndex: 1 }}>
          <button
            type="button"
            className="hdesk-brand"
            onClick={onBrandClick}
            aria-label="HavenDesk home"
          >
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v4H8v4.5h9v3.5H8V20h11v4H5.5A1.5 1.5 0 0 1 4 22.5v-17Z"
                fill="#F5B942"
              />
              <path d="M21 4h2.5A1.5 1.5 0 0 1 25 5.5v17a1.5 1.5 0 0 1-1.5 1.5H21V4Z" fill="#FDE68A" />
            </svg>
            <span className="hdesk-brand-name">HavenDesk</span>
          </button>

          <button
            type="button"
            className="hdesk-mobile-close"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <nav className="hdesk-nav">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`hdesk-nav-item${activeNav === id ? ' is-active' : ''}`}
              aria-current={activeNav === id ? 'page' : undefined}
              onClick={() => {
                onSelectNav(id);
                onCloseMobile();
              }}
            >
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="hdesk-upgrade-card">
          <h3>Upgrade to Pro</h3>
          <p>Unlock advanced features and insights.</p>
          <button type="button" className="hdesk-upgrade-btn" onClick={onUpgrade}>
            <span>Upgrade Plan</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <button type="button" className="hdesk-profile-btn" onClick={onProfileClick}>
        <span className="hdesk-avatar" aria-hidden="true">AM</span>
        <span className="hdesk-profile-meta">
          <span className="hdesk-profile-name">Adesina Muiz</span>
          <span className="hdesk-profile-role">Admin</span>
        </span>
        <ChevronDown size={15} style={{ color: 'var(--hd-muted)' }} aria-hidden="true" />
      </button>
    </aside>
  </>
);
