import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type {
  IsoFacility,
  IsoFacilityModule,
  IsoProcessLink,
} from '../domain/types';
import { getConnectedFacilities } from '../domain/isoWorldRules';

export interface IsoFacilityWindowBodyProps {
  facility: IsoFacility;
  allFacilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  onOpenConnected: (facility: IsoFacility) => void;
  renderModuleContent?: (
    facility: IsoFacility,
    activeModule: IsoFacilityModule,
  ) => React.ReactNode;
}

/**
 * ============================================================================
 * IsoGL — CONCISE MODULE BODY (Rendered Inside OSGL FloatingWindows)
 * ============================================================================
 */
export const IsoFacilityWindowBody: React.FC<IsoFacilityWindowBodyProps> = ({
  facility,
  allFacilities,
  links,
  onOpenConnected,
  renderModuleContent,
}) => {
  const [activeModuleId, setActiveModuleId] = useState(
    () => facility.modules[0]?.id ?? 'default',
  );

  const activeModule =
    facility.modules.find((m) => m.id === activeModuleId) ??
    facility.modules[0];
  const connected = getConnectedFacilities(facility.id, allFacilities, links);

  return (
    <div
      className="iso-win-body"
      data-testid={`isogl-window-body-${facility.id}`}
    >
      {facility.modules.length > 1 && (
        <div className="iso-win-tabs" role="tablist">
          {facility.modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              role="tab"
              aria-selected={mod.id === activeModule?.id}
              className={`iso-win-tab ${mod.id === activeModule?.id ? 'is-active' : ''}`}
              onClick={() => setActiveModuleId(mod.id)}
            >
              {mod.label}
            </button>
          ))}
        </div>
      )}

      {activeModule && renderModuleContent ? (
        renderModuleContent(facility, activeModule)
      ) : activeModule ? (
        <>
          <div className="iso-kpi-strip">
            {activeModule.metrics.map((m) => (
              <div
                key={m.label}
                className={`iso-kpi-card is-${m.tone ?? 'neutral'}`}
              >
                <span className="iso-kpi-label">{m.label}</span>
                <strong className="iso-kpi-val">{m.value}</strong>
              </div>
            ))}
          </div>

          <div className="iso-row-list">
            {activeModule.items.map((item) => (
              <div key={item.id} className="iso-row-item">
                <div className="iso-row-top">
                  <span
                    className={`iso-led is-${item.status}`}
                    aria-hidden="true"
                  />
                  <span className="iso-row-title">{item.title}</span>
                  <span className="iso-row-meta">{item.meta}</span>
                </div>
                {typeof item.progress === 'number' && (
                  <div className="iso-bar-track">
                    <div
                      className="iso-bar-fill"
                      style={{
                        width: `${item.progress}%`,
                        backgroundColor: facility.accent,
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      ) : null}

      {connected.length > 0 && (
        <div className="iso-win-links">
          <span className="iso-win-links-label">Bağlı Hatlar</span>
          <div className="iso-win-links-list">
            {connected.map(({ link, target, direction }) => (
              <button
                key={link.id}
                type="button"
                className="iso-link-chip"
                onClick={() => onOpenConnected(target)}
              >
                <span>{direction === 'out' ? '→' : '←'}</span>
                <span>{target.label}</span>
                <span className="iso-link-tag">{link.label}</span>
                <ArrowRight size={11} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
