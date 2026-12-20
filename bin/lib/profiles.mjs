import fs from 'node:fs';
import path from 'node:path';

/**
 * Optional add-on modules and the exact npm packages + subpath exports they map to.
 */
export const MODULE_REGISTRY = {
  core: {
    id: 'core',
    label: 'Core UI & Theme Engine',
    subpath: 'truncgil-uxigl/core',
    packages: [],
    description: 'Primitives, composites, ThemeProvider, ToastProvider, tokens and services.',
  },
  landing: {
    id: 'landing',
    label: 'Landing Page Template',
    subpath: 'truncgil-uxigl/landing',
    packages: [],
    description: 'Zero-WebGL-overhead LandingGLTemplate and infinite marquee hook.',
  },
  templates: {
    id: 'templates',
    label: 'Enterprise Page Templates',
    subpath: 'truncgil-uxigl/templates',
    packages: [],
    description: 'Login, Register 2FA, Pricing, Profile, Invoice, Kanban, Status, Settings.',
  },
  'theme-studio': {
    id: 'theme-studio',
    label: 'Live Theme Studio',
    subpath: 'truncgil-uxigl/theme-studio',
    packages: [],
    description: 'Interactive ThemeStudioDrawer, ThemeStudioPanel and WorkspaceShellGallery.',
  },
  'liquid-glass': {
    id: 'liquid-glass',
    label: 'WebGL2 Liquid Glass Controls',
    subpath: 'truncgil-uxigl/liquid-glass',
    packages: ['@ui-sdk/core', '@ui-sdk/react'],
    description: 'WebGL2 refractive glass layer and 21 Glass* controls.',
  },
  sheet: {
    id: 'sheet',
    label: 'SheetGL DataGrid Adapter',
    subpath: 'truncgil-uxigl/sheet',
    packages: ['sheetgl'],
    description: 'Hardware-accelerated Canvas/WebGL enterprise spreadsheet & DataGrid.',
  },
  fileman: {
    id: 'fileman',
    label: 'FileManGL VFS Explorer Adapter',
    subpath: 'truncgil-uxigl/fileman',
    packages: ['filemangl'],
    description: 'WebGL2 Virtual File System explorer with spatial & treemap views.',
  },
  osgl: {
    id: 'osgl',
    label: 'OSGL Desktop Workspace Engine',
    subpath: 'truncgil-uxigl/osgl',
    packages: ['sheetgl'],
    description: 'Floating windows, Dock, folders, Spotlight, widgets and WebGL aurora wallpapers.',
  },
  demos: {
    id: 'demos',
    label: 'Showcase Demo Applications',
    subpath: 'truncgil-uxigl/demos',
    packages: ['sheetgl', 'filemangl', '@ui-sdk/core', '@ui-sdk/react'],
    description: 'Full showcase demos: EnterpriseGL, FlowGL, CargoGL, SynthGL, OSGLDemo, TesseraGL.',
  },
};

/**
 * Curated installation profiles that decide which optional peer dependencies to install.
 */
export const PROFILE_REGISTRY = {
  landing: {
    id: 'landing',
    label: 'Landing Page (Ultra-Light)',
    modules: ['core', 'landing'],
    defaultTemplate: 'landing',
    description: 'Marketing/product landing page with ThemeProvider and zero WebGL/Grid packages.',
  },
  core: {
    id: 'core',
    label: 'Core UI Only',
    modules: ['core'],
    defaultTemplate: null,
    description: 'Primitives, composites, ThemeProvider and tokens with zero optional peer packages.',
  },
  saas: {
    id: 'saas',
    label: 'SaaS Application',
    modules: ['core', 'landing', 'templates', 'theme-studio'],
    defaultTemplate: 'landing',
    description: 'Core UI + Landing + 8 SaaS page templates + Theme Studio (zero heavy WebGL peers).',
  },
  enterprise: {
    id: 'enterprise',
    label: 'Enterprise Suite',
    modules: ['core', 'templates', 'theme-studio', 'sheet', 'fileman', 'liquid-glass'],
    defaultTemplate: 'enterprisegl',
    description: 'Full enterprise UI with SheetGL DataGrid, FileManGL VFS and Liquid Glass.',
  },
  osgl: {
    id: 'osgl',
    label: 'OSGL Desktop Workspace',
    modules: ['core', 'osgl', 'theme-studio', 'liquid-glass'],
    defaultTemplate: 'osgl',
    description: 'Turnkey OSGL desktop shell with floating windows, Dock, widgets and Liquid Glass.',
  },
  full: {
    id: 'full',
    label: 'Full Suite (All Modules & Demos)',
    modules: ['core', 'landing', 'templates', 'theme-studio', 'liquid-glass', 'sheet', 'fileman', 'osgl', 'demos'],
    defaultTemplate: 'osgl',
    description: 'Installs all optional peer dependencies for every adapter, OSGL and showcase demo.',
  },
};

export function normalizeModuleId(raw) {
  if (!raw) return null;
  const key = String(raw).trim().toLowerCase();
  if (key === 'glass' || key === 'liquidglass' || key === 'liquid-glass') return 'liquid-glass';
  if (key === 'sheetgl' || key === 'sheet' || key === 'datagrid') return 'sheet';
  if (key === 'filemangl' || key === 'fileman' || key === 'vfs') return 'fileman';
  if (key === 'themestudio' || key === 'theme-studio' || key === 'studio') return 'theme-studio';
  if (key === 'landingpage' || key === 'landing-page' || key === 'landinggl') return 'landing';
  return MODULE_REGISTRY[key] ? key : null;
}

export function normalizeProfileId(raw) {
  if (!raw) return null;
  const key = String(raw).trim().toLowerCase();
  if (key === 'landing-page' || key === 'landingpage' || key === 'marketing') return 'landing';
  if (key === 'minimal' || key === 'light') return 'core';
  if (key === 'desktop' || key === 'macos' || key === 'macosgl') return 'osgl';
  if (key === 'all') return 'full';
  return PROFILE_REGISTRY[key] ? key : null;
}

export function detectPackageManager(cwd = process.cwd(), explicitPm = null) {
  if (explicitPm && ['npm', 'pnpm', 'yarn', 'bun'].includes(explicitPm)) {
    return explicitPm;
  }
  if (fs.existsSync(path.join(cwd, 'pnpm-lock.yaml'))) return 'pnpm';
  if (fs.existsSync(path.join(cwd, 'yarn.lock'))) return 'yarn';
  if (fs.existsSync(path.join(cwd, 'bun.lockb')) || fs.existsSync(path.join(cwd, 'bun.lock'))) {
    return 'bun';
  }
  return 'npm';
}

export function buildInstallCommand(pm, packages) {
  const verb = pm === 'npm' ? 'install' : 'add';
  return {
    bin: pm,
    args: [verb, ...packages],
    display: `${pm} ${verb} ${packages.join(' ')}`,
  };
}

export function resolveInstallPlan({
  profile = 'core',
  withModules = [],
  withoutModules = [],
  packageManager = 'npm',
  cwd = process.cwd(),
} = {}) {
  const profileId = normalizeProfileId(profile);
  if (!profileId) {
    throw new Error(
      `Unknown profile "${profile}". Available profiles: ${Object.keys(PROFILE_REGISTRY).join(', ')}`,
    );
  }

  const profileDef = PROFILE_REGISTRY[profileId];
  const activeModules = new Set(profileDef.modules);

  for (const rawMod of withModules) {
    const modId = normalizeModuleId(rawMod);
    if (!modId) {
      throw new Error(
        `Unknown module "${rawMod}". Available modules: ${Object.keys(MODULE_REGISTRY).join(', ')}`,
      );
    }
    activeModules.add(modId);
  }

  for (const rawMod of withoutModules) {
    const modId = normalizeModuleId(rawMod);
    if (!modId) {
      throw new Error(
        `Unknown module "${rawMod}". Available modules: ${Object.keys(MODULE_REGISTRY).join(', ')}`,
      );
    }
    if (modId !== 'core') {
      activeModules.delete(modId);
    }
  }

  const moduleList = Array.from(activeModules);
  const optionalPackages = new Set();
  const subpaths = [];

  for (const modId of moduleList) {
    const mod = MODULE_REGISTRY[modId];
    subpaths.push(mod.subpath);
    for (const pkg of mod.packages) {
      optionalPackages.add(pkg);
    }
  }

  const packagesToInstall = ['truncgil-uxigl', ...Array.from(optionalPackages)];
  const pm = detectPackageManager(cwd, packageManager);
  const command = buildInstallCommand(pm, packagesToInstall);

  return {
    profile: profileId,
    profileLabel: profileDef.label,
    modules: moduleList,
    subpaths,
    optionalPackages: Array.from(optionalPackages),
    packagesToInstall,
    packageManager: pm,
    command,
    defaultTemplate: profileDef.defaultTemplate,
  };
}
