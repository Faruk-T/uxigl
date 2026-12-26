import React, { useState } from 'react';
import { Copy, TerminalSquare, Trash2 } from 'lucide-react';
import type { AgoraTerminalLine, AgoraTerminalSession } from './agoraTypes';

export interface AgoraTerminalViewProps {
  sessions: readonly AgoraTerminalSession[];
  onNotify: (title: string, description: string) => void;
}

export const AgoraTerminalView: React.FC<AgoraTerminalViewProps> = ({
  sessions,
  onNotify,
}) => {
  const [activeSessionId, setActiveSessionId] = useState(sessions[0]?.id ?? '');
  const [followTail, setFollowTail] = useState(true);
  const [commandInput, setCommandInput] = useState('');
  const [extraLines, setExtraLines] = useState<Record<string, AgoraTerminalLine[]>>({});
  const [clearedIds, setClearedIds] = useState<Record<string, boolean>>({});

  const session =
    sessions.find((item) => item.id === activeSessionId) ?? sessions[0];
  if (!session) return null;

  const baseLines = clearedIds[session.id] ? [] : session.lines;
  const lines = [...baseLines, ...(extraLines[session.id] ?? [])];

  const handleRunCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = commandInput.trim();
    if (!cmd) return;

    const now = new Date();
    const time = now.toTimeString().slice(0, 8);
    if (cmd === 'clear') {
      setClearedIds((prev) => ({ ...prev, [session.id]: true }));
      setExtraLines((prev) => ({ ...prev, [session.id]: [] }));
      setCommandInput('');
      return;
    }

    const responseText =
      cmd === 'help'
        ? 'Commands: status, sync, clear, help'
        : cmd === 'status'
          ? 'Mesh healthy · 5 machines online · 18 working · 0 errors'
          : `[truncgil-mesh] executed "${cmd}" on blackview (exit code 0)`;

    const added: AgoraTerminalLine[] = [
      { id: `${Date.now()}-c`, time, kind: 'command', text: `$ ${cmd}` },
      {
        id: `${Date.now()}-r`,
        time,
        kind: cmd === 'help' ? 'info' : 'success',
        text: responseText,
      },
    ];

    setExtraLines((prev) => ({
      ...prev,
      [session.id]: [...(prev[session.id] ?? []), ...added],
    }));
    setCommandInput('');
  };

  const handleCopy = () => {
    const payload = lines.map((l) => `${l.time} ${l.text}`).join('\n');
    navigator.clipboard?.writeText(payload).catch(() => {});
    onNotify('Terminal copied', `${lines.length} lines copied to clipboard.`);
  };

  return (
    <section className="ag-panel-view" aria-label="Terminal sessions">
      <div className="ag-panel-toolbar">
        <div className="ag-session-tabs" role="tablist" aria-label="Shell sessions">
          {sessions.map((item) => {
            const isActive = item.id === session.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ag-chip-btn${isActive ? ' is-active' : ''}`}
                onClick={() => setActiveSessionId(item.id)}
              >
                <span
                  className={`ag-chip-dot${item.status === 'running' ? ' is-running' : ''}`}
                  aria-hidden="true"
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`ag-chip-btn${followTail ? ' is-active' : ''}`}
            aria-pressed={followTail}
            onClick={() => setFollowTail((v) => !v)}
          >
            Follow tail
          </button>
          <button type="button" className="ag-chip-btn" onClick={handleCopy}>
            <Copy size={12} aria-hidden="true" />
            <span>Copy</span>
          </button>
          <button
            type="button"
            className="ag-chip-btn"
            onClick={() => {
              setClearedIds((prev) => ({ ...prev, [session.id]: true }));
              setExtraLines((prev) => ({ ...prev, [session.id]: [] }));
            }}
          >
            <Trash2 size={12} aria-hidden="true" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="ag-terminal-box">
        <div className="ag-terminal-head">
          <span>
            {session.cwd} — {session.command}
          </span>
          <span>{session.status === 'running' ? 'Streaming' : 'Exit code 0'}</span>
        </div>

        <div className="ag-terminal-stream" role="log" aria-live="polite">
          {lines.length === 0 ? (
            <div className="ag-term-line kind-dim">
              <span className="ag-term-time">--:--:--</span>
              <span className="ag-term-text">Terminal cleared. Type a command below.</span>
            </div>
          ) : (
            lines.map((line) => (
              <div key={line.id} className={`ag-term-line kind-${line.kind}`}>
                <span className="ag-term-time">{line.time}</span>
                <span className="ag-term-text">{line.text}</span>
              </div>
            ))
          )}
        </div>

        <form className="ag-term-prompt" onSubmit={handleRunCommand}>
          <TerminalSquare size={14} color="var(--ag-violet-text)" aria-hidden="true" />
          <span style={{ color: 'var(--ag-emerald)', fontWeight: 700 }}>$</span>
          <input
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            placeholder="Type command (status, help, clear)..."
            aria-label="Terminal command input"
          />
        </form>
      </div>
    </section>
  );
};
