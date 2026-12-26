import { buildDemoCollectionItems } from '../../../landing/DemoCollectionData';
import type { DemoCategoryId, DemoCollectionItem } from '../../../landing/DemoCollectionTypes';
import {
  DESIGN_INSTALL_META_BY_DEMO_ID,
  type DesignInstallMeta,
} from './designInstallMeta';

export type PackageManagerId = 'npm' | 'pnpm' | 'yarn' | 'bun';
export type { DesignInstallMeta };

export interface DesignInstallEntry {
  item: DemoCollectionItem;
  meta: DesignInstallMeta;
}

function resolveFallbackMeta(category: DemoCategoryId): DesignInstallMeta {
  if (category === 'landing') {
    return {
      profile: 'landing',
      templateId: 'landing',
      subpath: 'truncgil-uxigl/landing',
      importSymbol: 'LandingGLTemplate',
      bundleNoteTr: 'Ultra hafif landing (0 KB WebGL/Grid yükü)',
      bundleNoteEn: 'Ultra-light landing (0 KB WebGL/Grid overhead)',
    };
  }
  if (category === 'enterprise') {
    return {
      profile: 'enterprise',
      templateId: 'enterprisegl',
      subpath: 'truncgil-uxigl/templates',
      importSymbol: 'AnalyticsDashboardView',
      bundleNoteTr: 'Kurumsal yönetim & veri panosu',
      bundleNoteEn: 'Enterprise dashboard & data suite',
    };
  }
  return {
    profile: 'saas',
    templateId: 'landing',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'Modüler SaaS sayfa & bileşen paketi',
    bundleNoteEn: 'Modular SaaS pages & component kit',
  };
}

export function buildDesignInstallCatalog(isTR: boolean): DesignInstallEntry[] {
  const items = buildDemoCollectionItems(isTR);
  return items.map((item) => ({
    item,
    meta: DESIGN_INSTALL_META_BY_DEMO_ID[item.id] ?? resolveFallbackMeta(item.category),
  }));
}

export function buildDesignInstallCommand(
  entry: DesignInstallEntry,
  pm: PackageManagerId,
  isTR: boolean,
): string {
  const execBin = pm === 'npm' ? 'npx' : pm === 'pnpm' ? 'pnpm dlx' : pm === 'yarn' ? 'yarn dlx' : 'bunx';
  const comment1 = isTR
    ? `# 1. ${entry.item.title} için önerilen profili kurun (--pm=${pm})`
    : `# 1. Install recommended profile for ${entry.item.title} (--pm=${pm})`;
  const comment2 = isTR
    ? `# 2. ${entry.item.title} başlangıç bileşenini oluşturun`
    : `# 2. Scaffold ${entry.item.title} starter component`;
  const dryRunComment = isTR
    ? `# (İsteğe bağlı) Kurulum planını önizleyin:`
    : `# (Optional) Preview install plan without modifying files:`;

  return [
    comment1,
    `${execBin} truncgil-uxigl install --profile=${entry.meta.profile} --pm=${pm}`,
    '',
    comment2,
    `${execBin} truncgil-uxigl init --template=${entry.meta.templateId}`,
    '',
    dryRunComment,
    `${execBin} truncgil-uxigl install --profile=${entry.meta.profile} --dry-run`,
  ].join('\n');
}

export function buildDesignUsageSnippet(entry: DesignInstallEntry): string {
  const { item, meta } = entry;

  if (meta.importSymbol === 'OSGLApp') {
    return `import { OSGLApp, type OSWorkspaceApp } from 'truncgil-uxigl/osgl';
import { Card } from 'truncgil-uxigl/core';
import 'truncgil-uxigl/styles';

const APPS: OSWorkspaceApp[] = [
  {
    id: 'home',
    label: '${item.title}',
    shortLabel: 'Home',
    googleIcon: 'dashboard',
    category: 'Workspace',
    gradient: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    defaultOpen: true,
    element: <Card variant="glass" title="${item.title}">Ready</Card>,
  },
];

export default function App() {
  return <OSGLApp apps={APPS} storageScopeKey="my-osgl-app" brandTitle="${item.title}" />;
}`;
  }

  if (meta.importSymbol === 'LandingGLTemplate') {
    return `import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { LandingGLTemplate } from 'truncgil-uxigl/landing';
import 'truncgil-uxigl/styles';

export default function App() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue" defaultRadius={12}>
      <ToastProvider>
        <LandingGLTemplate
          brandName="${item.title}"
          hero={{
            eyebrow: '${item.badgeLabel}',
            title: '${item.title} — uxiGL Landing',
            subtitle: '${item.description.replace(/'/g, "\\'")}',
          }}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}`;
  }

  return `import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { ${meta.importSymbol} } from '${meta.subpath}';
import 'truncgil-uxigl/styles';

export default function App() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue" defaultRadius={12}>
      <ToastProvider>
        <${meta.importSymbol} />
      </ToastProvider>
    </ThemeProvider>
  );
}`;
}
