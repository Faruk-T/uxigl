import React from 'react';
import { Trash2 } from 'lucide-react';
import type { OSWorkspaceApp } from '../../../osgl/types';
import { canRemoveFacility } from '../domain/isoWorldRules';
import type { IsoFacility } from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';

/**
 * ============================================================================
 * IsoGL -> OSGL ADAPTER (SOLID Dependency Inversion & DRY)
 * ============================================================================
 * Adapts domain `IsoFacility` entities into `OSWorkspaceApp` descriptors so
 * IsoGL directly reuses OSGL's FloatingWindows, snap guides, 8-way resize,
 * TrafficLights, and MobileActiveSheet without duplicating window chrome.
 */
export function adaptFacilitiesToOSApps(
  facilities: readonly IsoFacility[],
  onRemoveFacility: (facilityId: string) => void,
): OSWorkspaceApp[] {
  return facilities.map((facility) => {
    const removable = canRemoveFacility(facility);
    return {
      id: facility.id,
      label: facility.label,
      shortLabel: facility.code,
      googleIcon: 'domain',
      badge: facility.code,
      category: 'IsoGL',
      gradient: `linear-gradient(135deg, ${facility.accent}, color-mix(in srgb, ${facility.accent} 70%, #0f172a))`,
      defaultSize: facility.osglAppId
        ? { width: 860, height: 580 }
        : { width: 440, height: 420 },
      iconNode: (
        <img
          src={getSpriteUrl(facility.spriteKey)}
          alt=""
          aria-hidden="true"
          width={22}
          height={22}
          style={{ objectFit: 'contain' }}
        />
      ),
      headerActions: removable ? (
        <button
          type="button"
          className="iso-win-remove-btn"
          onClick={(e) => {
            e.stopPropagation();
            onRemoveFacility(facility.id);
          }}
          aria-label="Birim Kaldır"
          title="Birim Kaldır"
        >
          <Trash2 size={13} aria-hidden="true" />
        </button>
      ) : undefined,
    };
  });
}
