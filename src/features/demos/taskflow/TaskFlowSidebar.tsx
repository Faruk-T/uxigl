import React from 'react';
import {
  BarChart3,
  Calendar,
  CheckSquare,
  ChevronDown,
  FileBarChart2,
  FolderKanban,
  HelpCircle,
  Home,
  MessageSquare,
  Rocket,
  Settings,
  Star,
  Users,
  X,
} from 'lucide-react';
import type { TaskFlowNavId } from './types';

export interface TaskFlowSidebarProps {
  activeNav: TaskFlowNavId;
  projectCount: number;
  mobileOpen: boolean;
  onSelectNav: (id: TaskFlowNavId) => void;
  onCloseMobile: () => void;
  onBrandClick: () => void;
  onUpgrade: () => void;
  onProfileClick: () => void;
}

const MAIN_ITEMS: {
  id: TaskFlowNavId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  badge?: string;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'projects', label: 'Projects', icon: FolderKanban, badge: 'projects' },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, badge: '24' },
  { id: 'calendar', label: 'Calendar', icon: Calendar },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: '3' },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const QUICK_ITEMS: {
  id: TaskFlowNavId;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  highlight?: boolean;
}[] = [
  { id: 'team', label: 'Team', icon: Users },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
  { id: 'help', label: 'Help Center', icon: HelpCircle },
  { id: 'upgrade', label: 'Upgrade Plan', icon: Star, highlight: true },
];

export const TaskFlowSidebar: React.FC<TaskFlowSidebarProps> = ({
  activeNav,
  projectCount,
  mobileOpen,
  onSelectNav,
  onCloseMobile,
  onBrandClick,
  onUpgrade,
  onProfileClick,
}) => (
  <aside
    className={`tflow-sidebar${mobileOpen ? ' is-open' : ''}`}
    aria-label="TaskFlow navigation"
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <button
        type="button"
        className="tflow-brand"
        onClick={onBrandClick}
        title="Back to uxiGL Landing"
      >
        <span className="tflow-brand-mark" aria-hidden="true">
          <Users size={17} strokeWidth={2.2} />
        </span>
        <span className="tflow-brand-name">TaskFlow</span>
      </button>
      {mobileOpen && (
        <button
          type="button"
          className="tflow-mobile-btn"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>

    <div className="tflow-nav-label">MAIN MENU</div>
    <nav className="tflow-nav" aria-label="Main menu">
      {MAIN_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeNav === item.id;
        const badgeText = item.badge === 'projects' ? String(projectCount) : item.badge;
        return (
          <button
            key={item.id}
            type="button"
            className={`tflow-nav-item${active ? ' is-active' : ''}`}
            aria-current={active ? 'page' : undefined}
            onClick={() => {
              onSelectNav(item.id);
              onCloseMobile();
            }}
          >
            <Icon size={16} strokeWidth={active ? 2.2 : 1.85} />
            <span>{item.label}</span>
            {badgeText && <span className="tflow-nav-badge">{badgeText}</span>}
          </button>
        );
      })}
    </nav>

    <div className="tflow-nav-label">QUICK ACCESS</div>
    <nav className="tflow-nav" aria-label="Quick access">
      {QUICK_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = activeNav === item.id;
        return (
          <button
            key={item.id}
            type="button"
            className={`tflow-nav-item${active ? ' is-active' : ''}`}
            onClick={() => {
              onSelectNav(item.id);
              onCloseMobile();
            }}
          >
            <Icon
              size={16}
              strokeWidth={1.85}
              {...(item.highlight ? { style: { color: '#7C3AED' } } : {})}
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>

    <div className="tflow-upgrade">
      <Rocket size={24} style={{ color: '#4F46E5', marginInline: 'auto' }} aria-hidden="true" />
      <div style={{ fontSize: 13.5, fontWeight: 700, marginTop: 8 }}>Upgrade to Pro</div>
      <div style={{ fontSize: 11.5, color: 'var(--tf-muted)', marginTop: 3, lineHeight: 1.4 }}>
        Unlock more features for your team.
      </div>
      <button type="button" className="tflow-upgrade-btn" onClick={onUpgrade}>
        Upgrade Now →
      </button>
    </div>

    <button type="button" className="tflow-profile" onClick={onProfileClick}>
      <span className="tflow-avatar" aria-hidden="true">DO</span>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', fontSize: 13, fontWeight: 700 }}>David Okafor</span>
        <span style={{ display: 'block', fontSize: 11.5, color: 'var(--tf-muted)' }}>Admin</span>
      </span>
      <ChevronDown size={14} style={{ color: 'var(--tf-muted)' }} aria-hidden="true" />
    </button>
  </aside>
);
