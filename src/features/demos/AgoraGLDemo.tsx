import React, { useEffect, useMemo, useState } from 'react';
import { CommandPalette } from '../../components/composites/CommandPalette/CommandPalette';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './agoragl/agora.theme.css';
import './agoragl/agora.layout.css';
import './agoragl/agora.conversation.css';
import './agoragl/agora.views.css';
import './agoragl/agora.scroll.css';
import './agoragl/agora.glass.css';
import './agoragl/agora.cmd.css';
import './agoragl/agora.syntax.css';
import { AGORA_DEFAULT_AGENT_ID, AGORA_MACHINES } from './agoragl/agoraData';
import {
  AGORA_DIFF_FILES,
  AGORA_FILES,
  AGORA_TERMINAL_SESSIONS,
} from './agoragl/agoraWorkspaceData';
import { AgoraTopbar } from './agoragl/AgoraTopbar';
import { AgoraSidebar } from './agoragl/AgoraSidebar';
import { AgoraConversationView } from './agoragl/AgoraConversationView';
import { AgoraTerminalView } from './agoragl/AgoraTerminalView';
import { AgoraFilesView } from './agoragl/AgoraFilesView';
import { AgoraChangesView } from './agoragl/AgoraChangesView';
import { AgoraTelemetryRail } from './agoragl/AgoraTelemetryRail';
import { buildAgoraCommandActions } from './agoragl/buildAgoraCommandActions';
import {
  MAX_PANE_WIDTH,
  MIN_PANE_WIDTH,
  useAgoraPaneResize,
} from './agoragl/useAgoraPaneResize';
import type {
  AgoraAgent,
  AgoraMachineGroup,
  AgoraStepCard,
  AgoraTabId,
} from './agoragl/agoraTypes';

export interface AgoraGLDemoProps {
  /** Optional navigation callback when embedded in a host shell */
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  /** Optional custom machine/agent hierarchy (defaults to built-in showcase data) */
  machines?: readonly AgoraMachineGroup[];
  /** Optional initial active workspace tab */
  initialTab?: AgoraTabId;
}

export const AgoraGLDemo: React.FC<AgoraGLDemoProps> = ({
  machines = AGORA_MACHINES,
  initialTab = 'conversation',
}) => {
  const { resolvedMode, preferences, setMode, setWebglEnabled, setReducedMotion } =
    useTheme();
  const { notify } = useToast();

  const isQualityMode = Boolean(
    preferences.webglEnabled && !preferences.reducedMotion,
  );
  const [cmdOpen, setCmdOpen] = useState(false);

  // Intercept Cmd/Ctrl+K inside AgoraGL so it opens the demo-scoped palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        e.stopPropagation();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, []);

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;
  const isDark =
    forcedTheme === 'dark'
      ? true
      : forcedTheme === 'light'
        ? false
        : resolvedMode === 'dark';

  const allAgents = useMemo<AgoraAgent[]>(() => {
    const out: AgoraAgent[] = [];
    for (const machine of machines) {
      for (const folder of machine.folders) {
        out.push(...folder.agents);
      }
    }
    return out;
  }, [machines]);

  const [selectedAgentId, setSelectedAgentId] = useState<string>(
    AGORA_DEFAULT_AGENT_ID,
  );
  const [activeTab, setActiveTab] = useState<AgoraTabId>(initialTab);
  const [isStopped, setIsStopped] = useState(false);
  const [bypassPermissions, setBypassPermissions] = useState(true);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [extraStepsByAgent, setExtraStepsByAgent] = useState<
    Record<string, AgoraStepCard[]>
  >({});
  const {
    leftWidth,
    rightWidth,
    activeSide,
    startResize,
    handleKeyDown,
    resetSide,
  } = useAgoraPaneResize();

  const activeAgent =
    allAgents.find((agent) => agent.id === selectedAgentId) ?? allAgents[0];

  const steps = useMemo<AgoraStepCard[]>(() => {
    if (!activeAgent) return [];
    return [...activeAgent.steps, ...(extraStepsByAgent[activeAgent.id] ?? [])];
  }, [activeAgent, extraStepsByAgent]);

  if (!activeAgent) return null;

  const handleNotify = (title: string, description: string) => {
    notify({ title, description, tone: 'primary', durationMs: 2200 });
  };

  const handleSendMessage = (text: string) => {
    const nextNumber = String(steps.length + 1).padStart(2, '0');
    const nowLabel = new Date().toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
    const newStep: AgoraStepCard = {
      id: `user-${Date.now()}`,
      number: nextNumber,
      tone: 'violet',
      icon: 'message',
      title: 'Operator Instruction Dispatched',
      timestamp: nowLabel,
      subtitle: 'Queued via interactive composer',
      logSnippet: text,
      statusLabel: 'Queued',
      statusState: 'queued',
    };

    setExtraStepsByAgent((prev) => ({
      ...prev,
      [activeAgent.id]: [...(prev[activeAgent.id] ?? []), newStep],
    }));
    handleNotify('Instruction sent', `Delivered to ${activeAgent.shortNumber}.`);
  };

  const handleRestart = () => {
    setIsStopped(false);
    handleNotify('Agent restarted', `${activeAgent.name} is syncing mesh state.`);
  };

  const handleToggleStop = () => {
    setIsStopped((prev) => {
      const next = !prev;
      handleNotify(
        next ? 'Agent stopped' : 'Agent resumed',
        next
          ? `${activeAgent.shortNumber} execution paused.`
          : `${activeAgent.shortNumber} resumed streaming.`,
      );
      return next;
    });
  };

  const commandActions = useMemo(
    () =>
      buildAgoraCommandActions({
        agents: allAgents,
        sessions: AGORA_TERMINAL_SESSIONS,
        files: AGORA_FILES,
        diffFiles: AGORA_DIFF_FILES,
        isDark,
        isQualityMode,
        isStopped,
        bypassPermissions,
        onSelectAgent: setSelectedAgentId,
        onSelectTab: setActiveTab,
        onToggleTheme: () => setMode(isDark ? 'light' : 'dark'),
        onToggleQuality: () => {
          if (isQualityMode) {
            setWebglEnabled(false);
          } else {
            if (preferences.reducedMotion) setReducedMotion(false);
            setWebglEnabled(true);
          }
        },
        onRestart: handleRestart,
        onToggleStop: handleToggleStop,
        onToggleBypass: () => setBypassPermissions((v) => !v),
      }),
    [
      allAgents,
      bypassPermissions,
      isDark,
      isQualityMode,
      isStopped,
      preferences.reducedMotion,
      setMode,
      setReducedMotion,
      setWebglEnabled,
    ],
  );

  return (
    <div
      className={`ag-shell${isDark ? ' is-dark' : ''}${isQualityMode ? ' is-quality' : ''}`}
      data-render-mode={isQualityMode ? 'quality' : 'performance'}
      data-testid="agoragl-demo-root"
    >
      <AgoraTopbar
        agent={activeAgent}
        activeTab={activeTab}
        isDark={isDark}
        isStopped={isStopped}
        onTabChange={setActiveTab}
        onToggleTheme={() => setMode(isDark ? 'light' : 'dark')}
        onRestart={handleRestart}
        onToggleStop={handleToggleStop}
        onOpenSidebar={() => setSidebarOpenMobile(true)}
      />

      <main
        className={`ag-workspace${activeSide ? ' is-resizing' : ''}`}
        style={
          {
            '--ag-left-w': `${leftWidth}px`,
            '--ag-right-w': `${rightWidth}px`,
          } as React.CSSProperties
        }
      >
        <AgoraSidebar
          machines={machines}
          selectedAgentId={activeAgent.id}
          isOpenMobile={sidebarOpenMobile}
          onSelectAgent={setSelectedAgentId}
          onCloseMobile={() => setSidebarOpenMobile(false)}
        />

        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize left sidebar"
          aria-valuemin={MIN_PANE_WIDTH}
          aria-valuemax={MAX_PANE_WIDTH}
          aria-valuenow={leftWidth}
          title="Drag to resize · Double-click to reset"
          className={`ag-resize-handle ag-resize-handle-left${activeSide === 'left' ? ' is-active' : ''}`}
          onPointerDown={(e) => startResize('left', e)}
          onKeyDown={(e) => handleKeyDown('left', e)}
          onDoubleClick={() => resetSide('left')}
        />

        {activeTab === 'conversation' && (
          <AgoraConversationView
            agent={activeAgent}
            steps={steps}
            isStopped={isStopped}
            bypassPermissions={bypassPermissions}
            onToggleBypass={() => setBypassPermissions((v) => !v)}
            onSendMessage={handleSendMessage}
          />
        )}

        {activeTab === 'terminal' && (
          <AgoraTerminalView
            sessions={AGORA_TERMINAL_SESSIONS}
            onNotify={handleNotify}
          />
        )}

        {activeTab === 'files' && (
          <AgoraFilesView files={AGORA_FILES} onNotify={handleNotify} />
        )}

        {activeTab === 'changes' && (
          <AgoraChangesView
            diffFiles={AGORA_DIFF_FILES}
            onNotify={handleNotify}
          />
        )}

        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize right telemetry panel"
          aria-valuemin={MIN_PANE_WIDTH}
          aria-valuemax={MAX_PANE_WIDTH}
          aria-valuenow={rightWidth}
          title="Drag to resize · Double-click to reset"
          className={`ag-resize-handle ag-resize-handle-right${activeSide === 'right' ? ' is-active' : ''}`}
          onPointerDown={(e) => startResize('right', e)}
          onKeyDown={(e) => handleKeyDown('right', e)}
          onDoubleClick={() => resetSide('right')}
        />

        <AgoraTelemetryRail
          telemetry={activeAgent.telemetry}
          onOpenTerminal={() => setActiveTab('terminal')}
        />
      </main>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        actions={commandActions}
        placeholder="Ajan, sekme, terminal, dosya veya komut ara..."
        dialogLabel="Trunçgil Komut Paleti"
        className={`ag-cmd-palette${isDark ? ' is-dark' : ''}${isQualityMode ? ' is-quality' : ''}`}
        backdropClassName={`ag-cmd-backdrop${isDark ? ' is-dark' : ''}`}
      />
    </div>
  );
};
