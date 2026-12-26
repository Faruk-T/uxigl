import React, { useMemo, useState } from 'react';
import { Check, GitCommitHorizontal } from 'lucide-react';
import { SkillIcon } from './SkillIcon';
import type { AgoraDiffFile } from './agoraTypes';

export interface AgoraChangesViewProps {
  diffFiles: readonly AgoraDiffFile[];
  isDark?: boolean;
  onNotify: (title: string, description: string) => void;
}

export const AgoraChangesView: React.FC<AgoraChangesViewProps> = ({
  diffFiles,
  isDark = true,
  onNotify,
}) => {
  const [selectedId, setSelectedId] = useState(diffFiles[0]?.id ?? '');
  const [stagedIds, setStagedIds] = useState<string[]>(['diff-sync-rules']);
  const [viewMode, setViewMode] = useState<'unified' | 'split'>('unified');

  const totals = useMemo(
    () =>
      diffFiles.reduce(
        (acc, f) => ({
          additions: acc.additions + f.additions,
          deletions: acc.deletions + f.deletions,
        }),
        { additions: 0, deletions: 0 },
      ),
    [diffFiles],
  );

  const activeFile =
    diffFiles.find((f) => f.id === selectedId) ?? diffFiles[0];
  if (!activeFile) return null;

  const toggleStage = (id: string) => {
    setStagedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleStageAll = () => {
    const allStaged = stagedIds.length === diffFiles.length;
    setStagedIds(allStaged ? [] : diffFiles.map((f) => f.id));
    onNotify(
      allStaged ? 'Unstaged all files' : 'Staged all changes',
      `${diffFiles.length} files updated.`,
    );
  };

  return (
    <section className="ag-panel-view" aria-label="Code changes">
      <div className="ag-panel-toolbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <GitCommitHorizontal size={16} color="var(--ag-violet-text)" aria-hidden="true" />
          <span style={{ fontSize: 13, fontWeight: 700 }}>{diffFiles.length} files changed</span>
          <span className="ag-diff-stat-add">+{totals.additions}</span>
          <span className="ag-diff-stat-del">-{totals.deletions}</span>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className={`ag-chip-btn${viewMode === 'unified' ? ' is-active' : ''}`}
            onClick={() => setViewMode('unified')}
          >
            Unified
          </button>
          <button
            type="button"
            className={`ag-chip-btn${viewMode === 'split' ? ' is-active' : ''}`}
            onClick={() => setViewMode('split')}
          >
            Split
          </button>
          <button type="button" className="ag-chip-btn" onClick={handleStageAll}>
            <Check size={12} aria-hidden="true" />
            <span>{stagedIds.length === diffFiles.length ? 'Unstage all' : 'Stage all'}</span>
          </button>
        </div>
      </div>

      <div className="ag-files-grid">
        <div className="ag-card-surface">
          <div className="ag-terminal-head">
            <span>Changed files</span>
            <span>{stagedIds.length} staged</span>
          </div>
          <div style={{ padding: '6px 0' }}>
            {diffFiles.map((file) => {
              const isActive = file.id === activeFile.id;
              const isStaged = stagedIds.includes(file.id);
              return (
                <div
                  key={file.id}
                  className={`ag-file-row${isActive ? ' is-active' : ''}`}
                  style={{ padding: '6px 10px' }}
                >
                  <input
                    type="checkbox"
                    checked={isStaged}
                    aria-label={`Stage ${file.path}`}
                    onChange={() => toggleStage(file.id)}
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedId(file.id)}
                    style={{
                      flex: 1,
                      minWidth: 0,
                      border: 0,
                      background: 'transparent',
                      color: 'inherit',
                      textAlign: 'left',
                      fontSize: 12,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      overflow: 'hidden',
                    }}
                  >
                    <SkillIcon name={file.path} size={14} isDark={isDark} />
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {file.path}
                    </span>
                  </button>
                  <span className={`ag-git-flag${file.status === 'A' ? ' is-added' : ''}`}>
                    {file.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ag-card-surface">
          <div className="ag-terminal-head">
            <strong style={{ color: 'var(--ag-text)' }}>{activeFile.path}</strong>
            <span>
              <span className="ag-diff-stat-add">+{activeFile.additions}</span>{' '}
              <span className="ag-diff-stat-del">-{activeFile.deletions}</span> · {viewMode}
            </span>
          </div>

          <div className="ag-code-scroll" style={{ padding: 0 }}>
            {activeFile.hunks.map((hunk) => (
              <div key={hunk.id}>
                <div className="ag-diff-hunk">{hunk.header}</div>
                {hunk.lines.map((line, idx) =>
                  viewMode === 'split' ? (
                    <div key={idx} className="ag-diff-split-row">
                      <div
                        className={`ag-diff-split-cell${
                          line.type === 'remove' ? ' is-remove' : ''
                        }`}
                      >
                        <span style={{ color: 'var(--ag-text-muted)' }}>
                          {line.type === 'add' ? '' : (line.oldLine ?? '')}
                        </span>
                        <span>{line.type === 'add' ? '' : line.content}</span>
                      </div>
                      <div
                        className={`ag-diff-split-cell${
                          line.type === 'add' ? ' is-add' : ''
                        }`}
                      >
                        <span style={{ color: 'var(--ag-text-muted)' }}>
                          {line.type === 'remove' ? '' : (line.newLine ?? '')}
                        </span>
                        <span>{line.type === 'remove' ? '' : line.content}</span>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={idx}
                      className={`ag-diff-row${
                        line.type === 'add'
                          ? ' is-add'
                          : line.type === 'remove'
                            ? ' is-remove'
                            : ''
                      }`}
                    >
                      <span style={{ color: 'var(--ag-text-muted)' }}>
                        {line.oldLine ?? ''}
                      </span>
                      <span style={{ color: 'var(--ag-text-muted)' }}>
                        {line.newLine ?? ''}
                      </span>
                      <span>
                        {line.type === 'add' ? '+' : line.type === 'remove' ? '-' : ' '}
                      </span>
                      <span>{line.content}</span>
                    </div>
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
