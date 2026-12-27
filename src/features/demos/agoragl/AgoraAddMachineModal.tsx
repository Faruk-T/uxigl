import React, { useState } from 'react';
import { X } from 'lucide-react';
import { GoogleIcon } from '../../../components/primitives';
import { OsLogo } from './OsLogo';
import {
  AGORA_APP_PRESETS,
  AGORA_MODEL_PRESETS,
  AGORA_OS_OPTIONS,
} from './agoraMachineOs';
import type { AgoraMachineOs } from './agoraTypes';

export interface AddMachinePayload {
  os: AgoraMachineOs;
  name: string;
  folder: string;
  model: string;
}

export interface AgoraAddMachineModalProps {
  open: boolean;
  isDark: boolean;
  isQualityMode: boolean;
  onClose: () => void;
  onAdd: (payload: AddMachinePayload) => void;
}

export const AgoraAddMachineModal: React.FC<AgoraAddMachineModalProps> = ({
  open,
  isDark,
  isQualityMode,
  onClose,
  onAdd,
}) => {
  const [selectedOs, setSelectedOs] = useState<AgoraMachineOs>('ubuntu');
  const [name, setName] = useState('');
  const [folder, setFolder] = useState<string>('Trunçgil');
  const [model, setModel] = useState<string>('claude-opus-5-6');

  if (!open) return null;

  const currentOsMeta =
    AGORA_OS_OPTIONS.find((item) => item.id === selectedOs) ?? AGORA_OS_OPTIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      os: selectedOs,
      name: name.trim() || currentOsMeta.defaultName,
      folder: folder.trim() || 'Trunçgil',
      model: model.trim() || 'claude-opus-5-6',
    });
    setName('');
    onClose();
  };

  return (
    <div
      className={`ag-modal-backdrop${isDark ? ' is-dark' : ''}`}
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`ag-modal${isDark ? ' is-dark' : ''}${isQualityMode ? ' is-quality' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Add Machine"
      >
        <div className="ag-modal-head">
          <div>
            <h2 className="ag-modal-title">Add Machine</h2>
            <p className="ag-modal-sub">
              Select a server OS and attach it to a Trunçgil 2026 workspace.
            </p>
          </div>
          <button
            type="button"
            className="ag-icon-btn"
            aria-label="Close modal"
            onClick={onClose}
          >
            <X size={15} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="ag-modal-body">
          <div className="ag-modal-field">
            <span className="ag-modal-label">Server OS</span>
            <div className="ag-os-grid" role="radiogroup" aria-label="Server OS">
              {AGORA_OS_OPTIONS.map((os) => {
                const isSelected = os.id === selectedOs;
                return (
                  <button
                    key={os.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`ag-os-card${isSelected ? ' is-selected' : ''}`}
                    onClick={() => setSelectedOs(os.id)}
                  >
                    <OsLogo os={os.id} size={26} />
                    <span className="ag-os-card-label">{os.label}</span>
                    <span className="ag-os-card-sub">{os.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="ag-modal-field">
            <span className="ag-modal-label">Machine Name</span>
            <input
              type="text"
              className="ag-modal-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={currentOsMeta.defaultName}
              aria-label="Machine Name"
            />
          </label>

          <div className="ag-modal-field">
            <span className="ag-modal-label">Workspace Folder</span>
            <div className="ag-preset-row">
              {AGORA_APP_PRESETS.map((app) => (
                <button
                  key={app}
                  type="button"
                  className={`ag-chip-btn${folder === app ? ' is-active' : ''}`}
                  onClick={() => setFolder(app)}
                >
                  {app}
                </button>
              ))}
            </div>
          </div>

          <label className="ag-modal-field">
            <span className="ag-modal-label">Agent Model</span>
            <select
              className="ag-modal-input"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              aria-label="Agent Model"
            >
              {AGORA_MODEL_PRESETS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </label>

          <div className="ag-modal-foot">
            <button type="button" className="ag-action-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="ag-primary-btn">
              <GoogleIcon name="add_circle" size={16} />
              <span>Add Machine</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
