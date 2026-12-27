import React, { useEffect, useMemo, useRef, useState } from 'react';
import { GoogleIcon } from '../../../components/primitives';
import { OsLogo } from './OsLogo';
import { AGORA_FOOTER_STATS } from './agoraData';
import type { AgoraMachineGroup } from './agoraTypes';

export interface AgoraSidebarProps {
  machines: readonly AgoraMachineGroup[];
  selectedAgentId: string;
  isOpenMobile: boolean;
  onSelectAgent: (agentId: string) => void;
  onCloseMobile: () => void;
  onOpenAddMachine: () => void;
}

export const AgoraSidebar: React.FC<AgoraSidebarProps> = ({
  machines,
  selectedAgentId,
  isOpenMobile,
  onSelectAgent,
  onCloseMobile,
  onOpenAddMachine,
}) => {
  const [query, setQuery] = useState('');
  const [collapsedMachines, setCollapsedMachines] = useState<Record<string, boolean>>({});
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({});
  const filterInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        filterInputRef.current?.focus();
        filterInputRef.current?.select();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredMachines = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return machines;

    return machines
      .map((machine) => ({
        ...machine,
        folders: machine.folders
          .map((folder) => ({
            ...folder,
            agents: folder.agents.filter((agent) =>
              `${agent.name} ${agent.model} ${folder.name} ${machine.name}`
                .toLowerCase()
                .includes(q),
            ),
          }))
          .filter((folder) => folder.agents.length > 0),
      }))
      .filter((machine) => machine.folders.length > 0);
  }, [machines, query]);

  const toggleMachine = (id: string) => {
    setCollapsedMachines((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFolder = (id: string) => {
    setCollapsedFolders((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div
        className={`ag-sidebar-backdrop${isOpenMobile ? ' is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        className={`ag-sidebar${isOpenMobile ? ' is-open' : ''}`}
        aria-label="Connected agents"
      >
        <div className="ag-sidebar-search-row">
          <div className="ag-search-wrap">
            <GoogleIcon name="filter_list" filled size={15} />
            <input
              ref={filterInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter agents"
              aria-label="Filter agents"
            />
            <span className="ag-kbd">⌘F</span>
          </div>
          <button
            type="button"
            className="ag-add-machine-btn"
            aria-label="Add machine"
            title="Add machine"
            onClick={onOpenAddMachine}
          >
            <GoogleIcon name="add" filled size={17} />
          </button>
        </div>

        <div className="ag-tree-scroll">
          {filteredMachines.map((machine) => {
            const isMachineCollapsed = Boolean(collapsedMachines[machine.id]);
            return (
              <div key={machine.id} className="ag-machine-group">
                <button
                  type="button"
                  className="ag-machine-btn"
                  aria-expanded={!isMachineCollapsed}
                  onClick={() => toggleMachine(machine.id)}
                >
                  {isMachineCollapsed ? (
                    <GoogleIcon name="chevron_right" filled size={15} />
                  ) : (
                    <GoogleIcon name="expand_more" filled size={15} />
                  )}
                  <OsLogo os={machine.os} size={16} />
                  <span>{machine.name}</span>
                  <span className="ag-count-pill">{machine.badgeCount}</span>
                </button>

                {!isMachineCollapsed && (
                  <div className="ag-machine-children">
                    {machine.folders.map((folder) => {
                      const isFolderCollapsed = Boolean(collapsedFolders[folder.id]);
                      return (
                        <div key={folder.id}>
                          <button
                            type="button"
                            className="ag-folder-btn"
                            aria-expanded={!isFolderCollapsed}
                            onClick={() => toggleFolder(folder.id)}
                          >
                            {isFolderCollapsed ? (
                              <GoogleIcon name="chevron_right" filled size={14} />
                            ) : (
                              <GoogleIcon name="expand_more" filled size={14} />
                            )}
                            {isFolderCollapsed ? (
                              <GoogleIcon name="folder" filled size={15} />
                            ) : (
                              <GoogleIcon name="folder_open" filled size={15} />
                            )}
                            <span>{folder.name}</span>
                          </button>

                          {!isFolderCollapsed && (
                            <div className="ag-folder-agents">
                              {folder.agents.map((agent) => {
                                const isActive = agent.id === selectedAgentId;
                                return (
                                  <button
                                    key={agent.id}
                                    type="button"
                                    className={`ag-agent-btn${isActive ? ' is-active' : ''}`}
                                    aria-current={isActive ? 'true' : undefined}
                                    onClick={() => {
                                      onSelectAgent(agent.id);
                                      onCloseMobile();
                                    }}
                                  >
                                    {isActive && (
                                      <span className="ag-agent-dot" aria-hidden="true" />
                                    )}
                                    <span
                                      style={{
                                        color: agent.accentColor,
                                        display: 'inline-flex',
                                        marginTop: 1,
                                        flexShrink: 0,
                                      }}
                                    >
                                      <GoogleIcon name="person" filled size={16} />
                                    </span>
                                    <div className="ag-agent-info">
                                      <div className="ag-agent-name-row">
                                        <span className="ag-agent-name">{agent.name}</span>
                                        {agent.isLeader && (
                                          <span className="ag-leader-pill">Leader</span>
                                        )}
                                      </div>
                                      <div className="ag-agent-model">{agent.model}</div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <footer className="ag-sidebar-footer">
          <GoogleIcon name="dns" filled size={14} />
          <span>
            {AGORA_FOOTER_STATS.machinesOnline} machines online ·{' '}
            {AGORA_FOOTER_STATS.working} working · {AGORA_FOOTER_STATS.unread} unread
          </span>
        </footer>
      </aside>
    </>
  );
};
