import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { CommandPalette } from '../../components/composites/CommandPalette/CommandPalette';
import { GlassSurfaceProvider } from '../../components/liquid-glass';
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
import './agoragl/agora.modal.css';
import './agoragl/agora.accents.css';
import './agoragl/agora.settings.css';
import { AGORA_DEFAULT_AGENT_ID, AGORA_MACHINES } from './agoragl/agoraData';
import {
  AGORA_DIFF_FILES,
  AGORA_FILES,
  AGORA_TERMINAL_SESSIONS,
} from './agoragl/agoraWorkspaceData';
import { AgoraTopbar, type AgoraAccentId } from './agoragl/AgoraTopbar';
import { AgoraSidebar } from './agoragl/AgoraSidebar';
import { AgoraConversationView } from './agoragl/AgoraConversationView';
import { AgoraTerminalView } from './agoragl/AgoraTerminalView';
import { AgoraFilesView } from './agoragl/AgoraFilesView';
import { AgoraChangesView } from './agoragl/AgoraChangesView';
import { AgoraTelemetryRail } from './agoragl/AgoraTelemetryRail';
import {
  AgoraAddMachineModal,
  type AddMachinePayload,
} from './agoragl/AgoraAddMachineModal';
import { getAgoraOsMeta } from './agoragl/agoraMachineOs';
import { buildAgoraCommandActions } from './agoragl/buildAgoraCommandActions';
import {
  MAX_PANE_WIDTH,
  MIN_PANE_WIDTH,
  useAgoraPaneResize,
} from './agoragl/useAgoraPaneResize';
import {
  advanceQueueSteps,
  resetQueueFromStart,
  useAgoraQueueSimulation,
} from './agoragl/useAgoraQueueSimulation';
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

  const [machineList, setMachineList] = useState<readonly AgoraMachineGroup[]>(
    () => machines,
  );
  const [addMachineOpen, setAddMachineOpen] = useState(false);

  const allAgents = useMemo<AgoraAgent[]>(() => {
    const out: AgoraAgent[] = [];
    for (const machine of machineList) {
      for (const folder of machine.folders) {
        out.push(...folder.agents);
      }
    }
    return out;
  }, [machineList]);

  const [selectedAgentId, setSelectedAgentId] = useState<string>(
    AGORA_DEFAULT_AGENT_ID,
  );
  const [activeTab, setActiveTab] = useState<AgoraTabId>(initialTab);
  const [accent, setAccent] = useState<AgoraAccentId>('blue');
  const [showAurora, setShowAurora] = useState(true);
  const [fontScale, setFontScale] = useState<number>(100);
  const [isStopped, setIsStopped] = useState(false);
  const [bypassPermissions, setBypassPermissions] = useState(true);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);
  const [stepsByAgent, setStepsByAgent] = useState<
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

  const activeMachine = useMemo(
    () =>
      activeAgent
        ? machineList.find((m) =>
            m.folders.some((f) => f.agents.some((a) => a.id === activeAgent.id)),
          )
        : undefined,
    [activeAgent, machineList],
  );

  const steps = useMemo<AgoraStepCard[]>(() => {
    if (!activeAgent) return [];
    return stepsByAgent[activeAgent.id] ?? activeAgent.steps;
  }, [activeAgent, stepsByAgent]);

  const handleAdvanceQueue = useCallback(() => {
    if (!activeAgent) return;
    setStepsByAgent((prev) => {
      const current = prev[activeAgent.id] ?? activeAgent.steps;
      return {
        ...prev,
        [activeAgent.id]: advanceQueueSteps(current),
      };
    });
  }, [activeAgent]);

  useAgoraQueueSimulation(steps, isStopped, handleAdvanceQueue);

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

    setStepsByAgent((prev) => ({
      ...prev,
      [activeAgent.id]: [...(prev[activeAgent.id] ?? activeAgent.steps), newStep],
    }));
    handleNotify('Instruction sent', `Queued for ${activeAgent.shortNumber}.`);
  };

  const handleRestart = () => {
    setIsStopped(false);
    setStepsByAgent((prev) => ({
      ...prev,
      [activeAgent.id]: resetQueueFromStart(
        prev[activeAgent.id] ?? activeAgent.steps,
      ),
    }));
    handleNotify('Agent restarted', `${activeAgent.name} is replaying from step 01.`);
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

  const handleAddMachine = ({ os, name, folder, model }: AddMachinePayload) => {
    const meta = getAgoraOsMeta(os);
    const idSuffix = Date.now().toString(36).slice(-4);
    const agentId = `${os}-${idSuffix}`;
    const newAgent: AgoraAgent = {
      id: agentId,
      name: `claude-code · ${os} (${idSuffix})`,
      shortNumber: `#${idSuffix}`,
      model,
      folder,
      machine: name,
      accentColor: meta.accentColor,
      status: 'running',
      branch: 'main',
      sharedCount: 1,
      tokensUsedLabel: '0 tokens used',
      pipelineStages: [
        { id: 'init', label: 'Init (2s)', state: 'done' },
        { id: 'sync', label: 'Sync (live)', state: 'running' },
        { id: 'verify', label: 'Verify (Pending)', state: 'pending' },
      ],
      steps: [
        {
          id: `${agentId}-01`,
          number: '01',
          tone: 'emerald',
          icon: 'zap',
          title: 'Server Provisioned & Connected',
          timestamp: 'Just now',
          subtitle: `${meta.label} host mounted ${folder} (${model})`,
          logSnippet: `${name}: Handshake verified over truncgil-mesh.`,
          statusLabel: 'Completed (2s)',
          statusState: 'completed',
        },
      ],
      telemetry: {
        contextPercent: 8,
        contextDetail: '10.2k / 128k ctx',
        autoCompactPercent: 2,
        autoCompactDetail: 'until auto-compact',
        costTotal: '$0.12',
        costRate: '+1.20 / hr',
        costSparkline: [2, 3, 3, 4, 5, 6, 7, 8],
        tokensLabel: '1.2k tokens',
        tokensRate: '42 t/s',
        tokensPercent: 18,
        cpuPercent: 6,
        ramUsed: '1.8 GB / 16 GB',
        ramPercent: 11,
        runningShells: 1,
        uptime: '0d 0h uptime',
        resetLabel: 'just connected',
        totalCalls: '1 total agent call',
      },
    };
    const newMachine: AgoraMachineGroup = {
      id: `machine-${idSuffix}`,
      name,
      os,
      badgeCount: '1 · 1',
      folders: [{ id: `folder-${idSuffix}`, name: folder, agents: [newAgent] }],
    };
    setMachineList((prev) => [...prev, newMachine]);
    setSelectedAgentId(agentId);
    setActiveTab('conversation');
    handleNotify('Machine added', `${name} (${meta.label}) joined ${folder}.`);
  };

  const effectiveZoom = (fontScale / 100) * 1.25;

  return (
    <GlassSurfaceProvider surface="hybrid">
      <div
        className={`ag-shell${isDark ? ' is-dark' : ''}${isQualityMode ? ' is-quality' : ''}${showAurora ? '' : ' no-aurora'}`}
        data-accent={accent}
        data-font-scale={fontScale}
        data-render-mode={isQualityMode ? 'quality' : 'performance'}
        data-testid="agoragl-demo-root"
        style={
          {
            '--ag-font-scale': effectiveZoom,
            zoom: effectiveZoom,
          } as React.CSSProperties
        }
      >
      <AgoraTopbar
        agent={activeAgent}
        machineName={activeMachine?.name ?? activeAgent.machine}
        machineOs={activeMachine?.os}
        activeTab={activeTab}
        accent={accent}
        isDark={isDark}
        isQualityMode={isQualityMode}
        showAurora={showAurora}
        fontScale={fontScale}
        isStopped={isStopped}
        onAccentChange={setAccent}
        onTabChange={setActiveTab}
        onToggleTheme={() => setMode(isDark ? 'light' : 'dark')}
        onToggleAurora={() => setShowAurora((v) => !v)}
        onFontScaleChange={setFontScale}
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
          machines={machineList}
          selectedAgentId={activeAgent.id}
          isOpenMobile={sidebarOpenMobile}
          onSelectAgent={setSelectedAgentId}
          onCloseMobile={() => setSidebarOpenMobile(false)}
          onOpenAddMachine={() => setAddMachineOpen(true)}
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
            isDark={isDark}
            isQualityMode={isQualityMode}
            accent={accent}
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
          <AgoraFilesView
            files={AGORA_FILES}
            isDark={isDark}
            onNotify={handleNotify}
          />
        )}

        {activeTab === 'changes' && (
          <AgoraChangesView
            diffFiles={AGORA_DIFF_FILES}
            isDark={isDark}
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
        placeholder="Search agents, tabs, shells, files, or commands..."
        dialogLabel="AgentMan Command Palette"
        className={`ag-cmd-palette${isDark ? ' is-dark' : ''}${isQualityMode ? ' is-quality' : ''}`}
        backdropClassName={`ag-cmd-backdrop${isDark ? ' is-dark' : ''}`}
      />

      <AgoraAddMachineModal
        open={addMachineOpen}
        isDark={isDark}
        isQualityMode={isQualityMode}
        onClose={() => setAddMachineOpen(false)}
        onAdd={handleAddMachine}
      />
      </div>
    </GlassSurfaceProvider>
  );
};
