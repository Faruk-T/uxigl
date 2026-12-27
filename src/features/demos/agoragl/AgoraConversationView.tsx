import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Archive,
  ArrowUp,
  CheckCircle2,
  Circle,
  GitBranch,
  Info,
  Loader2,
  MessageSquare,
  Paperclip,
  Play,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Zap,
} from 'lucide-react';
import {
  GlassButton,
  GlassInput,
  GlassSwitch,
} from '../../../components/liquid-glass';
import type {
  AgoraAgent,
  AgoraStepCard,
  AgoraStepIconName,
} from './agoraTypes';
import type { AgoraAccentId } from './AgoraTopbar';
import { derivePipelineStages } from './useAgoraQueueSimulation';

const ACCENT_HEX: Record<AgoraAccentId, string> = {
  violet: '#8b5cf6',
  blue: '#3b82f6',
  emerald: '#10b981',
  rose: '#f43f5e',
};

function renderStepIcon(icon: AgoraStepIconName) {
  switch (icon) {
    case 'zap':
      return <Zap size={16} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch size={16} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck size={16} aria-hidden="true" />;
    case 'play':
      return <Play size={14} fill="currentColor" aria-hidden="true" />;
    case 'archive':
      return <Archive size={16} aria-hidden="true" />;
    case 'terminal':
      return <TerminalSquare size={16} aria-hidden="true" />;
    default:
      return <MessageSquare size={15} aria-hidden="true" />;
  }
}

export interface AgoraConversationViewProps {
  agent: AgoraAgent;
  steps: readonly AgoraStepCard[];
  isStopped: boolean;
  isDark?: boolean;
  isQualityMode?: boolean;
  accent?: AgoraAccentId;
  bypassPermissions: boolean;
  onToggleBypass: () => void;
  onSendMessage: (text: string) => void;
}

export const AgoraConversationView: React.FC<AgoraConversationViewProps> = ({
  agent,
  steps,
  isStopped,
  isDark = true,
  isQualityMode = false,
  accent = 'blue',
  bypassPermissions,
  onToggleBypass,
  onSendMessage,
}) => {
  const [openTooltip, setOpenTooltip] = useState<{
    step: AgoraStepCard;
    top: number;
    left: number;
    placeAbove: boolean;
  } | null>(null);
  const [expandedDetailIds, setExpandedDetailIds] = useState<Record<string, boolean>>({});
  const [draft, setDraft] = useState('');
  const displayName = agent.name.replace(/\s*\([^)]*\)$/, '');
  const livePipelineStages = derivePipelineStages(agent.pipelineStages, steps);

  const showTooltipFor = (step: AgoraStepCard, el: HTMLElement) => {
    if (!step.tooltipBody) return;
    const rect = el.getBoundingClientRect();
    const popoverWidth = Math.min(328, window.innerWidth - 24);
    const left = Math.max(
      12,
      Math.min(rect.left, window.innerWidth - popoverWidth - 12),
    );
    const spaceBelow = window.innerHeight - rect.bottom;
    const placeAbove = spaceBelow < 150 && rect.top > 150;
    const top = placeAbove ? rect.top - 8 : rect.bottom + 8;
    setOpenTooltip({ step, top, left, placeAbove });
  };

  const statusLabel = isStopped
    ? 'Stopped'
    : agent.isLeader
      ? 'Leader · Running'
      : agent.status === 'running'
        ? 'Running'
        : agent.status === 'queued'
          ? 'Queued'
          : 'Idle';

  const pillClass = isStopped
    ? ' is-stopped'
    : agent.status === 'running'
      ? ''
      : ' is-idle';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  return (
    <section className="ag-center" aria-label="Agent conversation">
      <div className="ag-center-scroll">
        <div className="ag-agent-header">
          <div className="ag-agent-title-row">
            <h1 className="ag-agent-title">{displayName}</h1>
            <span className="ag-agent-num">{agent.shortNumber}</span>
            <span className={`ag-status-pill${pillClass}`}>
              <span className="ag-status-dot" aria-hidden="true" />
              <span>{statusLabel}</span>
            </span>
          </div>
          <div className="ag-agent-meta">
            {agent.branch} · System prompt: {agent.model} · {agent.sharedCount} shared ·{' '}
            {agent.tokensUsedLabel}
          </div>
        </div>

        <div className="ag-pipeline" aria-label="Execution pipeline">
          {livePipelineStages.map((stage, idx) => (
            <React.Fragment key={stage.id}>
              <div
                className={`ag-pipe-stage is-${stage.state}`}
                title={stage.label}
                aria-label={stage.label}
                tabIndex={0}
              >
                <span className="ag-pipe-icon" aria-hidden="true">
                  {stage.state === 'done' ? (
                    <CheckCircle2 size={15} />
                  ) : stage.state === 'running' ? (
                    <Play size={13} fill="currentColor" />
                  ) : (
                    <Circle size={14} />
                  )}
                </span>
                <span className="ag-pipe-label">{stage.label}</span>
                <span className="ag-pipe-tooltip" aria-hidden="true">
                  {stage.label}
                </span>
              </div>
              {idx < livePipelineStages.length - 1 && (
                <div
                  className={`ag-pipe-line${stage.state === 'done' ? ' is-done' : ''}`}
                  aria-hidden="true"
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="ag-steps">
          {steps.map((step) => {
            const isTooltipOpen = openTooltip?.step.id === step.id;
            const isDetailOpen = Boolean(expandedDetailIds[step.id]);
            return (
              <article
                key={step.id}
                className={`ag-step-card tone-${step.tone}${isDetailOpen ? ' is-detail-open' : ''}${isTooltipOpen ? ' is-tooltip-open' : ''}`}
                data-testid={`agora-step-${step.number}`}
              >
                <div className="ag-step-rail">
                  {step.statusState === 'completed' ? (
                    <CheckCircle2 size={16} color={`var(--ag-${step.tone === 'slate' ? 'text-muted' : step.tone})`} aria-hidden="true" />
                  ) : step.statusState === 'running' ? (
                    <Loader2 size={16} color="var(--ag-amber)" aria-hidden="true" />
                  ) : (
                    <Circle size={16} color="var(--ag-text-muted)" aria-hidden="true" />
                  )}
                  <span className="ag-step-num">{step.number}</span>
                </div>

                <div className="ag-step-icon-box">{renderStepIcon(step.icon)}</div>

                <div className="ag-step-body">
                  <div className="ag-step-title-row">
                    <span className="ag-step-title">{step.title}</span>
                    <span className="ag-step-time">· {step.timestamp}</span>
                  </div>
                  <div className="ag-step-details">
                    <div className="ag-step-subtitle">{step.subtitle}</div>

                    {step.logSnippet && (
                      <div
                        className={`ag-step-snippet-row${step.tooltipBody ? ' has-tooltip' : ''}`}
                        tabIndex={step.tooltipBody ? 0 : undefined}
                        aria-expanded={step.tooltipBody ? isTooltipOpen : undefined}
                        onMouseEnter={
                          step.tooltipBody
                            ? (e) => showTooltipFor(step, e.currentTarget)
                            : undefined
                        }
                        onMouseLeave={
                          step.tooltipBody
                            ? () =>
                                setOpenTooltip((prev) =>
                                  prev?.step.id === step.id ? null : prev,
                                )
                            : undefined
                        }
                        onFocus={
                          step.tooltipBody
                            ? (e) => showTooltipFor(step, e.currentTarget)
                            : undefined
                        }
                        onBlur={
                          step.tooltipBody
                            ? () =>
                                setOpenTooltip((prev) =>
                                  prev?.step.id === step.id ? null : prev,
                                )
                            : undefined
                        }
                        onClick={
                          step.tooltipBody
                            ? (e) =>
                                isTooltipOpen
                                  ? setOpenTooltip(null)
                                  : showTooltipFor(step, e.currentTarget)
                            : undefined
                        }
                      >
                        <span className={step.tooltipBody ? 'ag-step-snippet-text' : undefined}>
                          {step.logSnippet}
                        </span>
                        {step.extraMeta && (
                          <span className="ag-step-time">· {step.extraMeta}</span>
                        )}
                      </div>
                    )}

                    {step.footerHint && (
                      <div className="ag-step-footer">
                        {step.footerLoading ? (
                          <Sparkles size={12} aria-hidden="true" />
                        ) : (
                          <Info size={12} aria-hidden="true" />
                        )}
                        <span>{step.footerHint}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="ag-step-actions">
                  <div className={`ag-step-badge is-${step.statusState}`}>
                    {step.statusState === 'completed' ? (
                      <CheckCircle2 size={12} aria-hidden="true" />
                    ) : step.statusState === 'running' ? (
                      <Play size={10} fill="currentColor" aria-hidden="true" />
                    ) : (
                      <Circle size={11} aria-hidden="true" />
                    )}
                    <span>{step.statusLabel}</span>
                  </div>
                  <button
                    type="button"
                    className="ag-detail-toggle"
                    aria-expanded={isDetailOpen}
                    onClick={() =>
                      setExpandedDetailIds((prev) => ({
                        ...prev,
                        [step.id]: !prev[step.id],
                      }))
                    }
                  >
                    {isDetailOpen ? 'Hide' : 'Detail'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <form className="ag-composer-bar" onSubmit={handleSubmit}>
        {isQualityMode ? (
          <div
            className="ag-glass-composer-wrap"
            style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', gap: 8 }}
            data-testid="agentman-glass-composer"
          >
            <div className="ag-glass-input-fill">
              <GlassInput
                size="md"
                className="w-full"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Message ${displayName} or run command...`}
                aria-label="Message agent or run command"
                start={<TerminalSquare size={15} color="var(--ag-text-muted)" aria-hidden="true" />}
                end={
                  <button
                    type="button"
                    className="ag-icon-btn"
                    style={{ border: 0, background: 'transparent', width: 24, height: 24 }}
                    aria-label="Attach file"
                    title="Attach file"
                  >
                    <Paperclip size={14} />
                  </button>
                }
                clearLabel="Clear message"
              />
            </div>
            <GlassButton
              type="submit"
              size="md"
              surface="hybrid"
              className="ag-glass-send-btn rounded-full"
              aria-label="Send message"
              icon={<ArrowUp size={16} aria-hidden="true" />}
            />
          </div>
        ) : (
          <div className="ag-composer-input-wrap">
            <TerminalSquare size={15} color="var(--ag-text-muted)" aria-hidden="true" />
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message ${displayName} or run command...`}
              aria-label="Message agent or run command"
            />
            <button
              type="button"
              className="ag-icon-btn"
              style={{ border: 0, background: 'transparent' }}
              aria-label="Attach file"
              title="Attach file"
            >
              <Paperclip size={15} />
            </button>
            <button type="submit" className="ag-send-btn" aria-label="Send message">
              <ArrowUp size={14} />
            </button>
          </div>
        )}

        {isQualityMode ? (
          <div className="ag-bypass-pill" data-testid="agentman-glass-switch">
            <GlassSwitch
              checked={bypassPermissions}
              onChange={() => onToggleBypass()}
              label="Bypass permissions"
              labelSide="left"
              size="sm"
              theme={isDark ? 'dark' : 'light'}
              color={ACCENT_HEX[accent]}
            />
          </div>
        ) : (
          <button
            type="button"
            className="ag-bypass-pill"
            role="switch"
            aria-checked={bypassPermissions}
            onClick={onToggleBypass}
          >
            <span>Bypass permissions</span>
            <span className={`ag-switch${bypassPermissions ? ' is-on' : ''}`}>
              <span className="ag-switch-thumb" />
            </span>
          </button>
        )}
      </form>

      {openTooltip &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`ag-tooltip-popover is-portal${isDark ? ' is-dark' : ''}${isQualityMode ? ' is-quality' : ''}`}
            role="tooltip"
            style={{
              top: openTooltip.top,
              left: openTooltip.left,
              transform: openTooltip.placeAbove ? 'translateY(-100%)' : 'none',
            }}
          >
            <div className="ag-tooltip-title">
              <MessageSquare size={12} aria-hidden="true" />
              <span>{openTooltip.step.tooltipTitle ?? 'Agent Output (Full Transcript)'}</span>
            </div>
            <div className="ag-tooltip-body">{openTooltip.step.tooltipBody}</div>
          </div>,
          document.body,
        )}
    </section>
  );
};
