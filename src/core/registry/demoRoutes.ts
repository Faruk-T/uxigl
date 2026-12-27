/**
 * ============================================================================
 * uxiGL — CENTRALIZED DEMO ROUTE METADATA (Zero-React Core Registry)
 * ============================================================================
 * Pure metadata table shared by RouteService, demoRegistry (lazy loaders),
 * and showcase navigation so adding a new demo never requires editing
 * switch/if-else chains across multiple core files.
 */

export type DemoSectionId =
  | 'demo-flow'
  | 'demo-cargo'
  | 'demo-synth'
  | 'demo-macos'
  | 'demo-tessera'
  | 'demo-projectpro'
  | 'demo-adlume'
  | 'demo-drivepro'
  | 'demo-halden'
  | 'demo-plusgap'
  | 'demo-contentpro'
  | 'demo-taskflow'
  | 'demo-havendesk'
  | 'demo-livacord'
  | 'demo-dwellio'
  | 'demo-cloudsync'
  | 'demo-skillora'
  | 'demo-nuvesta'
  | 'demo-isogl'
  | 'demo-agora'
  | 'demo-verdantgl';

export interface DemoRouteEntry {
  id: string;
  sectionId: DemoSectionId;
  subItemId: string;
  path: string;
  aliases: readonly string[];
}

export const DEMO_ROUTE_ENTRIES: readonly DemoRouteEntry[] = [
  {
    id: 'flow',
    sectionId: 'demo-flow',
    subItemId: 'flow-workspace',
    path: '/demos/flow-workspace',
    aliases: ['flow-workspace', 'flow', 'flowgl'],
  },
  {
    id: 'cargo',
    sectionId: 'demo-cargo',
    subItemId: 'cargogl',
    path: '/demos/cargogl',
    aliases: ['cargogl', 'cargo', 'shipflow'],
  },
  {
    id: 'synth',
    sectionId: 'demo-synth',
    subItemId: 'synthgl',
    path: '/demos/synthgl',
    aliases: ['synthgl', 'synth', 'flowai'],
  },
  {
    id: 'osgl',
    sectionId: 'demo-macos',
    subItemId: 'osgl',
    path: '/demos/osgl',
    aliases: ['osgl', 'os', 'macosgl', 'macos', 'eduos'],
  },
  {
    id: 'tessera',
    sectionId: 'demo-tessera',
    subItemId: 'tessera',
    path: '/demos/tessera',
    aliases: ['tessera', 'tesseragl', 'your-work'],
  },
  {
    id: 'projectpro',
    sectionId: 'demo-projectpro',
    subItemId: 'projectpro',
    path: '/demos/projectpro',
    aliases: ['projectpro', 'projectprogl', 'project-pro'],
  },
  {
    id: 'adlume',
    sectionId: 'demo-adlume',
    subItemId: 'adlume',
    path: '/demos/adlume',
    aliases: ['adlume', 'adlumegl'],
  },
  {
    id: 'drivepro',
    sectionId: 'demo-drivepro',
    subItemId: 'drivepro',
    path: '/demos/drivepro',
    aliases: ['drivepro', 'driveprogl', 'drive-pro'],
  },
  {
    id: 'halden',
    sectionId: 'demo-halden',
    subItemId: 'halden',
    path: '/demos/halden',
    aliases: ['halden', 'haldengl'],
  },
  {
    id: 'plusgap',
    sectionId: 'demo-plusgap',
    subItemId: 'plusgap',
    path: '/demos/plusgap',
    aliases: ['plusgap', 'plusgapgl'],
  },
  {
    id: 'contentpro',
    sectionId: 'demo-contentpro',
    subItemId: 'contentpro',
    path: '/demos/contentpro',
    aliases: ['contentpro', 'contentprogl', 'content-pro'],
  },
  {
    id: 'taskflow',
    sectionId: 'demo-taskflow',
    subItemId: 'taskflow',
    path: '/demos/taskflow',
    aliases: ['taskflow', 'taskflowgl', 'task-flow'],
  },
  {
    id: 'havendesk',
    sectionId: 'demo-havendesk',
    subItemId: 'havendesk',
    path: '/demos/havendesk',
    aliases: ['havendesk', 'havendeskgl', 'haven-desk'],
  },
  {
    id: 'livacord',
    sectionId: 'demo-livacord',
    subItemId: 'livacord',
    path: '/demos/livacord',
    aliases: ['livacord', 'livacordgl', 'liva-cord'],
  },
  {
    id: 'dwellio',
    sectionId: 'demo-dwellio',
    subItemId: 'dwellio',
    path: '/demos/dwellio',
    aliases: ['dwellio', 'dwelliogl'],
  },
  {
    id: 'cloudsync',
    sectionId: 'demo-cloudsync',
    subItemId: 'cloudsync',
    path: '/demos/cloudsync',
    aliases: ['cloudsync', 'cloudsyncgl', 'cloud-sync'],
  },
  {
    id: 'skillora',
    sectionId: 'demo-skillora',
    subItemId: 'skillora',
    path: '/demos/skillora',
    aliases: ['skillora', 'skilloragl'],
  },
  {
    id: 'nuvesta',
    sectionId: 'demo-nuvesta',
    subItemId: 'nuvesta',
    path: '/demos/nuvesta',
    aliases: ['nuvesta', 'nuvestagl'],
  },
  {
    id: 'isogl',
    sectionId: 'demo-isogl',
    subItemId: 'isogl',
    path: '/demos/isogl',
    aliases: ['isogl', 'iso', 'isometric'],
  },
  {
    id: 'agentman',
    sectionId: 'demo-agora',
    subItemId: 'agentman',
    path: '/demos/agentman',
    aliases: ['agentman', 'agent-man', 'agoragl', 'agora', 'agent-mesh'],
  },
  {
    id: 'verdantgl',
    sectionId: 'demo-verdantgl',
    subItemId: 'verdantgl',
    path: '/demos/verdantgl',
    aliases: ['verdantgl', 'verdant', 'verdant-clinic', 'yarrow'],
  },
];

const BY_SECTION = new Map<string, DemoRouteEntry>(
  DEMO_ROUTE_ENTRIES.map((entry) => [entry.sectionId, entry]),
);

const BY_ALIAS = new Map<string, DemoRouteEntry>();
for (const entry of DEMO_ROUTE_ENTRIES) {
  for (const alias of entry.aliases) {
    BY_ALIAS.set(alias, entry);
  }
}

export function findDemoRouteBySection(
  sectionId: string,
): DemoRouteEntry | undefined {
  return BY_SECTION.get(sectionId);
}

export function findDemoRouteByAlias(
  slug?: string,
): DemoRouteEntry | undefined {
  if (!slug) return undefined;
  return BY_ALIAS.get(slug.toLowerCase());
}
