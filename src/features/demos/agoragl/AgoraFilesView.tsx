import React, { useMemo, useState } from 'react';
import { Copy, Search } from 'lucide-react';
import { SkillIcon } from './SkillIcon';
import type { AgoraFileNode } from './agoraTypes';
import { renderHighlightedLine } from './highlightCode';

export interface AgoraFilesViewProps {
  files: readonly AgoraFileNode[];
  isDark?: boolean;
  onNotify: (title: string, description: string) => void;
}

export const AgoraFilesView: React.FC<AgoraFilesViewProps> = ({
  files,
  isDark = true,
  onNotify,
}) => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(files[0]?.id ?? '');

  const filteredFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return files;
    return files.filter((f) => f.path.toLowerCase().includes(q));
  }, [files, query]);

  const activeFile =
    filteredFiles.find((f) => f.id === selectedId) ??
    files.find((f) => f.id === selectedId) ??
    files[0];

  if (!activeFile) return null;

  const lines = activeFile.content.split('\n');

  const handleCopy = () => {
    navigator.clipboard?.writeText(activeFile.content).catch(() => {});
    onNotify('File copied', `${activeFile.path} copied to clipboard.`);
  };

  return (
    <section className="ag-panel-view" aria-label="Workspace files">
      <div className="ag-panel-toolbar">
        <div className="ag-search-wrap" style={{ marginBottom: 0, minWidth: 220 }}>
          <Search size={13} color="var(--ag-text-muted)" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter workspace files..."
            aria-label="Filter workspace files"
          />
        </div>

        <button type="button" className="ag-chip-btn" onClick={handleCopy}>
          <Copy size={12} aria-hidden="true" />
          <span>Copy source</span>
        </button>
      </div>

      <div className="ag-files-grid">
        <div className="ag-card-surface">
          <div className="ag-terminal-head">
            <span>Workspace</span>
            <span>{filteredFiles.length} files</span>
          </div>
          <div style={{ padding: '6px 0' }}>
            {filteredFiles.map((file) => {
              const isActive = file.id === activeFile.id;
              return (
                <button
                  key={file.id}
                  type="button"
                  className={`ag-file-row${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setSelectedId(file.id)}
                >
                  <SkillIcon name={file.path} size={15} isDark={isDark} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {file.path}
                  </span>
                  {file.status && (
                    <span className={`ag-git-flag${file.status === 'A' ? ' is-added' : ''}`}>
                      {file.status}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="ag-card-surface">
          <div className="ag-terminal-head">
            <strong style={{ color: 'var(--ag-text)' }}>{activeFile.path}</strong>
            <span>
              {activeFile.language} · {activeFile.sizeLabel} · {activeFile.updatedAt}
            </span>
          </div>
          <div className="ag-code-scroll">
            {lines.map((text, idx) => (
              <div key={idx} className="ag-code-line">
                <span className="ag-code-ln">{idx + 1}</span>
                <span>{renderHighlightedLine(text, activeFile.language)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
