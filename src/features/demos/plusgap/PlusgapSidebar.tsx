import React from 'react';
import {
  ArrowRight,
  BarChart2,
  ChevronRight,
  Compass,
  GraduationCap,
  Home,
  LayoutDashboard,
  Scale,
  Settings2,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import type { PlusgapNavId } from './types';

export interface PlusgapSidebarProps {
  activeNav: PlusgapNavId;
  officeSubtitle: string;
  mobileOpen: boolean;
  onSelectNav: (id: PlusgapNavId) => void;
  onCloseMobile: () => void;
  onBrandClick: () => void;
  onGetSupport: () => void;
  onProfileClick: () => void;
}

const PRIMARY_NAV: {
  id: PlusgapNavId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'families', label: 'Families', icon: Users },
  { id: 'options', label: 'Options', icon: Settings2 },
  { id: 'aid', label: 'Aid', icon: ShieldCheck },
  { id: 'appeals', label: 'Appeals', icon: Scale },
  { id: 'reports', label: 'Reports', icon: BarChart2 },
];

const SECONDARY_NAV: {
  id: PlusgapNavId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}[] = [
  { id: 'family-portal', label: 'Family portal', icon: Compass },
  { id: 'leadership', label: 'Leadership view', icon: LayoutDashboard },
];

export const PlusgapSidebar: React.FC<PlusgapSidebarProps> = ({
  activeNav,
  officeSubtitle,
  mobileOpen,
  onSelectNav,
  onCloseMobile,
  onBrandClick,
  onGetSupport,
  onProfileClick,
}) => (
  <aside
    className={`plusgap-sidebar${mobileOpen ? ' is-open' : ''}`}
    aria-label="Plusgap navigation"
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <button
        type="button"
        className="plusgap-brand"
        onClick={onBrandClick}
        title="Back to uxiGL Landing"
      >
        <span className="plusgap-brand-mark" aria-hidden="true">
          <GraduationCap size={19} strokeWidth={2.2} />
        </span>
        <span className="plusgap-brand-name">Plusgap</span>
      </button>
      {mobileOpen && (
        <button
          type="button"
          className="plusgap-mobile-btn"
          onClick={onCloseMobile}
          aria-label="Close menu"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>

    <div className="plusgap-org">
      <div className="plusgap-org-name">Riverside University</div>
      <div className="plusgap-org-sub">{officeSubtitle}</div>
    </div>

    <nav className="plusgap-nav" aria-label="Primary sections">
      {PRIMARY_NAV.map((item) => {
        const Icon = item.icon;
        const active = activeNav === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`plusgap-nav-item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onSelectNav(item.id);
              onCloseMobile();
            }}
          >
            <Icon size={17} strokeWidth={active ? 2.2 : 1.85} />
            <span>{item.label}</span>
          </button>
        );
      })}

      <div className="plusgap-nav-label">Other views</div>

      {SECONDARY_NAV.map((item) => {
        const Icon = item.icon;
        const active = activeNav === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`plusgap-nav-item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onSelectNav(item.id);
              onCloseMobile();
            }}
          >
            <Icon size={17} strokeWidth={active ? 2.2 : 1.85} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>

    <div className="plusgap-help-card">
      <GraduationCap className="plusgap-help-cap" aria-hidden="true" />
      <div style={{ fontSize: 14, fontWeight: 700, marginTop: 22 }}>Need help?</div>
      <div style={{ fontSize: 12, color: 'var(--pg-muted)', marginTop: 4, lineHeight: 1.45 }}>
        Visit our support center for assistance.
      </div>
      <button type="button" className="plusgap-help-cta" onClick={onGetSupport}>
        <span>Get Support</span>
        <ArrowRight size={14} aria-hidden="true" />
      </button>
    </div>

    <button type="button" className="plusgap-profile" onClick={onProfileClick}>
      <span className="plusgap-avatar" aria-hidden="true">DO</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 13.5, fontWeight: 700 }}>David Okafor</span>
        <span style={{ display: 'block', fontSize: 12, color: 'var(--pg-muted)' }}>Admin</span>
      </span>
      <ChevronRight size={15} style={{ color: 'var(--pg-muted)' }} aria-hidden="true" />
    </button>
  </aside>
);
