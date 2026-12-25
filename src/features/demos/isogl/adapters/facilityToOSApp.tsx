import React from 'react';
import { SlidersHorizontal } from 'lucide-react';
import type { OSWorkspaceApp } from '../../../osgl/types';
import type { IsoFacility } from '../domain/types';
import { getSpriteUrl } from '../engine/IsoTextureLoader';

export const ISOGL_SETTINGS_APP_ID = '__isogl-settings__';

export function createIsoSettingsOSApp(): OSWorkspaceApp {
  return {
    id: ISOGL_SETTINGS_APP_ID,
    label: 'Görünüm Ayarları',
    shortLabel: 'Ayarlar',
    googleIcon: 'settings',
    badge: 'SET',
    category: 'Sistem',
    gradient: 'transparent',
    defaultSize: { width: 420, height: 560 },
    iconNode: (
      <span
        aria-hidden="true"
        style={{
          width: 24,
          height: 24,
          borderRadius: 7,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(14, 165, 233, 0.14)',
          color: '#0284c7',
        }}
      >
        <SlidersHorizontal size={14} />
      </span>
    ),
  };
}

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
): OSWorkspaceApp[] {
  return facilities.map((facility) => {
    return {
      id: facility.id,
      label: facility.label,
      shortLabel: facility.code,
      googleIcon: 'domain',
      badge: facility.code,
      category: 'IsoGL',
      gradient: 'transparent',
      defaultSize: facility.osglAppId
        ? { width: 860, height: 580 }
        : { width: 440, height: 420 },
      iconNode: (
        <img
          src={getSpriteUrl(facility.spriteKey)}
          alt=""
          aria-hidden="true"
          width={40}
          height={40}
          style={{
            width: 40,
            height: 40,
            maxWidth: 'none',
            objectFit: 'contain',
            marginLeft: -10,
            marginTop: -10,
            filter: 'drop-shadow(0 6px 10px rgba(15, 23, 42, 0.24))',
            pointerEvents: 'none',
          }}
        />
      ),
    };
  });
}
