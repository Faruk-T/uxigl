import React, { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { CloudSyncModalKind } from '../types';

interface CloudSyncModalProps {
  modal: CloudSyncModalKind | null;
  onClose: () => void;
}

export const CloudSyncModal: React.FC<CloudSyncModalProps> = ({ modal, onClose }) => {
  const [workspaceCreated, setWorkspaceCreated] = useState(false);

  useEffect(() => {
    setWorkspaceCreated(false);
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  if (!modal) return null;

  const title =
    modal.type === 'trial'
      ? 'Start Your Free CloudSync Workspace'
      : modal.type === 'video'
      ? 'CloudSync 2-Minute Product Walkthrough'
      : modal.feature.title;

  const description =
    modal.type === 'trial'
      ? 'Get 50 GB of encrypted team storage, real-time sync, and unlimited version history — no credit card required.'
      : modal.type === 'video'
      ? 'See how 50,000+ modern teams sync multi-gigabyte design files, collaborate in real time, and enforce SSO security.'
      : modal.feature.details;

  return (
    <div
      className="cs-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cs-modal-title"
      onClick={onClose}
    >
      <div className="cs-modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            marginBottom: 12,
          }}
        >
          <h3 id="cs-modal-title" style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>
            {title}
          </h3>
          <button
            type="button"
            className="cs-icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <p className="cs-section-subtitle" style={{ marginBottom: 22 }}>
          {description}
        </p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="cs-btn-secondary" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="cs-btn-primary"
            onClick={() => setWorkspaceCreated(true)}
          >
            <CheckCircle2 size={15} aria-hidden="true" />
            <span>
              {workspaceCreated ? 'Workspace Ready' : 'Launch CloudSync Free'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
