import React, { useEffect, useMemo, useState } from 'react';
import {
  Sun,
  Moon,
  Palette,
  Layers,
  LayoutDashboard,
  BookOpen,
  Sliders,
  Box,
  Rocket,
  Sparkles,
  Home,
  TrendingUp,
  Users,
  Package,
  ShoppingBag,
  FileText,
  BarChart2,
  MessageSquare,
  Calendar,
  FolderOpen,
  Settings,
  Shield,
  HelpCircle,
  Layout,
  PanelLeft,
  PanelLeftClose,
  PanelLeftOpen,
  Check,
  Menu,
} from 'lucide-react';
import { GithubIcon } from './components/brand/GithubIcon';
import { useTheme } from './providers/ThemeProvider';
import { useToast } from './providers/ToastProvider';
import { useKeyboardShortcut } from './hooks/useKeyboardShortcut';
import { defaultThemeStorageAdapter } from './core/services/StorageService';
import {
  RouteService,
  DASHBOARD_VIEW_IDS,
  INPUT_COMPONENT_IDS,
  SURFACE_COMPONENT_IDS,
  FEEDBACK_COMPONENT_IDS,
} from './core/services/RouteService';
import {
  CommandPalette,
  type CommandActionItem,
  Sidebar,
  TopHeader,
  WebGLAuroraCanvas,
} from './components/composites';
import { GoogleIcon } from './components/primitives';
import type {
  BreadcrumbItem,
  SidebarNavGroup,
  SidebarVariant,
} from './core/contracts/NavigationContract';
import type { ConcreteWorkspaceShellId } from './core/contracts/ThemeContract';
import { normalizeConcreteShellId } from './core/tokens/workspaceShellPresets';
import { COMPONENT_CATALOG } from './features/catalog/componentCatalog';
import { InteractivePlayground } from './features/playground/InteractivePlayground';
import {
  AppleGoogleAppShowcase,
  type DashboardSubView,
} from './features/showcase/AppleGoogleAppShowcase';
import { AnalyticsDashboardView } from './features/showcase/AnalyticsDashboardView';
import {
  ArchitectureDocsView,
  type DocsTopicId,
} from './features/docs/ArchitectureDocsView';
import { ThemeStudioDrawer } from './features/theme-studio/ThemeStudioDrawer';
import { UXILandingPage } from './features/landing/UXILandingPage';
import { FlowWorkspaceDemo } from './features/demos/FlowWorkspaceDemo';
import { CargoGLDemo } from './features/demos/CargoGLDemo';
import { SynthGLDemo } from './features/demos/SynthGLDemo';
import { OSGLDemo } from './features/demos/OSGLDemo';
import { TesseraGLDemo } from './features/demos/TesseraGLDemo';
import { ProjectProGLDemo } from './features/demos/ProjectProGLDemo';
import { AdlumeGLDemo } from './features/demos/AdlumeGLDemo';
import { DriveProGLDemo } from './features/demos/DriveProGLDemo';
import { HaldenGLDemo } from './features/demos/HaldenGLDemo';
import { PlusgapGLDemo } from './features/demos/PlusgapGLDemo';
import { ContentProGLDemo } from './features/demos/ContentProGLDemo';
import { TaskFlowGLDemo } from './features/demos/TaskFlowGLDemo';
import { HavenDeskGLDemo } from './features/demos/HavenDeskGLDemo';
import { LivaCordGLDemo } from './features/demos/LivaCordGLDemo';
import { DwellioGLDemo } from './features/demos/DwellioGLDemo';
import { CloudSyncGLDemo } from './features/demos/CloudSyncGLDemo';
import { SkilloraGLDemo } from './features/demos/SkilloraGLDemo';
import { NuvestaGLDemo } from './features/demos/NuvestaGLDemo';

export type MainSectionId =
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

const SHELL_TO_SECTION: Record<
  ConcreteWorkspaceShellId,
  { sectionId: MainSectionId; subItemId: string }
> = {
  osgl: { sectionId: 'demo-macos', subItemId: 'overview' },
  enterprisegl: { sectionId: 'dashboard', subItemId: 'overview' },
  flowgl: { sectionId: 'demo-flow', subItemId: 'overview' },
  tesseragl: { sectionId: 'demo-tessera', subItemId: 'overview' },
  cargogl: { sectionId: 'demo-cargo', subItemId: 'overview' },
  synthgl: { sectionId: 'demo-synth', subItemId: 'overview' },
  projectprogl: { sectionId: 'demo-projectpro', subItemId: 'overview' },
  adlumegl: { sectionId: 'demo-adlume', subItemId: 'overview' },
  driveprogl: { sectionId: 'demo-drivepro', subItemId: 'overview' },
  haldengl: { sectionId: 'demo-halden', subItemId: 'overview' },
  plusgapgl: { sectionId: 'demo-plusgap', subItemId: 'overview' },
  contentprogl: { sectionId: 'demo-contentpro', subItemId: 'overview' },
  taskflowgl: { sectionId: 'demo-taskflow', subItemId: 'overview' },
  havendeskgl: { sectionId: 'demo-havendesk', subItemId: 'overview' },
};

export const App: React.FC = () => {
  const {
    preferences,
    resolvedMode,
    availablePalettes,
    toggleMode,
    setSeedPalette,
  } = useTheme();
  const { notify } = useToast();

  // Classic Hierarchical Sidebar Navigation State (URL Route -> localStorage -> Default)
  const [activeSectionId, setActiveSectionId] = useState<MainSectionId>(() => {
    const parsedFromUrl = RouteService.parsePath(window.location.pathname);
    if (parsedFromUrl) return parsedFromUrl.sectionId;
    const saved = defaultThemeStorageAdapter.loadNavState();
    return (saved?.activeSectionId as MainSectionId) || 'dashboard';
  });
  const [activeSubItemId, setActiveSubItemId] = useState<string>(() => {
    const parsedFromUrl = RouteService.parsePath(window.location.pathname);
    if (parsedFromUrl) return parsedFromUrl.subItemId;
    const saved = defaultThemeStorageAdapter.loadNavState();
    return saved?.activeSubItemId || 'overview';
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    const saved = defaultThemeStorageAdapter.loadNavState();
    return Boolean(saved?.sidebarCollapsed);
  });
  const [sidebarVariant, setSidebarVariant] = useState<SidebarVariant>(() => {
    if (preferences.sidebarVariant) return preferences.sidebarVariant;
    const saved = defaultThemeStorageAdapter.loadNavState();
    return (saved?.sidebarVariant as SidebarVariant) || 'stacked-vertical';
  });
  const [sidebarAccent, setSidebarAccent] = useState<string>(() => {
    const saved = defaultThemeStorageAdapter.loadNavState();
    return saved?.sidebarAccent || '#F59E0B';
  });
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [themeDrawerOpen, setThemeDrawerOpen] = useState(false);

  // Sync sidebarVariant from ThemeProvider preferences (e.g. when workspaceShell preset changes)
  useEffect(() => {
    if (!preferences.sidebarVariant) return;
    setSidebarVariant(preferences.sidebarVariant);
    if (preferences.sidebarVariant === 'mini-rail') setSidebarCollapsed(true);
    if (preferences.sidebarVariant === 'standard') setSidebarCollapsed(false);
  }, [preferences.sidebarVariant]);

  // Activate selected workspaceShell template across the app when changed in Theme Studio / OS Tema Stüdyosu
  useEffect(() => {
    const activateShellTemplate = (shell?: string) => {
      if (!shell || shell === 'auto') return;
      const concreteId = normalizeConcreteShellId(
        shell as ConcreteWorkspaceShellId,
        'enterprisegl'
      );
      const target = SHELL_TO_SECTION[concreteId];
      if (!target) return;
      setActiveSectionId(target.sectionId);
      setActiveSubItemId(target.subItemId);
    };

    const onShellActivate = (e: Event) => {
      const custom = e as CustomEvent<{ shell?: string }>;
      activateShellTemplate(custom.detail?.shell);
    };

    window.addEventListener('uxu:workspace-shell-activate', onShellActivate);
    return () =>
      window.removeEventListener('uxu:workspace-shell-activate', onShellActivate);
  }, []);

  // Listen to sidebar variant changes triggered from demo or header
  useEffect(() => {
    const onVariantChange = (e: Event) => {
      const custom = e as CustomEvent<{
        variant?: SidebarVariant;
        accentColor?: string;
      }>;
      if (custom.detail?.variant) {
        setSidebarVariant(custom.detail.variant);
      }
      if (custom.detail?.accentColor) {
        setSidebarAccent(custom.detail.accentColor);
      }
    };
    window.addEventListener('uxu:sidebar-variant-change', onVariantChange);
    return () =>
      window.removeEventListener('uxu:sidebar-variant-change', onVariantChange);
  }, []);

  const activeRoutePath = useMemo(
    () => RouteService.buildPath(activeSectionId, activeSubItemId),
    [activeSectionId, activeSubItemId]
  );

  // Sync URL address bar (pushState / replaceState) & localStorage whenever active route changes
  useEffect(() => {
    defaultThemeStorageAdapter.saveNavState({
      activeSectionId,
      activeSubItemId,
      sidebarCollapsed,
      sidebarVariant,
      sidebarAccent,
    });

    if (window.location.pathname !== activeRoutePath) {
      if (window.location.pathname === '' && activeRoutePath === '/') {
        window.history.replaceState(
          { sectionId: activeSectionId, subItemId: activeSubItemId },
          '',
          activeRoutePath
        );
      } else {
        window.history.pushState(
          { sectionId: activeSectionId, subItemId: activeSubItemId },
          '',
          activeRoutePath
        );
      }
    }
  }, [activeSectionId, activeSubItemId, sidebarCollapsed, sidebarVariant, sidebarAccent, activeRoutePath]);

  // Listen to browser Back / Forward buttons (popstate)
  useEffect(() => {
    const onPopState = () => {
      const parsed = RouteService.parsePath(window.location.pathname);
      if (parsed) {
        setActiveSectionId(parsed.sectionId);
        setActiveSubItemId(parsed.subItemId);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Global Cmd/Ctrl + K shortcut for Spotlight Command Palette
  useKeyboardShortcut(
    'k',
    () => {
      setCmdPaletteOpen((prev) => !prev);
    },
    { metaOrCtrl: true }
  );

  // Hierarchical Sidebar Menu Configuration (Metis Admin Template Structure + uxiGL Ecosystem)
  const sidebarGroups = useMemo<SidebarNavGroup[]>(
    () => [
      {
        id: 'grp-dashboard',
        title: 'DASHBOARD & REPORTS',
        railLabel: 'DASH',
        icon: <GoogleIcon name="dashboard" size={18} />,
        items: [
          {
            id: 'overview',
            label: 'Dashboard',
            href: '/dashboard/overview',
            icon: <GoogleIcon name="dashboard" size={16} />,
          },
          {
            id: 'analytics',
            label: 'Analytics',
            href: '/dashboard/analytics',
            icon: <GoogleIcon name="trending_up" size={16} />,
            badge: 'Live',
            badgeTone: 'info',
          },
          {
            id: 'analytics-telemetry',
            label: 'Analytics & Telemetry',
            href: '/dashboard/analytics-telemetry',
            icon: <GoogleIcon name="monitoring" size={16} />,
            badge: 'SheetGL',
            badgeTone: 'primary',
          },
          {
            id: 'reports',
            label: 'Reports',
            href: '/dashboard/reports',
            icon: <GoogleIcon name="bar_chart" size={16} />,
            badge: 'Metric',
            badgeTone: 'primary',
          },
        ],
      },
      {
        id: 'grp-crm',
        title: 'COMMERCE & CRM',
        railLabel: 'CRM',
        icon: <GoogleIcon name="shopping_bag" size={18} />,
        items: [
          {
            id: 'users',
            label: 'Users',
            href: '/dashboard/users',
            icon: <GoogleIcon name="group" size={16} />,
          },
          {
            id: 'products',
            label: 'Products',
            href: '/dashboard/products',
            icon: <GoogleIcon name="inventory_2" size={16} />,
          },
          {
            id: 'crm-orders',
            label: 'Orders',
            href: '/dashboard/crm-orders',
            icon: <GoogleIcon name="shopping_bag" size={16} />,
            badge: 'SheetGL',
            badgeTone: 'primary',
          },
        ],
      },
      {
        id: 'grp-forms',
        title: 'FORM CONTROLS',
        railLabel: 'FORM',
        icon: <GoogleIcon name="description" size={18} />,
        items: [
          {
            id: 'forms',
            label: 'Forms',
            href: '/dashboard/forms',
            icon: <GoogleIcon name="description" size={16} />,
            badge: 'Studio',
            badgeTone: 'success',
          },
          {
            id: 'input',
            label: 'Inputs',
            href: '/components/inputs/input',
            icon: <GoogleIcon name="edit_note" size={16} />,
          },
          {
            id: 'switch',
            label: 'Switches',
            href: '/components/inputs/switch',
            icon: <GoogleIcon name="toggle_on" size={16} />,
          },
          {
            id: 'checkbox',
            label: 'Checkboxes',
            href: '/components/inputs/checkbox',
            icon: <GoogleIcon name="check_box" size={16} />,
          },
          {
            id: 'slider',
            label: 'Sliders',
            href: '/components/inputs/slider',
            icon: <GoogleIcon name="tune" size={16} />,
          },
          {
            id: 'button',
            label: 'Buttons',
            href: '/components/inputs/button',
            icon: <GoogleIcon name="smart_button" size={16} />,
          },
        ],
      },
      {
        id: 'grp-elements',
        title: 'UI COMPONENTS',
        railLabel: 'UI',
        icon: <GoogleIcon name="category" size={18} />,
        items: [
          {
            id: 'elements-overview',
            label: 'Overview',
            href: '/dashboard/elements-overview',
            icon: <GoogleIcon name="category" size={16} />,
            badge: 'Catalog',
            badgeTone: 'primary',
          },
          {
            id: 'card',
            label: 'Cards',
            href: '/components/surfaces/card',
            icon: <GoogleIcon name="layers" size={16} />,
          },
          {
            id: 'chips-badges',
            label: 'Badges',
            href: '/components/feedback/chips-badges',
            icon: <GoogleIcon name="verified" size={16} />,
          },
          {
            id: 'modal-command',
            label: 'Modals',
            href: '/components/surfaces/modal-command',
            icon: <GoogleIcon name="chat" size={16} />,
          },
          {
            id: 'segmented-control',
            label: 'Segmented',
            href: '/components/surfaces/segmented-control',
            icon: <GoogleIcon name="view_week" size={16} />,
          },
          {
            id: 'tabs-accordion',
            label: 'Tabs',
            href: '/components/surfaces/tabs-accordion',
            icon: <GoogleIcon name="tab" size={16} />,
          },
          {
            id: 'progress-avatar',
            label: 'Avatars',
            href: '/components/feedback/progress-avatar',
            icon: <GoogleIcon name="account_circle" size={16} />,
          },
          {
            id: 'datatable-statcard',
            label: 'SheetGL',
            href: '/components/feedback/datatable-statcard',
            icon: <GoogleIcon name="table_chart" size={16} />,
            badge: 'Grid',
            badgeTone: 'primary',
          },
          {
            id: 'filemangl-explorer',
            label: 'FileManGL',
            href: '/components/feedback/filemangl-explorer',
            icon: <GoogleIcon name="folder_open" size={16} />,
            badge: 'VFS',
            badgeTone: 'info',
          },
          {
            id: 'calendar-clock',
            label: 'Calendar & Clock',
            href: '/components/surfaces/calendar-clock',
            icon: <GoogleIcon name="calendar_month" size={16} />,
            badge: 'D&D',
            badgeTone: 'success',
          },
        ],
      },
      {
        id: 'grp-sidebars',
        title: 'SIDEBAR TYPES',
        railLabel: 'SIDE',
        icon: <GoogleIcon name="dock_to_left" size={18} />,
        items: [
          {
            id: 'sidebar-stacked',
            label: 'Stacked',
            href: '/dashboard/sidebars/stacked',
            icon: <GoogleIcon name="view_sidebar" size={16} />,
          },
          {
            id: 'sidebar-standard',
            label: 'Standard',
            href: '/dashboard/sidebars/standard',
            icon: <GoogleIcon name="dock_to_left" size={16} />,
          },
          {
            id: 'sidebar-mini',
            label: 'Mini Rail',
            href: '/dashboard/sidebars/mini',
            icon: <GoogleIcon name="menu_open" size={16} />,
          },
          {
            id: 'sidebar-dual',
            label: 'Dual Column',
            href: '/dashboard/sidebars/dual',
            icon: <GoogleIcon name="splitscreen" size={16} />,
            badge: 'Active',
            badgeTone: 'primary',
          },
          {
            id: 'sidebar-drawer',
            label: 'Drawer',
            href: '/dashboard/sidebars/drawer',
            icon: <GoogleIcon name="menu" size={16} />,
          },
        ],
      },
      {
        id: 'grp-pages',
        title: 'PAGE TEMPLATES',
        railLabel: 'PAGE',
        icon: <GoogleIcon name="web" size={18} />,
        items: [
          {
            id: 'page-login',
            label: 'Login',
            href: '/dashboard/page-login',
            icon: <GoogleIcon name="lock" size={16} />,
            badge: 'Auth',
            badgeTone: 'primary',
          },
          {
            id: 'page-register',
            label: 'Register',
            href: '/dashboard/page-register',
            icon: <GoogleIcon name="verified_user" size={16} />,
            badge: '2FA',
            badgeTone: 'success',
          },
          {
            id: 'page-pricing',
            label: 'Pricing',
            href: '/dashboard/page-pricing',
            icon: <GoogleIcon name="sell" size={16} />,
          },
          {
            id: 'page-profile',
            label: 'Profile',
            href: '/dashboard/page-profile',
            icon: <GoogleIcon name="person" size={16} />,
          },
          {
            id: 'page-invoice',
            label: 'Invoice',
            href: '/dashboard/page-invoice',
            icon: <GoogleIcon name="receipt_long" size={16} />,
          },
          {
            id: 'page-kanban',
            label: 'Kanban',
            href: '/dashboard/page-kanban',
            icon: <GoogleIcon name="view_kanban" size={16} />,
          },
          {
            id: 'page-status',
            label: 'Status',
            href: '/dashboard/page-status',
            icon: <GoogleIcon name="monitoring" size={16} />,
            badge: '404',
            badgeTone: 'warning',
          },
          {
            id: 'page-settings',
            label: 'Settings',
            href: '/dashboard/page-settings',
            icon: <GoogleIcon name="tune" size={16} />,
            badge: 'Prefs',
            badgeTone: 'info',
          },
        ],
      },
      {
        id: 'grp-apps',
        title: 'APPLICATIONS',
        railLabel: 'APPS',
        icon: <GoogleIcon name="apps" size={18} />,
        items: [
          {
            id: 'messages',
            label: 'Messages',
            href: '/dashboard/messages',
            icon: <GoogleIcon name="chat" size={16} />,
            badge: '3',
            badgeTone: 'danger',
          },
          {
            id: 'calendar',
            label: 'Calendar',
            href: '/dashboard/calendar',
            icon: <GoogleIcon name="calendar_month" size={16} />,
          },
          {
            id: 'file-manager',
            label: 'Files',
            href: '/dashboard/file-manager',
            icon: <GoogleIcon name="folder" size={16} />,
            badge: 'VFS',
            badgeTone: 'info',
          },
        ],
      },
      {
        id: 'grp-admin',
        title: 'MANAGEMENT',
        railLabel: 'ADMI',
        icon: <GoogleIcon name="settings" size={18} />,
        items: [
          {
            id: 'settings',
            label: 'Settings',
            href: '/dashboard/settings',
            icon: <GoogleIcon name="settings" size={16} />,
          },
          {
            id: 'security',
            label: 'Security',
            href: '/dashboard/security',
            icon: <GoogleIcon name="shield" size={16} />,
          },
          {
            id: 'docs-guide',
            label: 'Documentation',
            href: '/docs/getting-started',
            icon: <GoogleIcon name="help" size={16} />,
            subItems: [
              {
                id: 'getting-started',
                label: 'Installation',
                href: '/docs/getting-started',
              },
              {
                id: 'form-controls',
                label: 'Form Controls',
                href: '/docs/form-controls',
              },
              {
                id: 'surfaces-navigation',
                label: 'Surfaces & Modals',
                href: '/docs/surfaces-navigation',
              },
              {
                id: 'data-feedback-webgl',
                label: 'Data & WebGL',
                href: '/docs/data-feedback-webgl',
              },
              {
                id: 'layout-shell',
                label: 'Architecture',
                href: '/docs/layout-shell',
              },
              {
                id: 'page-templates',
                label: 'Page Templates',
                href: '/docs/page-templates',
              },
              {
                id: 'theming-tokens',
                label: 'Themes & Fonts',
                href: '/docs/theming-tokens',
              },
              {
                id: 'cli-shortcuts',
                label: 'Shortcuts & ⌘K',
                href: '/docs/cli-shortcuts',
              },
            ],
          },
          {
            id: 'landing',
            label: 'Home Page',
            href: '/',
            icon: <GoogleIcon name="home" size={16} />,
            badge: 'uxiGL',
            badgeTone: 'info',
          },
          {
            id: 'github-repo',
            label: 'GitHub Repo',
            href: 'https://github.com/umitunc/uxigl',
            icon: <GithubIcon size={16} />,
            badge: `v${__UXIGL_VERSION__}`,
            badgeTone: 'primary',
          },
        ],
      },
    ],
    []
  );

  // Handler when selecting a component inside the InteractivePlayground or Quick Directory
  const handlePlaygroundComponentSelect = (compId: string) => {
    const sectionId = RouteService.getSectionForComponent(compId);
    setActiveSectionId(sectionId);
    setActiveSubItemId(compId);
  };

  // Unified handler when any Sidebar parent or sub-menu item is clicked
  const handleSidebarSelect = (itemId: string, subItemId?: string) => {
    if (itemId === 'landing') {
      setActiveSectionId('landing');
      setActiveSubItemId('home');
      return;
    }

    if (itemId === 'docs-guide') {
      setActiveSectionId('docs-guide');
      setActiveSubItemId(subItemId || 'getting-started');
      return;
    }

    if (
      itemId === 'sidebars' ||
      itemId === 'sidebar-showcase' ||
      itemId.startsWith('sidebar-')
    ) {
      setActiveSectionId('dashboard');
      setActiveSubItemId('sidebars');

      const targetVariantId = subItemId || itemId;
      if (targetVariantId === 'sidebar-stacked') {
        setSidebarVariant('stacked-vertical');
        setSidebarCollapsed(false);
      } else if (targetVariantId === 'sidebar-standard') {
        setSidebarVariant('standard');
        setSidebarCollapsed(false);
      } else if (targetVariantId === 'sidebar-mini') {
        setSidebarVariant('mini-rail');
        setSidebarCollapsed(true);
      } else if (targetVariantId === 'sidebar-dual') {
        setSidebarVariant('dual-column');
        setSidebarCollapsed(false);
      } else if (targetVariantId === 'sidebar-drawer') {
        setSidebarVariant('drawer');
        setMobileSidebarOpen(true);
      }
      return;
    }

    if (itemId === 'forms') {
      if (!subItemId || subItemId === 'forms') {
        setActiveSectionId('dashboard');
        setActiveSubItemId('forms');
      } else {
        handlePlaygroundComponentSelect(subItemId);
      }
      return;
    }

    if (itemId === 'elements' || itemId === 'elements-overview') {
      if (subItemId === 'sidebar') {
        handleSidebarSelect('sidebars');
        return;
      }
      if (
        !subItemId ||
        subItemId === 'elements-overview' ||
        itemId === 'elements-overview'
      ) {
        setActiveSectionId('dashboard');
        setActiveSubItemId('elements-overview');
      } else {
        handlePlaygroundComponentSelect(subItemId);
      }
      return;
    }

    if (
      INPUT_COMPONENT_IDS.has(itemId) ||
      SURFACE_COMPONENT_IDS.has(itemId) ||
      FEEDBACK_COMPONENT_IDS.has(itemId)
    ) {
      handlePlaygroundComponentSelect(itemId);
      return;
    }

    if (DASHBOARD_VIEW_IDS.has(itemId)) {
      setActiveSectionId('dashboard');
      setActiveSubItemId(itemId);
      return;
    }

    if (itemId === 'dashboard') {
      setActiveSectionId('dashboard');
      setActiveSubItemId(subItemId || 'overview');
      return;
    }

    const section = itemId as MainSectionId;
    setActiveSectionId(section);

    if (subItemId) {
      setActiveSubItemId(subItemId);
      return;
    }

    if (section === 'components-inputs') setActiveSubItemId('button');
    if (section === 'components-surfaces') setActiveSubItemId('card');
    if (section === 'components-feedback') setActiveSubItemId('chips-badges');
  };

  // Dynamic Breadcrumbs based on active Sidebar menu & sub-menu with explicit route hrefs
  const breadcrumbs = useMemo<BreadcrumbItem[]>(() => {
    const items: BreadcrumbItem[] = [
      {
        id: 'root',
        label: 'uxiGL',
        href: '/',
        onClick: () => handleSidebarSelect('landing', 'home'),
      },
    ];

    for (const grp of sidebarGroups) {
      for (const navItem of grp.items) {
        const hasSub = Boolean(navItem.subItems && navItem.subItems.length > 0);
        const matchingSub = navItem.subItems?.find(
          (s) => s.id === activeSubItemId
        );
        const isDirectDashboardMatch =
          !hasSub &&
          activeSectionId === 'dashboard' &&
          navItem.id === activeSubItemId;
        const isDirectSectionMatch = navItem.id === activeSectionId;

        if (isDirectDashboardMatch || isDirectSectionMatch || matchingSub) {
          const parentHref =
            navItem.href ??
            RouteService.buildPath(navItem.id, navItem.subItems?.[0]?.id);
          items.push({
            id: navItem.id,
            label: navItem.label,
            href: parentHref,
            onClick: () =>
              handleSidebarSelect(navItem.id, navItem.subItems?.[0]?.id),
          });
          if (matchingSub) {
            items.push({
              id: matchingSub.id,
              label: matchingSub.label,
              href:
                matchingSub.href ??
                RouteService.buildPath(activeSectionId, matchingSub.id),
            });
          }
          return items;
        }
      }
    }

    return items;
  }, [sidebarGroups, activeSectionId, activeSubItemId]);

  // Build universal Spotlight actions
  const commandActions = useMemo<CommandActionItem[]>(() => {
    const componentActions: CommandActionItem[] = COMPONENT_CATALOG.map(
      (entry) => ({
        id: `comp-${entry.id}`,
        title: `${entry.name} — ${entry.turkishTitle}`,
        subtitle: entry.summary,
        category: 'Bileşen Dokümantasyonu',
        icon: <Layers size={16} />,
        onSelect: () => handlePlaygroundComponentSelect(entry.id),
      })
    );

    const viewActions: CommandActionItem[] = [
      {
        id: 'view-get-started',
        title: 'Get Started — Kurulum & Hızlı Başlangıç Rehberi',
        subtitle: 'Adım adım kurulum, ThemeProvider ve ilk bileşen örneği',
        category: 'Başlangıç',
        icon: <Rocket size={16} />,
        shortcut: 'G S',
        onSelect: () => handleSidebarSelect('docs-guide', 'getting-started'),
      },
      {
        id: 'view-theming',
        title: 'Tema, Dark/Light Mode & Renk Paletleri Rehberi',
        subtitle: 'useTheme() kancası ve canlı CSS değişken laboratuvarı',
        category: 'Başlangıç',
        icon: <BookOpen size={16} />,
        shortcut: 'G T',
        onSelect: () => handleSidebarSelect('docs-guide', 'theming-tokens'),
      },
      {
        id: 'view-dash-overview',
        title: 'Komuta Merkezi — Genel Bakış (Dashboard)',
        subtitle: 'KPI kartları, gelir grafiği, canlı akış ve CRM tablosu',
        category: 'Dashboard',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'G D',
        onSelect: () => handleSidebarSelect('dashboard', 'overview'),
      },
      {
        id: 'view-analytics-telemetry',
        title: 'Analytics & Financial Telemetry — SheetGL Multi-Scenario KPI Dashboard',
        subtitle: 'KPI StatCards, Finance & ERP, Cloud Telemetry, HR Payroll ve Supply Chain canlı veri tablosu',
        category: 'Dashboard',
        icon: <GoogleIcon name="monitoring" size={16} />,
        shortcut: 'G A',
        onSelect: () => handleSidebarSelect('dashboard', 'analytics-telemetry'),
      },
      {
        id: 'view-sidebar-showcase',
        title: 'Sidebar Çeşitleri — 5 Farklı Gezinme Modu',
        subtitle: 'Dikey, Standart Açık, Kapalı Ray, Çift Kolonlu ve Çekmece',
        category: 'Bileşenler',
        icon: <Layout size={16} />,
        shortcut: 'S B',
        onSelect: () => handlePlaygroundComponentSelect('sidebar'),
      },
      {
        id: 'view-docs-page-templates',
        title: 'Sayfa Şablonları Rehberi — 7 Hazır Kurumsal Sayfa Demosu',
        subtitle: 'Login, Register/2FA, Pricing, Profile, e-Fatura, Kanban ve 404/Status dokümantasyonu',
        category: 'Başlangıç',
        icon: <GoogleIcon name="web" size={16} />,
        shortcut: 'G P',
        onSelect: () => handleSidebarSelect('docs-guide', 'page-templates'),
      },
      {
        id: 'view-page-login',
        title: 'Login & Auth — Kurumsal Giriş Sayfası Tasarımları',
        subtitle: 'Split-screen SSO, Passkey ve merkezi yüzen cam giriş ekranları',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="lock" size={16} />,
        shortcut: 'P L',
        onSelect: () => handleSidebarSelect('page-login'),
      },
      {
        id: 'view-page-register',
        title: 'Register & 2FA — Kayıt, Onboarding ve OTP Doğrulama',
        subtitle: '3 adımlı kurumsal kayıt, parola güvenlik ölçeri ve 6 haneli 2FA kodu',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="verified_user" size={16} />,
        shortcut: 'P R',
        onSelect: () => handleSidebarSelect('page-register'),
      },
      {
        id: 'view-page-pricing',
        title: 'Pricing — SaaS Fiyatlandırma ve Lisans Paketleri',
        subtitle: 'Aylık/Yıllık indirimli paket kartları ve canlı koltuk hesaplayıcısı',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="sell" size={16} />,
        shortcut: 'P P',
        onSelect: () => handleSidebarSelect('page-pricing'),
      },
      {
        id: 'view-page-profile',
        title: 'Profile — Kullanıcı Profili ve Geliştirici Portfolyosu',
        subtitle: 'Kapak alanı, uzmanlık etiketleri, bağlı cihazlar ve aktivite akışı',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="person" size={16} />,
        onSelect: () => handleSidebarSelect('page-profile'),
      },
      {
        id: 'view-page-invoice',
        title: 'Invoice — B2B e-Fatura ve Hızlı Kart Ödeme (Checkout)',
        subtitle: 'Baskıya uygun e-Fatura tablosu ve canlı kredi kartı önizlemesi',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="receipt_long" size={16} />,
        onSelect: () => handleSidebarSelect('page-invoice'),
      },
      {
        id: 'view-page-kanban',
        title: 'Kanban — Sprint ve Proje Yönetim Panosu',
        subtitle: 'Backlog, In Progress, Code Review ve Completed görev panosu',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="view_kanban" size={16} />,
        onSelect: () => handleSidebarSelect('page-kanban'),
      },
      {
        id: 'view-page-status',
        title: 'Status & 404 — Hata Sayfaları ve Canlı SLA Uptime Monitörü',
        subtitle: '404 Bulunamadı, 500 Bakım modu ve 90 günlük servis durumu',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="monitoring" size={16} />,
        onSelect: () => handleSidebarSelect('page-status'),
      },
      {
        id: 'view-page-settings',
        title: 'Enterprise Settings — Kurumsal Ayarlar ve Tercihler Şablonu',
        subtitle: 'Appearance (Tema/Renk/Geometri), Account ve Notifications sekmeleri',
        category: 'Hazır Sayfa Şablonları',
        icon: <GoogleIcon name="tune" size={16} />,
        onSelect: () => handleSidebarSelect('page-settings'),
      },
      {
        id: 'view-demo-tessera',
        title: 'TesseraGL — Project & Your Work Dashboard Template',
        subtitle: '4 kolonlu Tessera çalışma alanı, Sprint kapasitesi, Workload halkaları ve ekip performansı',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D T',
        onSelect: () => handleSidebarSelect('demo-tessera', 'tessera'),
      },
      {
        id: 'view-demo-projectpro',
        title: 'ProjectProGL — Proje, Toplantı ve Türkiye Haritalı Pano',
        subtitle: 'Tema duyarlı koyu özet kartları, sparkline KPI metrikleri ve Türkiye bayraklı müşteri dağılımı',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D P',
        onSelect: () => handleSidebarSelect('demo-projectpro', 'projectpro'),
      },
      {
        id: 'view-demo-adlume',
        title: 'AdlumeGL — Satış & Pazarlama Stüdyosu',
        subtitle: 'Haftalık etkinlik takvimi, Target Sales göstergesi, Market Share grafiği ve platform tablosu',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D A',
        onSelect: () => handleSidebarSelect('demo-adlume', 'adlume'),
      },
      {
        id: 'view-demo-drivepro',
        title: 'DriveProGL — Araç Kiralama & Filo Yönetim Paneli',
        subtitle: 'Gerçek PNG araç görselli Fleet Overview, AI Assistant, Rental Batches ve Upcoming Bookings',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D D',
        onSelect: () => handleSidebarSelect('demo-drivepro', 'drivepro'),
      },
      {
        id: 'view-demo-halden',
        title: 'HaldenGL — On-Call Fairness & Nöbet Yönetim Paneli',
        subtitle: 'Lavanta-şeftali degrade Fairness Score grafiği, Nights on Call barları, Night Pages ve akıllı vardiya takası',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D H',
        onSelect: () => handleSidebarSelect('demo-halden', 'halden'),
      },
      {
        id: 'view-demo-skillora',
        title: 'SkilloraGL — Stüdyo Öğrenme & Müfredat Paneli',
        subtitle: 'Sıcak terracotta palet, Spotlight müfredat indeksi, aktif sprint checklist, skill telemetry, haftalık takvim ve ödev tablosu',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D S',
        onSelect: () => handleSidebarSelect('demo-skillora', 'skillora'),
      },
      {
        id: 'view-demo-nuvesta',
        title: 'NuvestaGL — Emlak Pazaryeri & Konut Keşif Arayüzü',
        subtitle: '3 kolonlu emlak keşif deneyimi: özel filtre rayı, histogramlı fiyat kaydırıcı, öne çıkan konut kartı, interaktif mahalle haritası ve detay paneli',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D N',
        onSelect: () => handleSidebarSelect('demo-nuvesta', 'nuvesta'),
      },
      {
        id: 'view-demo-plusgap',
        title: 'PlusgapGL — Üniversite Burs & Aid Office Yönetim Paneli',
        subtitle: 'Dönem bazlı burs açığı KPI kartları, 4 yıllık plan halkası, koyu son tarihler kartı ve danışmanlık panosu',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D G',
        onSelect: () => handleSidebarSelect('demo-plusgap', 'plusgap'),
      },
      {
        id: 'view-demo-contentpro',
        title: 'ContentProGL — İçerik & Şablon Yayın Stüdyosu',
        subtitle: 'Pastel gönderi kartları ızgarası, kategori filtreli şablon oluşturma modalı, durum rozetleri ve içerik arama',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D K',
        onSelect: () => handleSidebarSelect('demo-contentpro', 'contentpro'),
      },
      {
        id: 'view-demo-taskflow',
        title: 'TaskFlowGL — Proje Zaman Çizelgesi & Görev Yönetim Paneli',
        subtitle: '7 günlük etkileşimli Gantt zaman çizelgesi, işaretlenebilir görevler, ekip özeti ve canlı aktivite akışı',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D W',
        onSelect: () => handleSidebarSelect('demo-taskflow', 'taskflow'),
      },
      {
        id: 'view-demo-havendesk',
        title: 'HavenDeskGL — Emlak Operasyon & Gelir Yönetim Paneli',
        subtitle: 'Sparkline KPI kartları, gelir karşılaştırma grafiği, doluluk oranı halkası, iş emirleri tablosu ve aktivite rayı',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D H',
        onSelect: () => handleSidebarSelect('demo-havendesk', 'havendesk'),
      },
      {
        id: 'view-demo-livacord',
        title: 'LivaCord — Kurumsal İletişim & WebRTC Landing Page',
        subtitle: 'TR/EN çok dilli, Liquid Glass arayüzlü, Dual-Mode mimari ve tema uyumlu mockup galerisi',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D L',
        onSelect: () => handleSidebarSelect('demo-livacord', 'livacord'),
      },
      {
        id: 'view-demo-dwellio',
        title: 'Dwellio — Modern Gayrimenkul & Konut Landing Page',
        subtitle: 'Sıcak espresso-krem paletli emlak vitrini, canlı arama/filtre çubuğu, konut detay modalı ve SSS akordiyonu',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D W',
        onSelect: () => handleSidebarSelect('demo-dwellio', 'dwellio'),
      },
      {
        id: 'view-demo-cloudsync',
        title: 'CloudSync — Modern Bulut Depolama SaaS Landing Page',
        subtitle: 'Nano Banana logo/hero/illüstrasyonlar, yüzen senkronizasyon kartları, 6 özellik vitrini ve bülten aboneliği',
        category: 'Hazır Uygulama Şablonları',
        icon: <LayoutDashboard size={16} />,
        shortcut: 'D C',
        onSelect: () => handleSidebarSelect('demo-cloudsync', 'cloudsync'),
      },
    ];

    const themeActions: CommandActionItem[] = [
      {
        id: 'theme-toggle',
        title: `Tema Modunu Değiştir (${
          resolvedMode === 'dark' ? 'Aydınlık Moda Geç' : 'Karanlık Moda Geç'
        })`,
        subtitle: 'Dark / Light Mode anlık geçişi',
        category: 'Tema',
        icon: resolvedMode === 'dark' ? <Sun size={16} /> : <Moon size={16} />,
        shortcut: '⌘J',
        onSelect: () => {
          toggleMode();
          notify({
            title: 'Tema Modu Güncellendi',
            description: `Yeni mod: ${
              resolvedMode === 'dark' ? 'Light (Aydınlık)' : 'Dark (Karanlık)'
            }`,
            tone: 'info',
          });
        },
      },
      ...availablePalettes.map((p) => ({
        id: `palette-${p.id}`,
        title: `Renk Paleti: ${p.name}`,
        subtitle: `${p.inspiration} — ${p.description}`,
        category: 'Tohum Renk (Seed)',
        icon: <Palette size={16} />,
        onSelect: () => {
          setSeedPalette(p.id);
          notify({
            title: `${p.name} Etkinleştirildi`,
            description: p.description,
            tone: 'primary',
          });
        },
      })),
    ];

    return [...viewActions, ...themeActions, ...componentActions];
  }, [resolvedMode, availablePalettes, toggleMode, setSeedPalette, notify]);

  return (
    <div className="uxu-app-frame">
      {/* Hardware-Accelerated WebGL Aurora Borealis & Spatial Shader Canvas */}
      <WebGLAuroraCanvas />

      {activeSectionId === 'landing' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            flex: 1,
            minWidth: 0,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          <UXILandingPage
            onNavigate={handleSidebarSelect}
            onOpenCommandPalette={() => setCmdPaletteOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-flow' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <FlowWorkspaceDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-cargo' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <CargoGLDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-synth' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <SynthGLDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-macos' ? (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10,
            overflow: 'hidden',
          }}
        >
          <OSGLDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-adlume' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <AdlumeGLDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-drivepro' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <DriveProGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-halden' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <HaldenGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-skillora' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <SkilloraGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-nuvesta' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <NuvestaGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-plusgap' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <PlusgapGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-contentpro' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <ContentProGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-taskflow' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <TaskFlowGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-havendesk' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <HavenDeskGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-livacord' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <LivaCordGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-dwellio' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <DwellioGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-cloudsync' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <CloudSyncGLDemo onNavigate={handleSidebarSelect} />
        </div>
      ) : activeSectionId === 'demo-projectpro' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <ProjectProGLDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : activeSectionId === 'demo-tessera' ? (
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            width: '100%',
            height: '100vh',
            overflowY: 'auto',
          }}
        >
          <TesseraGLDemo
            onNavigate={handleSidebarSelect}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />
        </div>
      ) : (
        <>
          {/* Left Main Sidebar with Active Variant Mode */}
          <Sidebar
            variant={sidebarVariant}
            accentColor={sidebarAccent}
            drawerOpen={mobileSidebarOpen}
            onCloseDrawer={() => setMobileSidebarOpen(false)}
            groups={sidebarGroups}
            activeItemId={activeSectionId}
            activeSubItemId={activeSubItemId}
            collapsed={sidebarCollapsed}
            mobileOpen={mobileSidebarOpen}
            onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
            onCloseMobile={() => setMobileSidebarOpen(false)}
            onSelect={handleSidebarSelect}
            onOpenCommandPalette={() => setCmdPaletteOpen(true)}
            onOpenThemeStudio={() => setThemeDrawerOpen(true)}
          />

          {/* Right Full-Width Content Column (Fits Viewport 100%, Not Centered!) */}
          <div className="uxu-app-body">
            <TopHeader
              breadcrumbs={breadcrumbs}
              activeRoutePath={activeRoutePath}
              sidebarVariant={sidebarVariant}
              onSidebarVariantChange={(v) => {
                setSidebarVariant(v);
                window.dispatchEvent(
                  new CustomEvent('uxu:sidebar-variant-change', {
                    detail: { variant: v, accentColor: sidebarAccent },
                  })
                );
              }}
              onOpenDrawer={() => setMobileSidebarOpen(true)}
              onOpenMobileMenu={() => setMobileSidebarOpen(true)}
              onOpenCommandPalette={() => setCmdPaletteOpen(true)}
              onOpenThemeStudio={() => setThemeDrawerOpen(true)}
            />

            <main className="uxu-workspace-viewport">
              {activeSectionId === 'docs-guide' && (
                <ArchitectureDocsView
                  activeTopic={activeSubItemId as DocsTopicId}
                  onTopicChange={(topic) =>
                    handleSidebarSelect('docs-guide', topic)
                  }
                  onSelectComponent={handlePlaygroundComponentSelect}
                  onOpenCommandPalette={() => setCmdPaletteOpen(true)}
                />
              )}

              {activeSectionId === 'dashboard' &&
                (activeSubItemId === 'analytics-telemetry' ? (
                  <AnalyticsDashboardView />
                ) : (
                  <AppleGoogleAppShowcase
                    activeSubView={activeSubItemId as DashboardSubView}
                    onSubViewChange={(sub) =>
                      handleSidebarSelect('dashboard', sub)
                    }
                    onSelectComponent={handlePlaygroundComponentSelect}
                    sidebarVariant={sidebarVariant}
                    onSidebarVariantChange={(v) => {
                      setSidebarVariant(v);
                      if (v === 'mini-rail') setSidebarCollapsed(true);
                      if (v === 'standard') setSidebarCollapsed(false);
                    }}
                    sidebarAccent={sidebarAccent}
                    onSidebarAccentChange={setSidebarAccent}
                    sidebarCollapsed={sidebarCollapsed}
                    onToggleSidebarCollapse={() => setSidebarCollapsed((p) => !p)}
                    onOpenDrawer={() => setMobileSidebarOpen(true)}
                  />
                ))}

              {(activeSectionId === 'components-inputs' ||
                activeSectionId === 'components-surfaces' ||
                activeSectionId === 'components-feedback') && (
                <InteractivePlayground
                  selectedComponentId={activeSubItemId}
                  onSelectComponent={handlePlaygroundComponentSelect}
                  onOpenCommandPalette={() => setCmdPaletteOpen(true)}
                />
              )}

              {/* Workspace Footer with NPM Usages & Trunçgil Signature */}
              <footer
                style={{
                  marginTop: 28,
                  paddingTop: 16,
                  borderTop: '1px solid var(--uxu-border-subtle)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  fontSize: '0.78rem',
                  color: 'var(--uxu-text-secondary)',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
                  <strong style={{ color: 'var(--uxu-text-primary)' }}>uxiGL v{__UXIGL_VERSION__}</strong>
                  <span>•</span>
                  <code
                    style={{
                      padding: '2px 8px',
                      borderRadius: 'var(--uxu-radius-sm)',
                      background: 'var(--uxu-surface-tonal)',
                      border: '1px solid var(--uxu-border-subtle)',
                      fontFamily: 'var(--uxu-font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--uxu-primary)',
                    }}
                  >
                    $ npm i truncgil-uxigl
                  </code>
                  <code
                    style={{
                      padding: '2px 8px',
                      borderRadius: 'var(--uxu-radius-sm)',
                      background: 'var(--uxu-surface-tonal)',
                      border: '1px solid var(--uxu-border-subtle)',
                      fontFamily: 'var(--uxu-font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--uxu-text-primary)',
                    }}
                  >
                    $ npx truncgil-uxigl init
                  </code>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span>MIT License • © {new Date().getFullYear()} Crafted with ❤️ by</span>
                  <a
                    href="https://www.truncgil.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      padding: '2px 9px',
                      borderRadius: 9999,
                      background:
                        'linear-gradient(135deg, rgba(245, 158, 11, 0.16), rgba(249, 115, 22, 0.16), rgba(244, 63, 94, 0.16))',
                      border: '1px solid rgba(249, 115, 22, 0.4)',
                      color: resolvedMode === 'dark' ? '#fdba74' : '#ea580c',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    🍊 Trunçgil Teknoloji
                  </a>
                </div>
              </footer>
            </main>
          </div>
        </>
      )}

      {/* Spotlight Command Palette Modal (⌘K) */}
      <CommandPalette
        open={cmdPaletteOpen}
        onClose={() => setCmdPaletteOpen(false)}
        actions={commandActions}
      />

      {/* Live Theme Customizer Drawer */}
      <ThemeStudioDrawer
        open={themeDrawerOpen}
        onClose={() => setThemeDrawerOpen(false)}
        sidebarVariant={sidebarVariant}
        onSidebarVariantChange={(v) => {
          setSidebarVariant(v);
          if (v === 'mini-rail') setSidebarCollapsed(true);
          if (v === 'standard') setSidebarCollapsed(false);
          window.dispatchEvent(
            new CustomEvent('uxu:sidebar-variant-change', {
              detail: { variant: v, accentColor: sidebarAccent },
            })
          );
        }}
        sidebarAccent={sidebarAccent}
        onSidebarAccentChange={setSidebarAccent}
      />
    </div>
  );
};
