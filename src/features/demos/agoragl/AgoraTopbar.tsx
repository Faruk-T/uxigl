import React from 'react';
import {
  ChevronRight,
  Menu,
  Moon,
  Play,
  RotateCcw,
  Square,
  Sun,
} from 'lucide-react';
import { QualityModeToggle } from '../../../components/composites';
import type { AgoraAgent, AgoraTabId } from './agoraTypes';

const TABS: readonly { id: AgoraTabId; label: string }[] = [
  { id: 'conversation', label: 'Conversation' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'files', label: 'Files' },
  { id: 'changes', label: 'Changes' },
];

export type AgoraAccentId = 'violet' | 'blue' | 'emerald' | 'amber';

export interface AgoraTopbarProps {
  agent: AgoraAgent;
  activeTab: AgoraTabId;
  accent: AgoraAccentId;
  isDark: boolean;
  isStopped: boolean;
  onAccentChange: (accent: AgoraAccentId) => void;
  onTabChange: (tab: AgoraTabId) => void;
  onToggleTheme: () => void;
  onRestart: () => void;
  onToggleStop: () => void;
  onOpenSidebar: () => void;
}

const ACCENT_SWATCHES: readonly { id: AgoraAccentId; label: string; color: string }[] = [
  { id: 'violet', label: 'Purple accent', color: '#8b5cf6' },
  { id: 'blue', label: 'Blue accent', color: '#3b82f6' },
  { id: 'emerald', label: 'Emerald accent', color: '#10b981' },
  { id: 'amber', label: 'Amber accent', color: '#f59e0b' },
];

export const AgoraTopbar: React.FC<AgoraTopbarProps> = ({
  agent,
  activeTab,
  accent,
  isDark,
  isStopped,
  onAccentChange,
  onTabChange,
  onToggleTheme,
  onRestart,
  onToggleStop,
  onOpenSidebar,
}) => {
  const displayName = agent.name.replace(/\s*\([^)]*\)$/, '');

  return (
    <header className="ag-topbar">
      <div className="ag-topbar-left">
        <button
          type="button"
          className="ag-menu-btn"
          aria-label="Open agents sidebar"
          onClick={onOpenSidebar}
        >
          <Menu size={16} />
        </button>

        <nav className="ag-breadcrumb" aria-label="Agent breadcrumb">
          <span>Agents</span>
          <ChevronRight size={13} aria-hidden="true" />
          <span>{agent.folder}</span>
          <ChevronRight size={13} aria-hidden="true" />
          <strong>{displayName}</strong>
        </nav>
      </div>

      <div className="ag-tabs" role="tablist" aria-label="Workspace views">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`ag-tab-btn${isActive ? ' is-active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="ag-topbar-right">
        <div
          className="ag-accent-picker"
          role="radiogroup"
          aria-label="Accent color"
        >
          {ACCENT_SWATCHES.map((swatch) => {
            const isActive = accent === swatch.id;
            return (
              <button
                key={swatch.id}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={swatch.label}
                title={swatch.label}
                data-testid={`agentman-accent-${swatch.id}`}
                className={`ag-accent-swatch${isActive ? ' is-active' : ''}`}
                style={{ backgroundColor: swatch.color }}
                onClick={() => onAccentChange(swatch.id)}
              />
            );
          })}
        </div>

        <QualityModeToggle
          locale="tr"
          compact
          className="ag-quality-btn"
          data-testid="agoragl-quality-toggle"
        />

        <button
          type="button"
          className="ag-icon-btn"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light Mode' : 'Dark Mode'}
          onClick={onToggleTheme}
        >
          {isDark ? <Sun size={15} /> : <Moon size={15} />}
        </button>

        <button type="button" className="ag-action-btn" onClick={onRestart}>
          <RotateCcw size={13} aria-hidden="true" />
          <span>Restart</span>
        </button>

        <button
          type="button"
          className={`ag-stop-btn${isStopped ? ' is-stopped' : ''}`}
          onClick={onToggleStop}
        >
          {isStopped ? (
            <>
              <Play size={12} fill="currentColor" aria-hidden="true" />
              <span>Start</span>
            </>
          ) : (
            <>
              <Square size={10} fill="currentColor" aria-hidden="true" />
              <span>Stop</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
