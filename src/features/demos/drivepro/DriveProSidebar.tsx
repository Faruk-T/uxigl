import React from 'react';
import {
  ArrowRight,
  BarChart2,
  Calendar,
  CarFront,
  ChevronDown,
  FileText,
  Home,
  Settings,
  Users,
} from 'lucide-react';
import { DRIVEPRO_SIDEBAR_ITEMS } from './data';
import type { DriveProSidebarId } from './types';

export interface DriveProSidebarProps {
  activeNav: DriveProSidebarId;
  mobileOpen: boolean;
  onSelectNav: (id: DriveProSidebarId) => void;
  onCloseMobile: () => void;
  onUpgradeClick: () => void;
  onBrandClick?: () => void;
  onProfileClick: () => void;
}

const NAV_ICONS: Record<DriveProSidebarId, React.ReactNode> = {
  overview: <Home size={17} strokeWidth={2} aria-hidden="true" />,
  fleet: <CarFront size={17} strokeWidth={2} aria-hidden="true" />,
  bookings: <Calendar size={17} strokeWidth={2} aria-hidden="true" />,
  customers: <Users size={17} strokeWidth={2} aria-hidden="true" />,
  analytics: <BarChart2 size={17} strokeWidth={2} aria-hidden="true" />,
  reports: <FileText size={17} strokeWidth={2} aria-hidden="true" />,
  settings: <Settings size={17} strokeWidth={2} aria-hidden="true" />,
};

export const DriveProSidebar: React.FC<DriveProSidebarProps> = ({
  activeNav,
  mobileOpen,
  onSelectNav,
  onCloseMobile,
  onUpgradeClick,
  onBrandClick,
  onProfileClick,
}) => (
  <>
    {mobileOpen && (
      <div
        className="drivepro-drawer-backdrop"
        onClick={onCloseMobile}
        aria-hidden="true"
      />
    )}
    <aside
      className={`drivepro-sidebar${mobileOpen ? ' drivepro-sidebar--open' : ''}`}
      aria-label="DrivePro primary navigation"
    >
      <button
        type="button"
        className="drivepro-brand"
        onClick={onBrandClick}
        title="DrivePro — Back to uxiGL Home"
      >
        <CarFront size={26} strokeWidth={2.2} aria-hidden="true" />
        <span style={{ fontSize: 19, fontWeight: 800, letterSpacing: '-0.02em' }}>
          DrivePro
        </span>
      </button>

      <nav className="drivepro-nav">
        {DRIVEPRO_SIDEBAR_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNav(item.id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`drivepro-nav-item${isActive ? ' drivepro-nav-item--active' : ''}`}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
                {NAV_ICONS[item.id]}
                <span>{item.label}</span>
              </span>
              {item.badge && <span className="drivepro-nav-badge">{item.badge}</span>}
            </button>
          );
        })}
      </nav>

      <div className="drivepro-upgrade-card">
        <img
          src="/demos/drivepro/toyota-camry-2024.png"
          alt="Toyota Camry 2024 Pro upgrade preview"
          className="drivepro-upgrade-img"
        />
        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--dp-text)' }}>
          Upgrade to Pro
        </div>
        <div style={{ fontSize: 12, color: 'var(--dp-muted)', lineHeight: 1.45 }}>
          Unlock more features
          <br />
          for your business.
        </div>
        <button
          type="button"
          className="drivepro-upgrade-btn"
          onClick={onUpgradeClick}
        >
          <span>Upgrade Now</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        className="drivepro-profile-btn"
        onClick={onProfileClick}
        aria-label="Account menu for David Okafor"
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
            }}
            aria-hidden="true"
          >
            DO
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--dp-text)' }}>
              David Okafor
            </span>
            <span style={{ fontSize: 12, color: 'var(--dp-muted)' }}>Admin</span>
          </span>
        </span>
        <ChevronDown size={16} color="var(--dp-muted)" aria-hidden="true" />
      </button>
    </aside>
  </>
);
