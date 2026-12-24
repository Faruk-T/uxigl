import React from 'react';
import { ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import type { IsoBlueprint } from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';

export interface IsoLoginGateProps {
  blueprints: readonly IsoBlueprint[];
  activeBlueprint: IsoBlueprint;
  onSelectBlueprint: (id: string) => void;
  onEnter: () => void;
}

/**
 * ============================================================================
 * IsoGL — TACTICAL GAME LOGIN GATE (Minimal Text)
 * ============================================================================
 */
export const IsoLoginGate: React.FC<IsoLoginGateProps> = ({
  blueprints,
  activeBlueprint,
  onSelectBlueprint,
  onEnter,
}) => {
  return (
    <div className="iso-login-backdrop" data-testid="isogl-login-gate">
      <div className="iso-login-card" role="dialog" aria-label="IsoGL Giriş">
        <div className="iso-login-emblem">
          <img
            src={getSpriteUrl(
              activeBlueprint.facilities[0]?.spriteKey ?? 'iso-dashboard',
            )}
            alt="IsoGL Çekirdek"
            width={88}
            height={88}
          />
        </div>

        <div className="iso-login-brand">
          <span className="iso-login-badge">
            <ShieldCheck size={13} aria-hidden="true" />
            WebGL İzometrik OS
          </span>
          <h1 className="iso-login-title">IsoGL</h1>
          <p className="iso-login-sub">{activeBlueprint.title}</p>
        </div>

        {blueprints.length > 1 && (
          <div className="iso-login-domains" role="radiogroup" aria-label="Alan Seçimi">
            {blueprints.map((bp) => {
              const selected = bp.id === activeBlueprint.id;
              return (
                <button
                  key={bp.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`iso-domain-pill ${selected ? 'is-active' : ''}`}
                  onClick={() => onSelectBlueprint(bp.id)}
                >
                  <Layers size={14} aria-hidden="true" />
                  <span>{bp.shortLabel}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="iso-login-meta">
          <span>{activeBlueprint.roleLabel}</span>
          <span className="iso-dot" aria-hidden="true" />
          <span>{activeBlueprint.facilities.length} Birim</span>
          <span className="iso-dot" aria-hidden="true" />
          <span>{activeBlueprint.links.length} Hat</span>
        </div>

        <button
          type="button"
          className="iso-login-enter"
          data-testid="isogl-enter-btn"
          onClick={onEnter}
        >
          <span>Komut Merkezine Gir</span>
          <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
