import type React from 'react';

/**
 * ============================================================================
 * IsoGL — DOMAIN CONTRACTS (Zero-React, Pure DDD Core)
 * ============================================================================
 * Supports both the flagship Isometric OSGL (uxiGL real modules) and custom
 * plug-and-play DDD Blueprints, with variable 1x1 / 2x2 / 3x3 grid footprints.
 */

export type IsoFacilityStatus = 'active' | 'warning' | 'idle';

export type IsoLinkKind = 'pipeline' | 'workflow' | 'data' | 'power';

export type IsoFlowState = 'flowing' | 'paused' | 'alert';

export type IsoToolMode = 'select' | 'move' | 'connect' | 'build';

export type IsoLabelVisibility = 'hover' | 'always' | 'hidden';

export type IsoLinkVisibility = 'all' | 'hover' | 'selected' | 'hidden';

export type IsoGridSpan = 1 | 2 | 3;

export type IsoSpriteKey =
  | 'iso-uxigl-logo'
  | 'iso-dashboard'
  | 'iso-analytics'
  | 'iso-sheetgl'
  | 'iso-filemangl'
  | 'iso-calendar'
  | 'iso-messages'
  | 'iso-forms'
  | 'iso-components'
  | 'iso-users'
  | 'iso-commerce'
  | 'iso-kanban'
  | 'iso-reports'
  | 'nexus-core'
  | 'factory-workshop'
  | 'welding-qc'
  | 'piping-water'
  | 'warehouse-depot'
  | 'power-plant'
  | 'school-campus'
  | 'finance-admin'
  | 'library-lms'
  | 'security-gate';

export interface IsoGridCoord {
  gx: number;
  gy: number;
}

export interface IsoMetricBadge {
  label: string;
  value: string;
  tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
}

export interface IsoModuleItemRow {
  id: string;
  title: string;
  meta: string;
  progress?: number;
  status: IsoFacilityStatus;
}

export interface IsoFacilityModule {
  id: string;
  label: string;
  metrics: readonly IsoMetricBadge[];
  items: readonly IsoModuleItemRow[];
}

export interface IsoBrandLogoConfig {
  /** Application / brand name shown on the hub, login page, and HUD (default: 'uxiGL'). */
  name?: string;
  /** Optional subtitle shown on the isometric login page (defaults to active blueprint title). */
  subtitle?: string;
  /** Custom 3D isometric transparent PNG URL for the app logo (defaults to '/demos/isogl/sprites/iso-uxigl-logo.png'). */
  src?: string;
  /** Built-in isometric sprite key fallback (default: 'iso-uxigl-logo'). */
  spriteKey?: IsoSpriteKey;
}

export interface IsoFacility {
  id: string;
  code: string;
  label: string;
  spriteKey: IsoSpriteKey;
  /** Optional custom image URL overriding `spriteKey` (used for custom brand logos or external sprites). */
  spriteSrc?: string;
  grid: IsoGridCoord;
  /** Isometric tile footprint: 1 (1x1), 2 (2x2), or 3 (3x3). Defaults to 1. */
  span?: IsoGridSpan;
  /** Optional real uxiGL / OSGL module id (e.g. 'overview', 'datatable-statcard', 'calendar') */
  osglAppId?: string;
  status: IsoFacilityStatus;
  kpi: string;
  accent: string;
  isNexus?: boolean;
  modules: readonly IsoFacilityModule[];
}

export interface IsoBuildTemplate {
  templateId: string;
  codePrefix: string;
  label: string;
  spriteKey: IsoSpriteKey;
  osglAppId?: string;
  defaultSpan?: IsoGridSpan;
  accent: string;
  defaultKpi: string;
  modules: readonly IsoFacilityModule[];
}

export interface IsoProcessLink {
  id: string;
  fromId: string;
  toId: string;
  kind: IsoLinkKind;
  label: string;
  flowState: IsoFlowState;
  /** Optional intermediate grid waypoints for custom isometric routing. */
  waypoints?: readonly IsoGridCoord[];
}

export interface IsoBlueprint {
  id: string;
  shortLabel: string;
  title: string;
  roleLabel: string;
  gridRadius: number;
  defaultLinkKind: IsoLinkKind;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  buildCatalog: readonly IsoBuildTemplate[];
}

export interface IsoWorldSnapshot {
  blueprintId: string;
  gridRadius: number;
  facilities: IsoFacility[];
  links: IsoProcessLink[];
}

export interface IsoGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  onOpenThemeStudio?: () => void;
  blueprint?: IsoBlueprint;
  initialBlueprintId?: string;
  /** Central 3D isometric application logo configuration (defaults to uxiGL 3D isometric logo). */
  brandLogo?: IsoBrandLogoConfig;
  skipLogin?: boolean;
  /** Controls facility pill label visibility: 'hover' (default), 'always', or 'hidden'. */
  defaultLabelVisibility?: IsoLabelVisibility;
  renderModuleContent?: (
    facility: IsoFacility,
    activeModule: IsoFacilityModule,
  ) => React.ReactNode;
}
