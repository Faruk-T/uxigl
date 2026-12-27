import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GoogleIcon } from '../../../components/primitives';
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
      return <GoogleIcon name="bolt" filled size={18} />;
    case 'git-branch':
      return <GoogleIcon name="device_hub" filled size={17} />;
    case 'shield-check':
      return <GoogleIcon name="verified_user" filled size={17} />;
    case 'play':
      return <GoogleIcon name="play_arrow" filled size={19} />;
    case 'archive':
      return <GoogleIcon name="inventory_2" filled size={17} />;
    case 'terminal':
      return <GoogleIcon name="terminal" filled size={17} />;
    default:
      return <GoogleIcon name="chat_bubble" filled size={16} />;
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
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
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
    requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (!el) return;
      if (typeof el.scrollTo === 'function') {
        el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
      } else {
        el.scrollTop = el.scrollHeight;
      }
    });
  };

  return (
    <section className="ag-center" aria-label="Agent conversation">
      <div className={`ag-conv-pinned${isScrolled ? ' is-compact' : ''}`}>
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
                    <GoogleIcon name="check_circle" filled size={15} />
                  ) : stage.state === 'running' ? (
                    <GoogleIcon name="play_circle" filled size={15} />
                  ) : (
                    <GoogleIcon name="schedule" filled size={14} />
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
      </div>

      <div
        ref={scrollRef}
        className="ag-center-scroll"
        onScroll={(e) => {
          const next = e.currentTarget.scrollTop > 18;
          if (next !== isScrolled) setIsScrolled(next);
        }}
      >
        <div className="ag-steps">
          {steps.map((step) => {
            const isTooltipOpen = openTooltip?.step.id === step.id;
            const isDetailOpen = Boolean(expandedDetailIds[step.id]);
            return (
              <article
                key={step.id}
                className={`ag-step-card tone-${step.tone} is-${step.statusState}${isDetailOpen ? ' is-detail-open' : ''}${isTooltipOpen ? ' is-tooltip-open' : ''}`}
                data-testid={`agora-step-${step.number}`}
              >
                <div className="ag-step-rail">
                  {step.statusState === 'completed' ? (
                    <GoogleIcon name="check_circle" filled size={16} />
                  ) : step.statusState === 'running' ? (
                    <GoogleIcon name="play_circle" filled size={17} />
                  ) : (
                    <GoogleIcon name="schedule" filled size={15} />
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
                          <GoogleIcon name="auto_awesome" filled size={13} />
                        ) : (
                          <GoogleIcon name="info" filled size={13} />
                        )}
                        <span>{step.footerHint}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="ag-step-actions">
                  {step.statusState === 'completed' ? (
                    <span className="ag-step-done-meta" title={step.statusLabel}>
                      <span className="sr-only">{step.statusLabel}</span>
                      {step.statusLabel.match(/\(([^)]+)\)/)?.[1] ?? ''}
                    </span>
                  ) : (
                    <div className={`ag-step-badge is-${step.statusState}`}>
                      {step.statusState === 'running' ? (
                        <GoogleIcon name="play_arrow" filled size={13} />
                      ) : (
                        <GoogleIcon name="schedule" filled size={12} />
                      )}
                      <span>{step.statusLabel}</span>
                    </div>
                  )}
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
                start={<GoogleIcon name="terminal" filled size={16} />}
                end={
                  <button
                    type="button"
                    className="ag-icon-btn"
                    style={{ border: 0, background: 'transparent', width: 24, height: 24 }}
                    aria-label="Attach file"
                    title="Attach file"
                  >
                    <GoogleIcon name="attach_file" filled size={15} />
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
              icon={<GoogleIcon name="arrow_upward" filled size={17} />}
            />
          </div>
        ) : (
          <div className="ag-composer-input-wrap">
            <GoogleIcon name="terminal" filled size={16} />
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
              <GoogleIcon name="attach_file" filled size={16} />
            </button>
            <button type="submit" className="ag-send-btn" aria-label="Send message">
              <GoogleIcon name="arrow_upward" filled size={15} />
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
              <GoogleIcon name="chat_bubble" filled size={13} />
              <span>{openTooltip.step.tooltipTitle ?? 'Agent Output (Full Transcript)'}</span>
            </div>
            <div className="ag-tooltip-body">{openTooltip.step.tooltipBody}</div>
          </div>,
          document.body,
        )}
    </section>
  );
};
