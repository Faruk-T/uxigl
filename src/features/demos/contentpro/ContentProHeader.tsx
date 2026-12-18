import React from 'react';
import {
  Bell,
  ChevronDown,
  ChevronRight,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sun,
  Upload,
} from 'lucide-react';
import { CONTENTPRO_TABS } from './data';
import type { ContentProTabId } from './types';

export interface ContentProHeaderProps {
  isDark: boolean;
  templateQuery: string;
  activeTab: ContentProTabId;
  totalPostCount: number;
  onTemplateQueryChange: (val: string) => void;
  onToggleMode: () => void;
  onOpenNotifications: () => void;
  onOpenMobileMenu: () => void;
  onUpload: () => void;
  onNewPost: () => void;
  onSelectTab: (tab: ContentProTabId) => void;
}

export const ContentProHeader: React.FC<ContentProHeaderProps> = ({
  isDark,
  templateQuery,
  activeTab,
  totalPostCount,
  onTemplateQueryChange,
  onToggleMode,
  onOpenNotifications,
  onOpenMobileMenu,
  onUpload,
  onNewPost,
  onSelectTab,
}) => (
  <>
    <header className="cpro-topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          className="cpro-mobile-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={17} aria-hidden="true" />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5 }}>
          <LayoutGrid size={15} style={{ color: 'var(--cp-muted)' }} aria-hidden="true" />
          <span style={{ color: 'var(--cp-muted)' }}>Workspace</span>
          <ChevronRight size={14} style={{ color: 'var(--cp-muted)' }} aria-hidden="true" />
          <strong>Content</strong>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <label className="cpro-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={templateQuery}
            onChange={(e) => onTemplateQueryChange(e.target.value)}
            placeholder="Search templates..."
            aria-label="Search templates"
          />
        </label>

        <button
          type="button"
          className="cpro-icon-btn"
          onClick={onToggleMode}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="cpro-icon-btn"
          onClick={onOpenNotifications}
          aria-label="Notifications (2 unread)"
        >
          <Bell size={16} aria-hidden="true" />
          <span className="cpro-notif-badge" aria-hidden="true">2</span>
        </button>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span className="cpro-avatar" aria-hidden="true">DO</span>
          <ChevronDown size={14} style={{ color: 'var(--cp-muted)' }} aria-hidden="true" />
        </div>
      </div>
    </header>

    <div style={{ padding: '22px 28px 0', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: '-0.025em' }}>
            Content
          </h1>
          <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--cp-muted)' }}>
            Create, publish and manage your content — everything you need in one place.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button type="button" className="cpro-btn-outline" onClick={onUpload}>
            <Upload size={14} aria-hidden="true" />
            <span>Upload</span>
          </button>
          <button type="button" className="cpro-btn-primary" onClick={onNewPost}>
            New Post
          </button>
        </div>
      </div>

      <div className="cpro-tabs" role="tablist" aria-label="Content sections">
        {CONTENTPRO_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`cpro-tab${active ? ' is-active' : ''}`}
              onClick={() => onSelectTab(tab.id)}
            >
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span
                  style={{
                    padding: '1px 7px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 700,
                    background: 'var(--cp-primary-soft)',
                    color: 'var(--cp-primary)',
                  }}
                >
                  {totalPostCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  </>
);
