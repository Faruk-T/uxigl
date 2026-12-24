import React from 'react';
import type {
  IsoFacility,
  IsoFacilityModule,
  IsoGameWindowState,
  IsoProcessLink,
} from '../domain/types';
import { IsoGameWindow } from './IsoGameWindow';

export interface IsoGameWindowHostProps {
  windows: readonly IsoGameWindowState[];
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  onFocus: (windowId: string) => void;
  onClose: (windowId: string) => void;
  onMinimize: (windowId: string) => void;
  onMaximize: (windowId: string) => void;
  onMove: (windowId: string, x: number, y: number) => void;
  onSelectModule: (windowId: string, moduleId: string) => void;
  onOpenFacility: (facility: IsoFacility) => void;
  onRemoveFacility: (facilityId: string) => void;
  renderModuleContent?: (
    facility: IsoFacility,
    activeModule: IsoFacilityModule,
  ) => React.ReactNode;
}

export const IsoGameWindowHost: React.FC<IsoGameWindowHostProps> = ({
  windows,
  facilities,
  links,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onMove,
  onSelectModule,
  onOpenFacility,
  onRemoveFacility,
  renderModuleContent,
}) => {
  const byId = new Map(facilities.map((f) => [f.id, f]));

  return (
    <div className="iso-window-host" aria-live="polite">
      {windows.map((win) => {
        const facility = byId.get(win.facilityId);
        if (!facility) return null;
        return (
          <IsoGameWindow
            key={win.id}
            win={win}
            facility={facility}
            allFacilities={facilities}
            links={links}
            onFocus={() => onFocus(win.id)}
            onClose={() => onClose(win.id)}
            onMinimize={() => onMinimize(win.id)}
            onMaximize={() => onMaximize(win.id)}
            onMove={(x, y) => onMove(win.id, x, y)}
            onSelectModule={(modId) => onSelectModule(win.id, modId)}
            onOpenConnected={onOpenFacility}
            onRemoveFacility={onRemoveFacility}
            renderModuleContent={renderModuleContent}
          />
        );
      })}
    </div>
  );
};
