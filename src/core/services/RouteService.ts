/**
 * ============================================================================
 * uxiGL DESIGN SYSTEM — URL ROUTER & HISTORY SYNCHRONIZATION SERVICE (SRP)
 * ============================================================================
 * Provides deterministic, clean HTML5 History API URL routing for every
 * section, sub-menu, documentation topic, dashboard view, and playground
 * component without external router bloat.
 */

export type RouteMainSectionId =
  | 'landing'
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
  | 'docs-guide'
  | 'dashboard'
  | 'components-inputs'
  | 'components-surfaces'
  | 'components-feedback';

export interface ResolvedRouteState {
  sectionId: RouteMainSectionId;
  subItemId: string;
  path: string;
}

export const INPUT_COMPONENT_IDS = new Set([
  'button',
  'input',
  'switch',
  'checkbox',
  'slider',
]);

export const SURFACE_COMPONENT_IDS = new Set([
  'card',
  'segmented-control',
  'tabs-accordion',
  'sidebar',
  'modal-command',
  'page-templates',
  'calendar-clock',
]);

export const FEEDBACK_COMPONENT_IDS = new Set([
  'chips-badges',
  'progress-avatar',
  'tooltip-popover',
  'datatable-statcard',
  'filemangl-explorer',
]);

const DOCS_TOPIC_IDS = new Set([
  'getting-started',
  'form-controls',
  'surfaces-navigation',
  'data-feedback-webgl',
  'layout-shell',
  'page-templates',
  'theming-tokens',
  'cli-shortcuts',
  'osgl-workspace',
]);

export const DASHBOARD_VIEW_IDS = new Set([
  'overview',
  'analytics',
  'analytics-telemetry',
  'users',
  'products',
  'crm-orders',
  'forms',
  'sidebars',
  'sidebar-stacked',
  'sidebar-standard',
  'sidebar-mini',
  'sidebar-dual',
  'sidebar-drawer',
  'elements-overview',
  'sidebar-showcase',
  'reports',
  'messages',
  'calendar',
  'file-manager',
  'smart-cluster',
  'settings',
  'security',
  'page-login',
  'page-register',
  'page-pricing',
  'page-profile',
  'page-invoice',
  'page-kanban',
  'page-status',
  'page-settings',
]);

export class RouteService {
  /**
   * Returns the canonical URL pathname for any `(sectionId, subItemId)` pair.
   */
  public static buildPath(sectionId: string, subItemId?: string): string {
    switch (sectionId) {
      case 'landing':
        return '/';
      case 'demo-flow':
        return '/demos/flow-workspace';
      case 'demo-cargo':
        return '/demos/cargogl';
      case 'demo-synth':
        return '/demos/synthgl';
      case 'demo-macos':
        return '/demos/osgl';
      case 'demo-tessera':
        return '/demos/tessera';
      case 'demo-projectpro':
        return '/demos/projectpro';
      case 'demo-adlume':
        return '/demos/adlume';
      case 'demo-drivepro':
        return '/demos/drivepro';
      case 'demo-halden':
        return '/demos/halden';
      case 'demo-plusgap':
        return '/demos/plusgap';
      case 'demo-contentpro':
        return '/demos/contentpro';
      case 'demo-taskflow':
        return '/demos/taskflow';
      case 'demo-havendesk':
        return '/demos/havendesk';
      case 'demo-livacord':
        return '/demos/livacord';
      case 'demo-dwellio':
        return '/demos/dwellio';
      case 'demo-cloudsync':
        return '/demos/cloudsync';
      case 'demo-skillora':
        return '/demos/skillora';
      case 'demo-nuvesta':
        return '/demos/nuvesta';
      case 'docs-guide': {
        const sub =
          subItemId && DOCS_TOPIC_IDS.has(subItemId)
            ? subItemId
            : 'getting-started';
        return `/docs/${sub}`;
      }
      case 'dashboard': {
        const normalized = subItemId?.replace(/^dashboard\//, '');
        const sub =
          normalized && DASHBOARD_VIEW_IDS.has(normalized)
            ? normalized
            : 'overview';
        return `/dashboard/${sub}`;
      }
      case 'components-inputs': {
        const sub =
          subItemId && INPUT_COMPONENT_IDS.has(subItemId)
            ? subItemId
            : 'button';
        return `/components/inputs/${sub}`;
      }
      case 'components-surfaces': {
        const sub =
          subItemId && SURFACE_COMPONENT_IDS.has(subItemId)
            ? subItemId
            : 'card';
        return `/components/surfaces/${sub}`;
      }
      case 'components-feedback': {
        const sub =
          subItemId && FEEDBACK_COMPONENT_IDS.has(subItemId)
            ? subItemId
            : 'chips-badges';
        return `/components/feedback/${sub}`;
      }
      default:
        return '/dashboard/overview';
    }
  }

  /**
   * Returns the canonical URL pathname for a specific component catalog ID.
   */
  public static buildComponentPath(componentId: string): string {
    const sectionId = this.getSectionForComponent(componentId);
    return this.buildPath(sectionId, componentId);
  }

  /**
   * Determines which parent section owns a given component ID.
   */
  public static getSectionForComponent(
    componentId: string
  ): RouteMainSectionId {
    if (INPUT_COMPONENT_IDS.has(componentId)) return 'components-inputs';
    if (SURFACE_COMPONENT_IDS.has(componentId)) return 'components-surfaces';
    return 'components-feedback';
  }

  /**
   * Parses any browser `window.location.pathname` into a valid `ResolvedRouteState`.
   * Returns `null` if the pathname is empty or root `/` so caller can optionally
   * fall back to saved state before normalizing the URL.
   */
  public static parsePath(pathname: string): ResolvedRouteState | null {
    const clean = pathname.replace(/\/+$/, '').trim();
    if (!clean || clean === '') {
      return {
        sectionId: 'landing',
        subItemId: 'home',
        path: '/',
      };
    }

    const parts = clean.split('/').filter(Boolean);
    if (parts.length === 0) {
      return {
        sectionId: 'landing',
        subItemId: 'home',
        path: '/',
      };
    }

    const [first, second, third] = parts;

    if (first === 'home' || first === 'landing') {
      return {
        sectionId: 'landing',
        subItemId: 'home',
        path: '/',
      };
    }

    if (first === 'demos' || first === 'demo') {
      if (second === 'cargogl' || second === 'cargo' || second === 'shipflow') {
        return {
          sectionId: 'demo-cargo',
          subItemId: 'cargogl',
          path: '/demos/cargogl',
        };
      }
      if (second === 'synthgl' || second === 'synth' || second === 'flowai') {
        return {
          sectionId: 'demo-synth',
          subItemId: 'synthgl',
          path: '/demos/synthgl',
        };
      }
      if (second === 'osgl' || second === 'os' || second === 'macosgl' || second === 'macos' || second === 'eduos') {
        return {
          sectionId: 'demo-macos',
          subItemId: 'osgl',
          path: '/demos/osgl',
        };
      }
      if (second === 'adlume' || second === 'adlumegl') {
        return {
          sectionId: 'demo-adlume',
          subItemId: 'adlume',
          path: '/demos/adlume',
        };
      }
      if (second === 'drivepro' || second === 'driveprogl' || second === 'drive-pro') {
        return {
          sectionId: 'demo-drivepro',
          subItemId: 'drivepro',
          path: '/demos/drivepro',
        };
      }
      if (second === 'halden' || second === 'haldengl') {
        return {
          sectionId: 'demo-halden',
          subItemId: 'halden',
          path: '/demos/halden',
        };
      }
      if (second === 'skillora' || second === 'skilloragl') {
        return {
          sectionId: 'demo-skillora',
          subItemId: 'skillora',
          path: '/demos/skillora',
        };
      }
      if (second === 'nuvesta' || second === 'nuvestagl') {
        return {
          sectionId: 'demo-nuvesta',
          subItemId: 'nuvesta',
          path: '/demos/nuvesta',
        };
      }
      if (second === 'plusgap' || second === 'plusgapgl') {
        return {
          sectionId: 'demo-plusgap',
          subItemId: 'plusgap',
          path: '/demos/plusgap',
        };
      }
      if (second === 'contentpro' || second === 'contentprogl' || second === 'content-pro') {
        return {
          sectionId: 'demo-contentpro',
          subItemId: 'contentpro',
          path: '/demos/contentpro',
        };
      }
      if (second === 'taskflow' || second === 'taskflowgl' || second === 'task-flow') {
        return {
          sectionId: 'demo-taskflow',
          subItemId: 'taskflow',
          path: '/demos/taskflow',
        };
      }
      if (second === 'havendesk' || second === 'havendeskgl' || second === 'haven-desk') {
        return {
          sectionId: 'demo-havendesk',
          subItemId: 'havendesk',
          path: '/demos/havendesk',
        };
      }
      if (second === 'livacord' || second === 'livacordgl' || second === 'liva-cord') {
        return {
          sectionId: 'demo-livacord',
          subItemId: 'livacord',
          path: '/demos/livacord',
        };
      }
      if (second === 'dwellio' || second === 'dwelliogl') {
        return {
          sectionId: 'demo-dwellio',
          subItemId: 'dwellio',
          path: '/demos/dwellio',
        };
      }
      if (second === 'cloudsync' || second === 'cloudsyncgl' || second === 'cloud-sync') {
        return {
          sectionId: 'demo-cloudsync',
          subItemId: 'cloudsync',
          path: '/demos/cloudsync',
        };
      }
      if (second === 'projectpro' || second === 'projectprogl' || second === 'project-pro') {
        return {
          sectionId: 'demo-projectpro',
          subItemId: 'projectpro',
          path: '/demos/projectpro',
        };
      }
      if (second === 'tessera' || second === 'tesseragl' || second === 'your-work') {
        return {
          sectionId: 'demo-tessera',
          subItemId: 'tessera',
          path: '/demos/tessera',
        };
      }
      return {
        sectionId: 'demo-flow',
        subItemId: 'flow-workspace',
        path: '/demos/flow-workspace',
      };
    }

    // 1. /docs/:topic
    if (first === 'docs' || first === 'docs-guide') {
      const sub =
        second && DOCS_TOPIC_IDS.has(second) ? second : 'getting-started';
      return {
        sectionId: 'docs-guide',
        subItemId: sub,
        path: `/docs/${sub}`,
      };
    }

    // 2. /dashboard/:view
    if (first === 'dashboard') {
      const sub =
        second && DASHBOARD_VIEW_IDS.has(second) ? second : 'overview';
      return {
        sectionId: 'dashboard',
        subItemId: sub,
        path: `/dashboard/${sub}`,
      };
    }

    // 3. /components/:category/:componentId OR /components/:componentId
    if (first === 'components') {
      if (second === 'inputs') {
        const sub =
          third && INPUT_COMPONENT_IDS.has(third) ? third : 'button';
        return {
          sectionId: 'components-inputs',
          subItemId: sub,
          path: `/components/inputs/${sub}`,
        };
      }
      if (second === 'surfaces') {
        const sub =
          third && SURFACE_COMPONENT_IDS.has(third) ? second && third : 'card';
        return {
          sectionId: 'components-surfaces',
          subItemId: sub,
          path: `/components/surfaces/${sub}`,
        };
      }
      if (second === 'feedback') {
        const sub =
          third && FEEDBACK_COMPONENT_IDS.has(third) ? third : 'chips-badges';
        return {
          sectionId: 'components-feedback',
          subItemId: sub,
          path: `/components/feedback/${sub}`,
        };
      }

      // Shorthand: /components/button, /components/card, etc.
      if (second) {
        const sectionId = this.getSectionForComponent(second);
        const path = this.buildPath(sectionId, second);
        return {
          sectionId,
          subItemId: second,
          path,
        };
      }
    }

    return null;
  }

  /**
   * Alias for `parsePath` — parses a pathname into a `ResolvedRouteState`.
   */
  public static parseLocation(pathname: string): ResolvedRouteState | null {
    return this.parsePath(pathname);
  }

  /**
   * Standard SPA link click helper: allows Ctrl/Cmd/Shift/Middle click to open
   * in a new browser tab natively, while intercepting normal left-clicks for
   * instant SPA navigation.
   */
  public static isModifiedClick(
    e: React.MouseEvent<HTMLAnchorElement>
  ): boolean {
    return (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    );
  }
}
