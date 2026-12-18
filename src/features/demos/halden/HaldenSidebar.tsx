import React from 'react';
import {
  ArrowLeftRight,
  Bell,
  Calendar,
  ChevronDown,
  FileText,
  LayoutGrid,
  Moon,
  Scale,
  Search,
  Settings,
  Users,
} from 'lucide-react';
import { HALDEN_NAV_ITEMS, HALDEN_ROTATIONS } from './data';
import type { HaldenNavId, HaldenRotationId } from './types';

export interface HaldenSidebarProps {
  activeNav: HaldenNavId;
  activeRotation: HaldenRotationId;
  searchQuery: string;
  mobileOpen: boolean;
  onSelectNav: (id: HaldenNavId) => void;
  onSelectRotation: (id: HaldenRotationId) => void;
  onSearchChange: (q: string) => void;
  onCloseMobile: () => void;
  onBrandClick?: () => void;
}

const NAV_ICONS: Record<HaldenNavId, React.ReactNode> = {
  overview: <LayoutGrid size={15} aria-hidden="true" />,
  rota: <Calendar size={15} aria-hidden="true" />,
  pages: <Bell size={15} aria-hidden="true" />,
  swaps: <ArrowLeftRight size={15} aria-hidden="true" />,
  fairness: <Scale size={15} aria-hidden="true" />,
  team: <Users size={15} aria-hidden="true" />,
  reports: <FileText size={15} aria-hidden="true" />,
  settings: <Settings size={15} aria-hidden="true" />,
};

export const HaldenSidebar: React.FC<HaldenSidebarProps> = ({
  activeNav,
  activeRotation,
  searchQuery,
  mobileOpen,
  onSelectNav,
  onSelectRotation,
  onSearchChange,
  onCloseMobile,
  onBrandClick,
}) => {
  const currentRotation =
    HALDEN_ROTATIONS.find((r) => r.id === activeRotation) ?? HALDEN_ROTATIONS[0];

  const cycleRotation = () => {
    const idx = HALDEN_ROTATIONS.findIndex((r) => r.id === activeRotation);
    const next = HALDEN_ROTATIONS[(idx + 1) % HALDEN_ROTATIONS.length];
    onSelectRotation(next.id);
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="halden-drawer-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`halden-sidebar${mobileOpen ? ' halden-sidebar--open' : ''}`}
        aria-label="Halden navigation"
      >
        <button
          type="button"
          className="halden-brand"
          onClick={onBrandClick}
          title="Halden — Back to uxiGL Home"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 5.5L9.5 3.5V11L14.5 8.5V3.5L19 5.5V18.5L14.5 20.5V13L9.5 15.5V20.5L5 18.5V5.5Z"
              fill="currentColor"
            />
          </svg>
          <span>Halden</span>
        </button>

        <button
          type="button"
          className="halden-workspace-btn"
          onClick={cycleRotation}
          aria-label={`Active rotation: ${currentRotation.workspaceName}`}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 6,
                background: currentRotation.dotColor,
                flexShrink: 0,
              }}
              aria-hidden="true"
            />
            <span>{currentRotation.workspaceName}</span>
          </span>
          <ChevronDown size={14} color="var(--hl-muted)" aria-hidden="true" />
        </button>

        <label className="halden-search-box">
          <Search size={14} color="var(--hl-muted)" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search"
            aria-label="Search alerts and engineers"
            className="halden-search-input"
          />
          <kbd
            style={{
              fontSize: 10.5,
              color: 'var(--hl-muted)',
              background: 'var(--hl-surface)',
              border: '1px solid var(--hl-border)',
              borderRadius: 5,
              padding: '1px 5px',
              fontFamily: 'inherit',
            }}
          >
            ⌘K
          </kbd>
        </label>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {HALDEN_NAV_ITEMS.map((item) => {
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
                className={`halden-nav-btn${isActive ? ' halden-nav-btn--active' : ''}`}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: isActive ? 'var(--hl-orange)' : 'var(--hl-muted)', display: 'inline-flex' }}>
                    {NAV_ICONS[item.id]}
                  </span>
                  <span>{item.label}</span>
                </span>
                {item.count !== undefined && (
                  <span style={{ fontSize: 12, color: 'var(--hl-muted)', fontWeight: 500 }}>
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div
          style={{
            borderTop: '1px solid var(--hl-border)',
            paddingTop: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 600,
              color: 'var(--hl-muted)',
              padding: '0 8px 4px',
            }}
          >
            Rotations
          </span>
          {HALDEN_ROTATIONS.map((rot) => {
            const isSelected = activeRotation === rot.id;
            return (
              <button
                key={rot.id}
                type="button"
                onClick={() => onSelectRotation(rot.id)}
                className="halden-nav-btn"
                style={{
                  padding: '6px 8px',
                  fontWeight: isSelected ? 600 : 500,
                  color: isSelected ? 'var(--hl-text)' : 'var(--hl-text-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: rot.dotColor,
                    }}
                    aria-hidden="true"
                  />
                  <span>{rot.label}</span>
                </span>
                <span style={{ fontSize: 12, color: 'var(--hl-muted)' }}>{rot.count}</span>
              </button>
            );
          })}
        </div>

        <div className="halden-quiet-card">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              color: 'var(--hl-text-secondary)',
              fontWeight: 500,
            }}
          >
            <Moon size={13} color="var(--hl-muted)" aria-hidden="true" />
            <span>Quiet nights, November</span>
          </div>
          <div style={{ fontSize: 14, color: 'var(--hl-muted)' }}>
            <strong style={{ fontSize: 16, color: 'var(--hl-text)' }}>9</strong> of 13
          </div>
          <div
            style={{
              height: 5,
              borderRadius: 99,
              background: 'rgba(148, 163, 184, 0.22)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: '69%',
                height: '100%',
                borderRadius: 99,
                background: 'linear-gradient(90deg, var(--hl-lavender) 0%, var(--hl-orange) 100%)',
              }}
            />
          </div>
        </div>
      </aside>
    </>
  );
};
