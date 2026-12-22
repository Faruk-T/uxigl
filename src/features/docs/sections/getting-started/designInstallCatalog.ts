import {
  buildDemoCollectionItems,
} from '../../../landing/DemoCollectionData';
import type { DemoCategoryId, DemoCollectionItem } from '../../../landing/DemoCollectionTypes';

export type PackageManagerId = 'npm' | 'pnpm' | 'yarn' | 'bun';

export interface DesignInstallMeta {
  profile: 'landing' | 'saas' | 'enterprise' | 'osgl' | 'full';
  templateId: string;
  subpath: string;
  importSymbol: string;
  bundleNoteTr: string;
  bundleNoteEn: string;
}

export interface DesignInstallEntry {
  item: DemoCollectionItem;
  meta: DesignInstallMeta;
}

const META_BY_DEMO_ID: Record<string, DesignInstallMeta> = {
  enterprise: {
    profile: 'enterprise',
    templateId: 'enterprisegl',
    subpath: 'truncgil-uxigl/demos',
    importSymbol: 'EnterpriseGLTemplate',
    bundleNoteTr: 'Core + SheetGL + FileManGL + Analitik',
    bundleNoteEn: 'Core + SheetGL + FileManGL + Analytics',
  },
  flow: {
    profile: 'saas',
    templateId: 'flowgl',
    subpath: 'truncgil-uxigl/demos',
    importSymbol: 'FlowGLTemplate',
    bundleNoteTr: '3 kolonlu ferah SaaS çalışma alanı',
    bundleNoteEn: '3-column spacious SaaS workspace',
  },
  cargo: {
    profile: 'enterprise',
    templateId: 'cargogl',
    subpath: 'truncgil-uxigl/demos',
    importSymbol: 'CargoGLTemplate',
    bundleNoteTr: 'Lojistik, filo ve canlı sevkiyat paneli',
    bundleNoteEn: 'Logistics, fleet & live shipment panel',
  },
  synth: {
    profile: 'saas',
    templateId: 'synthgl',
    subpath: 'truncgil-uxigl/demos',
    importSymbol: 'SynthGLTemplate',
    bundleNoteTr: 'AI iş akışı & ajan orkestrasyon stüdyosu',
    bundleNoteEn: 'AI workflow & agent orchestration studio',
  },
  osgl: {
    profile: 'osgl',
    templateId: 'osgl',
    subpath: 'truncgil-uxigl/osgl',
    importSymbol: 'OSGLApp',
    bundleNoteTr: 'Pencere yöneticisi, Dock, Widget & Aurora',
    bundleNoteEn: 'Window manager, Dock, Widgets & Aurora',
  },
  tessera: {
    profile: 'saas',
    templateId: 'tesseragl',
    subpath: 'truncgil-uxigl/demos',
    importSymbol: 'TesseraGLTemplate',
    bundleNoteTr: '4 kolonlu sprint & takım performans panosu',
    bundleNoteEn: '4-column sprint & team performance board',
  },
  projectpro: {
    profile: 'saas',
    templateId: 'projectprogl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'Proje portföyü, zaman çizelgesi & ekip yönetimi',
    bundleNoteEn: 'Project portfolio, timeline & team workspace',
  },
  adlume: {
    profile: 'saas',
    templateId: 'adlumegl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'Reklam kampanya, ROAS & kreatif performans paneli',
    bundleNoteEn: 'Ad campaign, ROAS & creative performance suite',
  },
  drivepro: {
    profile: 'enterprise',
    templateId: 'driveprogl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'AnalyticsDashboardView',
    bundleNoteTr: 'Araç kiralama, filo rezervasyon & teslimat paneli',
    bundleNoteEn: 'Fleet rental, booking & handover dashboard',
  },
  halden: {
    profile: 'saas',
    templateId: 'haldengl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'Nöbet çizelgeleme & adalet skoru optimizasyonu',
    bundleNoteEn: 'Shift scheduling & fairness score optimizer',
  },
  plusgap: {
    profile: 'saas',
    templateId: 'plusgapgl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'Öğrenci burs, finansman & danışmanlık panosu',
    bundleNoteEn: 'Higher-ed financial aid & counseling dashboard',
  },
  contentpro: {
    profile: 'saas',
    templateId: 'contentprogl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'İçerik şablonları, yayın takvimi & taslak stüdyosu',
    bundleNoteEn: 'Content templates, calendar & draft studio',
  },
  taskflow: {
    profile: 'saas',
    templateId: 'taskflowgl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'PageTemplatesShowcaseView',
    bundleNoteTr: 'Kanban görev panosu & iş yükü takip alanı',
    bundleNoteEn: 'Kanban task board & workload tracker',
  },
  havendesk: {
    profile: 'enterprise',
    templateId: 'havendeskgl',
    subpath: 'truncgil-uxigl/templates',
    importSymbol: 'AnalyticsDashboardView',
    bundleNoteTr: 'Müşteri destek masası, talep kuyruğu & SLA takibi',
    bundleNoteEn: 'Support desk, ticket queue & SLA tracking',
  },
  livacord: {
    profile: 'landing',
    templateId: 'livacord',
    subpath: 'truncgil-uxigl/landing',
    importSymbol: 'LandingGLTemplate',
    bundleNoteTr: 'WebRTC iletişim landing sayfası (0 KB WebGL yükü)',
    bundleNoteEn: 'WebRTC comms landing page (0 KB WebGL overhead)',
  },
  dwellio: {
    profile: 'landing',
    templateId: 'dwellio',
    subpath: 'truncgil-uxigl/landing',
    importSymbol: 'LandingGLTemplate',
    bundleNoteTr: 'Gayrimenkul & ilan vitrin landing sayfası',
    bundleNoteEn: 'Real-estate showcase & listing landing page',
  },
  cloudsync: {
    profile: 'landing',
    templateId: 'cloudsync',
    subpath: 'truncgil-uxigl/landing',
    importSymbol: 'LandingGLTemplate',
    bundleNoteTr: 'Bulut senkronizasyon SaaS landing sayfası',
    bundleNoteEn: 'Cloud sync SaaS product landing page',
  },
  nuvesta: {
    profile: 'enterprise',
    templateId: 'nuvestagl',
    subpath: 'truncgil-uxigl/demos',
    importSymbol: 'NuvestaGLTemplate',
    bundleNoteTr: '3 kolonlu emlak pazaryeri, filtre & harita',
    bundleNoteEn: '3-column real estate marketplace, filters & map',
  },
};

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
    meta: META_BY_DEMO_ID[item.id] ?? resolveFallbackMeta(item.category),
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
