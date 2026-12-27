import React, { lazy } from 'react';
import type { ConcreteWorkspaceShellId } from '../../core/contracts/ThemeContract';
import type { DemoSectionId } from '../../core/registry/demoRoutes';

export interface LazyDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  onOpenThemeStudio?: () => void;
}

export interface DemoRegistryItem {
  id: string;
  sectionId: DemoSectionId;
  subItemId: string;
  shellId?: ConcreteWorkspaceShellId;
  supportsThemeStudio?: boolean;
  fullscreenFixed?: boolean;
  commandTitle: string;
  commandSubtitle: string;
  commandShortcut?: string;
  component: React.LazyExoticComponent<React.ComponentType<LazyDemoProps>>;
}

function lazyNamed<T extends React.ComponentType<LazyDemoProps>>(
  importer: () => Promise<Record<string, unknown>>,
  exportName: string,
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    const mod = await importer();
    return { default: mod[exportName] as T };
  });
}

/**
 * Centralized lazy-loaded Demo Registry.
 * Every demo is code-split into its own JS + CSS chunk on demand so the
 * initial bundle size stays constant even at 100+ demos.
 */
export const DEMO_REGISTRY: readonly DemoRegistryItem[] = [
  {
    id: 'flow',
    sectionId: 'demo-flow',
    subItemId: 'flow-workspace',
    shellId: 'flowgl',
    supportsThemeStudio: true,
    commandTitle: 'FlowGL — 3 Kolonlu Vendor Onboarding Çalışma Alanı',
    commandSubtitle: 'Ferah clean UI master-detail doğrulama ve iş akışı panosu',
    commandShortcut: 'D F',
    component: lazyNamed(() => import('./FlowWorkspaceDemo'), 'FlowWorkspaceDemo'),
  },
  {
    id: 'cargo',
    sectionId: 'demo-cargo',
    subItemId: 'cargogl',
    shellId: 'cargogl',
    supportsThemeStudio: true,
    commandTitle: 'CargoGL — Akıllı Lojistik & Filo Yönetim Paneli',
    commandSubtitle: 'Sparkline KPI kartları, canlı sevkiyat zaman çizelgesi ve rota takibi',
    commandShortcut: 'D R',
    component: lazyNamed(() => import('./CargoGLDemo'), 'CargoGLDemo'),
  },
  {
    id: 'synth',
    sectionId: 'demo-synth',
    subItemId: 'synthgl',
    shellId: 'synthgl',
    supportsThemeStudio: true,
    commandTitle: 'SynthGL — AI İş Akışı & Ajan Orkestrasyon Stüdyosu',
    commandSubtitle: 'Ajan listesi, performans grafikleri ve canlı otomasyon akışı',
    commandShortcut: 'D Y',
    component: lazyNamed(() => import('./SynthGLDemo'), 'SynthGLDemo'),
  },
  {
    id: 'osgl',
    sectionId: 'demo-macos',
    subItemId: 'osgl',
    shellId: 'osgl',
    supportsThemeStudio: true,
    fullscreenFixed: true,
    commandTitle: 'OSGL — Masaüstü & Mobil Yüzen Pencere İşletim Sistemi',
    commandSubtitle: 'WebGL Aurora duvar kağıtları, Dock, klasörler ve yüzen pencereler',
    commandShortcut: 'D O',
    component: lazyNamed(() => import('./OSGLDemo'), 'OSGLDemo'),
  },
  {
    id: 'isogl',
    sectionId: 'demo-isogl',
    subItemId: 'isogl',
    fullscreenFixed: true,
    commandTitle: 'IsoGL — WebGL İzometrik Modüler Masaüstü & Komut Merkezi',
    commandSubtitle: 'Domain-Driven Blueprint, Nano Banana izometrik binalar, borulama/akış hatları ve yüzen oyun pencereleri',
    commandShortcut: 'D I',
    component: lazyNamed(() => import('./IsoGLDemo'), 'IsoGLDemo'),
  },
  {
    id: 'tessera',
    sectionId: 'demo-tessera',
    subItemId: 'tessera',
    shellId: 'tesseragl',
    supportsThemeStudio: true,
    commandTitle: 'TesseraGL — Project & Your Work Dashboard Template',
    commandSubtitle: '4 kolonlu Tessera çalışma alanı, Sprint kapasitesi, Workload halkaları ve ekip performansı',
    commandShortcut: 'D T',
    component: lazyNamed(() => import('./TesseraGLDemo'), 'TesseraGLDemo'),
  },
  {
    id: 'projectpro',
    sectionId: 'demo-projectpro',
    subItemId: 'projectpro',
    shellId: 'projectprogl',
    supportsThemeStudio: true,
    commandTitle: 'ProjectProGL — Proje, Toplantı ve Türkiye Haritalı Pano',
    commandSubtitle: 'Tema duyarlı koyu özet kartları, sparkline KPI metrikleri ve Türkiye bayraklı müşteri dağılımı',
    commandShortcut: 'D P',
    component: lazyNamed(() => import('./ProjectProGLDemo'), 'ProjectProGLDemo'),
  },
  {
    id: 'adlume',
    sectionId: 'demo-adlume',
    subItemId: 'adlume',
    shellId: 'adlumegl',
    supportsThemeStudio: true,
    commandTitle: 'AdlumeGL — Satış & Pazarlama Stüdyosu',
    commandSubtitle: 'Haftalık etkinlik takvimi, Target Sales göstergesi, Market Share grafiği ve platform tablosu',
    commandShortcut: 'D A',
    component: lazyNamed(() => import('./AdlumeGLDemo'), 'AdlumeGLDemo'),
  },
  {
    id: 'drivepro',
    sectionId: 'demo-drivepro',
    subItemId: 'drivepro',
    shellId: 'driveprogl',
    commandTitle: 'DriveProGL — Araç Kiralama & Filo Yönetim Paneli',
    commandSubtitle: 'Gerçek PNG araç görselli Fleet Overview, AI Assistant, Rental Batches ve Upcoming Bookings',
    commandShortcut: 'D D',
    component: lazyNamed(() => import('./DriveProGLDemo'), 'DriveProGLDemo'),
  },
  {
    id: 'halden',
    sectionId: 'demo-halden',
    subItemId: 'halden',
    shellId: 'haldengl',
    commandTitle: 'HaldenGL — On-Call Fairness & Nöbet Yönetim Paneli',
    commandSubtitle: 'Lavanta-şeftali degrade Fairness Score grafiği, Nights on Call barları, Night Pages ve akıllı vardiya takası',
    commandShortcut: 'D H',
    component: lazyNamed(() => import('./HaldenGLDemo'), 'HaldenGLDemo'),
  },
  {
    id: 'skillora',
    sectionId: 'demo-skillora',
    subItemId: 'skillora',
    commandTitle: 'SkilloraGL — Stüdyo Öğrenme & Müfredat Paneli',
    commandSubtitle: 'Sıcak terracotta palet, Spotlight müfredat indeksi, aktif sprint checklist, skill telemetry, haftalık takvim ve ödev tablosu',
    commandShortcut: 'D S',
    component: lazyNamed(() => import('./SkilloraGLDemo'), 'SkilloraGLDemo'),
  },
  {
    id: 'nuvesta',
    sectionId: 'demo-nuvesta',
    subItemId: 'nuvesta',
    commandTitle: 'NuvestaGL — Emlak Pazaryeri & Konut Keşif Arayüzü',
    commandSubtitle: '3 kolonlu emlak keşif deneyimi: özel filtre rayı, histogramlı fiyat kaydırıcı, öne çıkan konut kartı, interaktif mahalle haritası ve detay paneli',
    commandShortcut: 'D N',
    component: lazyNamed(() => import('./NuvestaGLDemo'), 'NuvestaGLDemo'),
  },
  {
    id: 'plusgap',
    sectionId: 'demo-plusgap',
    subItemId: 'plusgap',
    shellId: 'plusgapgl',
    commandTitle: 'PlusgapGL — Üniversite Burs & Aid Office Yönetim Paneli',
    commandSubtitle: 'Dönem bazlı burs açığı KPI kartları, 4 yıllık plan halkası, koyu son tarihler kartı ve danışmanlık panosu',
    commandShortcut: 'D G',
    component: lazyNamed(() => import('./PlusgapGLDemo'), 'PlusgapGLDemo'),
  },
  {
    id: 'contentpro',
    sectionId: 'demo-contentpro',
    subItemId: 'contentpro',
    shellId: 'contentprogl',
    commandTitle: 'ContentProGL — İçerik & Şablon Yayın Stüdyosu',
    commandSubtitle: 'Pastel gönderi kartları ızgarası, kategori filtreli şablon oluşturma modalı, durum rozetleri ve içerik arama',
    commandShortcut: 'D K',
    component: lazyNamed(() => import('./ContentProGLDemo'), 'ContentProGLDemo'),
  },
  {
    id: 'taskflow',
    sectionId: 'demo-taskflow',
    subItemId: 'taskflow',
    shellId: 'taskflowgl',
    commandTitle: 'TaskFlowGL — Proje Zaman Çizelgesi & Görev Yönetim Paneli',
    commandSubtitle: '7 günlük etkileşimli Gantt zaman çizelgesi, işaretlenebilir görevler, ekip özeti ve canlı aktivite akışı',
    commandShortcut: 'D W',
    component: lazyNamed(() => import('./TaskFlowGLDemo'), 'TaskFlowGLDemo'),
  },
  {
    id: 'havendesk',
    sectionId: 'demo-havendesk',
    subItemId: 'havendesk',
    shellId: 'havendeskgl',
    commandTitle: 'HavenDeskGL — Emlak Operasyon & Gelir Yönetim Paneli',
    commandSubtitle: 'Sparkline KPI kartları, gelir karşılaştırma grafiği, doluluk oranı halkası, iş emirleri tablosu ve aktivite rayı',
    commandShortcut: 'D V',
    component: lazyNamed(() => import('./HavenDeskGLDemo'), 'HavenDeskGLDemo'),
  },
  {
    id: 'livacord',
    sectionId: 'demo-livacord',
    subItemId: 'livacord',
    commandTitle: 'LivaCord — Kurumsal İletişim & WebRTC Landing Page',
    commandSubtitle: 'TR/EN çok dilli, Liquid Glass arayüzlü, Dual-Mode mimari ve tema uyumlu mockup galerisi',
    commandShortcut: 'D L',
    component: lazyNamed(() => import('./LivaCordGLDemo'), 'LivaCordGLDemo'),
  },
  {
    id: 'dwellio',
    sectionId: 'demo-dwellio',
    subItemId: 'dwellio',
    commandTitle: 'Dwellio — Modern Gayrimenkul & Konut Landing Page',
    commandSubtitle: 'Sıcak espresso-krem paletli emlak vitrini, canlı arama/filtre çubuğu, konut detay modalı ve SSS akordiyonu',
    commandShortcut: 'D E',
    component: lazyNamed(() => import('./DwellioGLDemo'), 'DwellioGLDemo'),
  },
  {
    id: 'cloudsync',
    sectionId: 'demo-cloudsync',
    subItemId: 'cloudsync',
    commandTitle: 'CloudSync — Modern Bulut Depolama SaaS Landing Page',
    commandSubtitle: 'Nano Banana logo/hero/illüstrasyonlar, yüzen senkronizasyon kartları, 6 özellik vitrini ve bülten aboneliği',
    commandShortcut: 'D C',
    component: lazyNamed(() => import('./CloudSyncGLDemo'), 'CloudSyncGLDemo'),
  },
  {
    id: 'agentman',
    sectionId: 'demo-agora',
    subItemId: 'agentman',
    commandTitle: 'AgentMan — Çoklu Ajan Orkestrasyon & Telemetri Merkezi',
    commandSubtitle: 'Dark/Light ve Liquid Glass uyumlu AgentMan çalışma alanı: Conversation, Terminal, Files, Changes, OS sunucu yönetimi ve canlı telemetri',
    commandShortcut: 'D M',
    component: lazyNamed(() => import('./AgoraGLDemo'), 'AgoraGLDemo'),
  },
  {
    id: 'verdantgl',
    sectionId: 'demo-verdantgl',
    subItemId: 'verdantgl',
    commandTitle: 'VerdantGL — Botanik Klinik & Kişisel Sağlık Paneli',
    commandSubtitle: 'Çam yeşili & lime paletli hasta paneli: nabız, uyku, glukoz aralığı, kilo kadranı, ilaç takibi ve randevu planlama rayı',
    commandShortcut: 'D B',
    component: lazyNamed(() => import('./VerdantGLDemo'), 'VerdantGLDemo'),
  },
];

const DEMO_BY_SECTION = new Map<string, DemoRegistryItem>(
  DEMO_REGISTRY.map((item) => [item.sectionId, item]),
);

const DEMO_BY_SHELL = new Map<ConcreteWorkspaceShellId, DemoRegistryItem>();
for (const item of DEMO_REGISTRY) {
  if (item.shellId) {
    DEMO_BY_SHELL.set(item.shellId, item);
  }
}

export function getDemoRegistryItem(
  sectionId: string,
): DemoRegistryItem | undefined {
  return DEMO_BY_SECTION.get(sectionId);
}

export function getDemoTargetForShell(
  shellId: ConcreteWorkspaceShellId,
): { sectionId: DemoSectionId | 'dashboard'; subItemId: string } {
  if (shellId === 'enterprisegl') {
    return { sectionId: 'dashboard', subItemId: 'overview' };
  }
  const match = DEMO_BY_SHELL.get(shellId);
  if (match) {
    return { sectionId: match.sectionId, subItemId: 'overview' };
  }
  return { sectionId: 'dashboard', subItemId: 'overview' };
}
