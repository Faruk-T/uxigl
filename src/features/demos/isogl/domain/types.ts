import type React from 'react';

/**
 * ============================================================================
 * IsoGL — DOMAIN CONTRACTS (Zero-React, Pure DDD Core)
 * ============================================================================
 * Defines the domain aggregate (IsoBlueprint), entities (IsoFacility,
 * IsoProcessLink), and UI integration contracts so any industry or ERP
 * domain can be mounted onto the isometric WebGL engine without modifying
 * core engine code (Open/Closed & Dependency Inversion Principles).
 */

export type IsoFacilityStatus = 'active' | 'warning' | 'idle';

export type IsoLinkKind = 'pipeline' | 'workflow' | 'data' | 'power';

export type IsoFlowState = 'flowing' | 'paused' | 'alert';

export type IsoToolMode = 'select' | 'move' | 'connect' | 'build';

export type IsoSpriteKey =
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
  /** Short 1-2 word tab label */
  label: string;
  metrics: readonly IsoMetricBadge[];
  items: readonly IsoModuleItemRow[];
}

export interface IsoFacility {
  id: string;
  /** Short code shown in radar/tags, e.g. 'QC-01' */
  code: string;
  /** Concise 1-2 word facility name */
  label: string;
  spriteKey: IsoSpriteKey;
  grid: IsoGridCoord;
  status: IsoFacilityStatus;
  /** Single primary KPI displayed on map badge */
  kpi: string;
  /** Accent hex color for glow, badge, and window header */
  accent: string;
  /** Protected center emblem cannot be deleted */
  isNexus?: boolean;
  modules: readonly IsoFacilityModule[];
}

export interface IsoBuildTemplate {
  templateId: string;
  codePrefix: string;
  label: string;
  spriteKey: IsoSpriteKey;
  accent: string;
  defaultKpi: string;
  modules: readonly IsoFacilityModule[];
}

export interface IsoProcessLink {
  id: string;
  fromId: string;
  toId: string;
  kind: IsoLinkKind;
  /** Short 1-2 word flow label, e.g. 'Borulama' */
  label: string;
  flowState: IsoFlowState;
}

export interface IsoBlueprint {
  id: string;
  /** Short switcher label, e.g. 'Şantiye ERP' */
  shortLabel: string;
  /** Command title on login & HUD */
  title: string;
  /** Short operator role badge on login */
  roleLabel: string;
  gridRadius: number;
  defaultLinkKind: IsoLinkKind;
  facilities: readonly IsoFacility[];
  links: readonly IsoProcessLink[];
  buildCatalog: readonly IsoBuildTemplate[];
}

export interface IsoWorldSnapshot {
  blueprintId: string;
  facilities: IsoFacility[];
  links: IsoProcessLink[];
}

export interface IsoGameWindowState {
  id: string;
  facilityId: string;
  activeModuleId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
}

export interface IsoGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  onOpenThemeStudio?: () => void;
  /** Custom domain blueprint (DDD plug-and-play injection) */
  blueprint?: IsoBlueprint;
  /** Initial built-in blueprint ID when `blueprint` prop is omitted */
  initialBlueprintId?: string;
  /** Skip tactical login gate and enter the isometric map directly */
  skipLogin?: boolean;
  /** Optional custom renderer for a facility's game window body */
  renderModuleContent?: (
    facility: IsoFacility,
    activeModule: IsoFacilityModule,
  ) => React.ReactNode;
}
