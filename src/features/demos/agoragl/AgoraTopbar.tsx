import React from 'react';
import {
  ChevronRight,
  Menu,
  Play,
  RotateCcw,
  Square,
} from 'lucide-react';
import {
  GlassButton,
  GlassTabs,
  type GlassTabOption,
} from '../../../components/liquid-glass';
import { AgoraSettingsPopover } from './AgoraSettingsPopover';
import { OsLogo } from './OsLogo';
import type { AgoraAgent, AgoraMachineOs, AgoraTabId } from './agoraTypes';

const TABS: readonly GlassTabOption<AgoraTabId>[] = [
  { value: 'conversation', label: 'Conversation' },
  { value: 'terminal', label: 'Terminal' },
  { value: 'files', label: 'Files' },
  { value: 'changes', label: 'Changes' },
];

export type AgoraAccentId = 'violet' | 'blue' | 'emerald' | 'rose';

export interface AgoraTopbarProps {
  agent: AgoraAgent;
  machineName?: string;
  machineOs?: AgoraMachineOs;
  activeTab: AgoraTabId;
  accent: AgoraAccentId;
  isDark: boolean;
  isQualityMode: boolean;
  showAurora: boolean;
  fontScale: number;
  isStopped: boolean;
  onAccentChange: (accent: AgoraAccentId) => void;
  onTabChange: (tab: AgoraTabId) => void;
  onToggleTheme: () => void;
  onToggleAurora: () => void;
  onFontScaleChange: (scale: number) => void;
  onRestart: () => void;
  onToggleStop: () => void;
  onOpenSidebar: () => void;
}

export const AgoraTopbar: React.FC<AgoraTopbarProps> = ({
  agent,
  machineName,
  machineOs,
  activeTab,
  accent,
  isDark,
  isQualityMode,
  showAurora,
  fontScale,
  isStopped,
  onAccentChange,
  onTabChange,
  onToggleTheme,
  onToggleAurora,
  onFontScaleChange,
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
          {machineName && (
            <>
              <span className="ag-breadcrumb-os">
                {machineOs && <OsLogo os={machineOs} size={14} />}
                <span>{machineName}</span>
              </span>
              <ChevronRight size={13} aria-hidden="true" />
            </>
          )}
          <span>{agent.folder}</span>
          <ChevronRight size={13} aria-hidden="true" />
          <strong>{displayName}</strong>
        </nav>
      </div>

      {isQualityMode ? (
        <div className="ag-glass-tabs-wrap" data-testid="agentman-glass-tabs">
          <GlassTabs<AgoraTabId>
            aria-label="Workspace views"
            size="sm"
            surface="hybrid"
            appearance="glass"
            value={activeTab}
            onValueChange={onTabChange}
            options={TABS}
          />
        </div>
      ) : (
        <div className="ag-tabs" role="tablist" aria-label="Workspace views">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ag-tab-btn${isActive ? ' is-active' : ''}`}
                onClick={() => onTabChange(tab.value)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="ag-topbar-right">
        <AgoraSettingsPopover
          accent={accent}
          isDark={isDark}
          showAurora={showAurora}
          fontScale={fontScale}
          onAccentChange={onAccentChange}
          onToggleTheme={onToggleTheme}
          onToggleAurora={onToggleAurora}
          onFontScaleChange={onFontScaleChange}
        />

        {isQualityMode ? (
          <>
            <GlassButton
              size="sm"
              surface="hybrid"
              icon={<RotateCcw size={13} aria-hidden="true" />}
              iconPosition="start"
              onClick={onRestart}
            >
              Restart
            </GlassButton>
            <GlassButton
              size="sm"
              material="tinted"
              className={
                isStopped
                  ? 'bg-emerald-600 text-white'
                  : 'bg-red-500 text-white'
              }
              icon={
                isStopped ? (
                  <Play size={12} fill="currentColor" aria-hidden="true" />
                ) : (
                  <Square size={10} fill="currentColor" aria-hidden="true" />
                )
              }
              iconPosition="start"
              onClick={onToggleStop}
            >
              {isStopped ? 'Start' : 'Stop'}
            </GlassButton>
          </>
        ) : (
          <>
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
          </>
        )}
      </div>
    </header>
  );
};
