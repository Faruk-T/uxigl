import React from 'react';
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  Crown,
  FileText,
  HelpCircle,
  Home,
  LayoutTemplate,
  Send,
  Settings,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { ContentProNavId } from './types';

export interface ContentProSidebarProps {
  activeNav: ContentProNavId;
  mobileOpen: boolean;
  onSelectNav: (id: ContentProNavId) => void;
  onCloseMobile: () => void;
  onBrandClick: () => void;
  onUpgrade: () => void;
  onProfileClick: () => void;
}

const MAIN_NAV: {
  id: ContentProNavId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
}[] = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'content', label: 'Content', icon: FileText },
  { id: 'templates', label: 'Templates', icon: LayoutTemplate },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'campaigns', label: 'Campaigns', icon: Send },
  { id: 'audience', label: 'Audience', icon: Users },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const RESOURCE_NAV: {
  id: ContentProNavId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  badge?: string;
}[] = [
  { id: 'help', label: 'Help Center', icon: HelpCircle },
  { id: 'docs', label: 'Documentation', icon: BookOpen },
  { id: 'whats-new', label: "What's New", icon: Sparkles, badge: '3' },
];

export const ContentProSidebar: React.FC<ContentProSidebarProps> = ({
  activeNav,
  mobileOpen,
  onSelectNav,
  onCloseMobile,
  onBrandClick,
  onUpgrade,
  onProfileClick,
}) => (
  <aside
    className={`cpro-sidebar${mobileOpen ? ' is-open' : ''}`}
    aria-label="ContentPro navigation"
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <button
        type="button"
        className="cpro-brand"
        onClick={onBrandClick}
        title="Back to uxiGL Landing"
      >
        <span className="cpro-brand-mark" aria-hidden="true">C</span>
        <span className="cpro-brand-name">ContentPro</span>
      </button>
      {mobileOpen && (
        <button
          type="button"
          className="cpro-mobile-btn"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>

    <nav className="cpro-nav" aria-label="Workspace sections">
      {MAIN_NAV.map((item) => {
        const Icon = item.icon;
        const active = activeNav === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`cpro-nav-item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onSelectNav(item.id);
              onCloseMobile();
            }}
          >
            <Icon size={16} strokeWidth={active ? 2.2 : 1.85} />
            <span>{item.label}</span>
          </button>
        );
      })}

      <div className="cpro-nav-section">Resources</div>

      {RESOURCE_NAV.map((item) => {
        const Icon = item.icon;
        const active = activeNav === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`cpro-nav-item${active ? ' is-active' : ''}`}
            onClick={() => {
              onSelectNav(item.id);
              onCloseMobile();
            }}
          >
            <Icon size={16} strokeWidth={1.85} />
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.badge && (
              <span
                style={{
                  padding: '2px 7px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                  background: 'var(--cp-primary-soft)',
                  color: 'var(--cp-primary)',
                }}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </nav>

    <div className="cpro-upgrade-card">
      <Crown size={22} style={{ color: '#F59E0B', marginInline: 'auto' }} aria-hidden="true" />
      <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 8 }}>Upgrade to Pro</div>
      <div style={{ fontSize: 11.5, color: 'var(--cp-muted)', marginTop: 3, lineHeight: 1.4 }}>
        Unlock more features for your content.
      </div>
      <button type="button" className="cpro-upgrade-btn" onClick={onUpgrade}>
        Upgrade Now →
      </button>
    </div>

    <button type="button" className="cpro-profile" onClick={onProfileClick}>
      <span className="cpro-avatar" aria-hidden="true">DO</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 13, fontWeight: 700 }}>David Okafor</span>
        <span style={{ display: 'block', fontSize: 11.5, color: 'var(--cp-muted)' }}>Admin</span>
      </span>
      <ChevronDown size={14} style={{ color: 'var(--cp-muted)' }} aria-hidden="true" />
    </button>
  </aside>
);
