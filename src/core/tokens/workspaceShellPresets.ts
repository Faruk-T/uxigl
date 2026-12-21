import type {
  BorderContrastPreset,
  ConcreteWorkspaceShellId,
  SeedPaletteId,
  SidebarLayoutVariant,
  ThemePreferences,
  UIDensity,
  WorkspaceShellPreset,
} from '../contracts/ThemeContract';

export interface WorkspaceShellPresetSpec {
  id: ConcreteWorkspaceShellId;
  name: string;
  badge: string;
  shortDesc: string;
  demoRoute: string;
  recommended: {
    sidebarVariant?: SidebarLayoutVariant;
    sidebarWidth?: number;
    sidebarStackedWidth?: number;
    density?: UIDensity;
    customRadiusPx?: number;
    borderContrast?: BorderContrastPreset;
    glassIntensity?: number;
    seedPalette?: SeedPaletteId;
  };
}

export const WORKSPACE_SHELL_CATALOG: ReadonlyArray<WorkspaceShellPresetSpec> = [
  {
    id: 'osgl',
    name: 'OSGL',
    badge: 'OS & Yüzen Pencere',
    shortDesc:
      'WebGL Aurora duvar kağıtları, masaüstü simgeleri, alt Dock, canlı widget ve çoklu yüzen pencereler.',
    demoRoute: '/demos/osgl',
    recommended: {
      customRadiusPx: 12,
      glassIntensity: 78,
    },
  },
  {
    id: 'enterprisegl',
    name: 'EnterpriseGL',
    badge: 'Veri Yoğun',
    shortDesc:
      'Açık sol modül ağacı, kompakt satır yoğunluğu, KPI metrik kartları ve tam genişlikli kurumsal yönetim paneli.',
    demoRoute: '/dashboard/overview',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 256,
      density: 'compact',
      customRadiusPx: 8,
      borderContrast: 'standard',
      glassIntensity: 60,
      seedPalette: 'cupertino-blue',
    },
  },
  {
    id: 'flowgl',
    name: 'FlowGL',
    badge: 'Clean & Ferah UI',
    shortDesc:
      'Daha az çizgi, daha büyük yuvarlatılmış kartlar ve yüksek boşluk oranıyla yormayan sade çalışma arayüzü.',
    demoRoute: '/demos/flow-workspace',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 244,
      density: 'spacious',
      customRadiusPx: 18,
      borderContrast: 'subtle',
      glassIntensity: 68,
      seedPalette: 'cupertino-blue',
    },
  },
  {
    id: 'tesseragl',
    name: 'TesseraGL',
    badge: 'İkon Rayı & Ağaç',
    shortDesc:
      'Sol dar ikon rayı + seçili grubun modül ağacı, merkez ⌘K arama barı ve çok sütunlu çalışma alanı.',
    demoRoute: '/demos/tessera',
    recommended: {
      sidebarVariant: 'dual-column',
      sidebarWidth: 276,
      density: 'comfortable',
      customRadiusPx: 8,
      borderContrast: 'standard',
      glassIntensity: 55,
      seedPalette: 'graphite-mono',
    },
  },
  {
    id: 'cargogl',
    name: 'CargoGL',
    badge: 'Operasyon & Akış',
    shortDesc:
      'Dikey ikon şeridi, üst çubukta hızlı renk noktaları + arama ve operasyonel takip için dengeli kart düzeni.',
    demoRoute: '/demos/cargogl',
    recommended: {
      sidebarVariant: 'stacked-vertical',
      sidebarStackedWidth: 96,
      density: 'comfortable',
      customRadiusPx: 14,
      borderContrast: 'subtle',
      glassIntensity: 72,
      seedPalette: 'emerald-mint',
    },
  },
  {
    id: 'synthgl',
    name: 'SynthGL',
    badge: 'Modern Stüdyo',
    shortDesc:
      'Kapalı kompakt ikon rayı, açılır kategori menüsü ve yüksek cam derinlikli modern stüdyo arayüzü.',
    demoRoute: '/demos/synthgl',
    recommended: {
      sidebarVariant: 'mini-rail',
      density: 'comfortable',
      customRadiusPx: 16,
      borderContrast: 'subtle',
      glassIntensity: 88,
      seedPalette: 'material-violet',
    },
  },
  {
    id: 'projectprogl',
    name: 'ProjectProGL',
    badge: 'Proje & Toplant\u0131',
    shortDesc:
      'A\u00e7\u0131k mor tonlu kart panosu: sol men\u00fc, \u00fcst sekmeler, KPI sparkline kartlar\u0131, toplant\u0131 takvimi ve T\u00fcrkiye bayra\u011fl\u0131 m\u00fc\u015fteri haritas\u0131.',
    demoRoute: '/demos/projectpro',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 216,
      density: 'comfortable',
      customRadiusPx: 20,
      borderContrast: 'subtle',
      glassIntensity: 70,
      seedPalette: 'material-violet',
    },
  },
  {
    id: 'adlumegl',
    name: 'AdlumeGL',
    badge: 'Sat\u0131\u015f & Pazarlama',
    shortDesc:
      'Koyu dikey ikon \u00e7ubu\u011fu, \u00fcst hap men\u00fc, haftal\u0131k takvim, hedef g\u00f6stergesi, pazar payı grafi\u011fi ve platform tablosu.',
    demoRoute: '/demos/adlume',
    recommended: {
      sidebarVariant: 'mini-rail',
      density: 'comfortable',
      customRadiusPx: 22,
      borderContrast: 'subtle',
      glassIntensity: 65,
      seedPalette: 'material-violet',
    },
  },
  {
    id: 'driveprogl',
    name: 'DriveProGL',
    badge: 'Filo & Kiralama',
    shortDesc:
      'Araç kiralama & filo zaman çizelgesi, AI asistan komutları, kiralama partileri ve yaklaşan rezervasyon kartları.',
    demoRoute: '/demos/drivepro',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 236,
      density: 'comfortable',
      customRadiusPx: 14,
      borderContrast: 'subtle',
      glassIntensity: 68,
      seedPalette: 'emerald-mint',
    },
  },
  {
    id: 'haldengl',
    name: 'HaldenGL',
    badge: 'On-Call & Nöbet',
    shortDesc:
      'Pastel tonlu nöbet adalet panosu, 12 haftalık eğri, vardiya dağılımı ve tek tıkla vardiya takas masası.',
    demoRoute: '/demos/halden',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 236,
      density: 'comfortable',
      customRadiusPx: 16,
      borderContrast: 'subtle',
      glassIntensity: 70,
      seedPalette: 'sunset-coral',
    },
  },
  {
    id: 'plusgapgl',
    name: 'PlusgapGL',
    badge: 'Eğitim & Burs',
    shortDesc:
      'Dönem bazlı KPI kartları, 4 yıllık plan halkası, koyu son tarihler kartı ve kayıt tutma bar şeritleri.',
    demoRoute: '/demos/plusgap',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 240,
      density: 'comfortable',
      customRadiusPx: 14,
      borderContrast: 'subtle',
      glassIntensity: 66,
      seedPalette: 'emerald-mint',
    },
  },
  {
    id: 'contentprogl',
    name: 'ContentProGL',
    badge: 'İçerik Stüdyosu',
    shortDesc:
      '5 kolonlu gönderi ızgarası, kategori filtreli şablon seçici modalı, çoklu seçim ve anlık durum filtreleri.',
    demoRoute: '/demos/contentpro',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 236,
      density: 'comfortable',
      customRadiusPx: 16,
      borderContrast: 'subtle',
      glassIntensity: 72,
      seedPalette: 'material-violet',
    },
  },
  {
    id: 'taskflowgl',
    name: 'TaskFlowGL',
    badge: 'Gantt & Görev',
    shortDesc:
      '7 günlük etkileşimli Gantt zaman çizelgesi, seçilebilir gün işaretçisi, görev listesi ve canlı ekip akışı.',
    demoRoute: '/demos/taskflow',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 236,
      density: 'comfortable',
      customRadiusPx: 14,
      borderContrast: 'subtle',
      glassIntensity: 66,
      seedPalette: 'cupertino-blue',
    },
  },
  {
    id: 'havendeskgl',
    name: 'HavenDeskGL',
    badge: 'Emlak & Operasyon',
    shortDesc:
      'Koyu lacivert mimari kenar çubuğu, sparkline KPI kartları, doluluk halkası, iş emirleri ve aktivite rayı.',
    demoRoute: '/demos/havendesk',
    recommended: {
      sidebarVariant: 'standard',
      sidebarWidth: 240,
      density: 'comfortable',
      customRadiusPx: 12,
      borderContrast: 'standard',
      glassIntensity: 62,
      seedPalette: 'cupertino-blue',
    },
  },
];

/**
 * Filters `WORKSPACE_SHELL_CATALOG` by an optional host-configured allowlist.
 * Preserves the exact order supplied in `availableShells`.
 */
export function filterWorkspaceShellCatalog(
  availableShells?: ReadonlyArray<ConcreteWorkspaceShellId>
): ReadonlyArray<WorkspaceShellPresetSpec> {
  if (!availableShells || availableShells.length === 0) {
    return WORKSPACE_SHELL_CATALOG;
  }
  const byId = new Map(WORKSPACE_SHELL_CATALOG.map((spec) => [spec.id, spec]));
  const seen = new Set<ConcreteWorkspaceShellId>();
  const filtered: WorkspaceShellPresetSpec[] = [];
  for (const id of availableShells) {
    if (seen.has(id)) continue;
    const spec = byId.get(id);
    if (spec) {
      seen.add(id);
      filtered.push(spec);
    }
  }
  return filtered.length > 0 ? filtered : WORKSPACE_SHELL_CATALOG;
}

export function normalizeConcreteShellId(
  preset: WorkspaceShellPreset | undefined,
  roleDefault: ConcreteWorkspaceShellId = 'enterprisegl'
): ConcreteWorkspaceShellId {
  if (!preset || preset === 'auto') return roleDefault;
  if (preset === 'classic') return 'enterprisegl';
  const exists = WORKSPACE_SHELL_CATALOG.some((s) => s.id === preset);
  return exists ? preset : roleDefault;
}

export function getWorkspaceShellSpec(
  shellId: ConcreteWorkspaceShellId
): WorkspaceShellPresetSpec {
  return (
    WORKSPACE_SHELL_CATALOG.find((s) => s.id === shellId) ?? WORKSPACE_SHELL_CATALOG[1]
  );
}

export function applyWorkspaceShellPresetToPreferences(
  prev: ThemePreferences,
  nextShell: WorkspaceShellPreset
): ThemePreferences {
  if (nextShell === 'auto') {
    return { ...prev, workspaceShell: 'auto' };
  }
  const concreteId = normalizeConcreteShellId(nextShell, 'enterprisegl');
  const spec = getWorkspaceShellSpec(concreteId);
  const rec = spec.recommended;
  const hasLockedCustomBrand = Boolean(prev.customPrimaryHex || prev.tenantBrandHex);

  return {
    ...prev,
    workspaceShell: concreteId,
    ...(rec.sidebarVariant ? { sidebarVariant: rec.sidebarVariant } : {}),
    ...(typeof rec.sidebarWidth === 'number' ? { sidebarWidth: rec.sidebarWidth } : {}),
    ...(typeof rec.sidebarStackedWidth === 'number'
      ? { sidebarStackedWidth: rec.sidebarStackedWidth }
      : {}),
    ...(rec.density ? { density: rec.density } : {}),
    ...(typeof rec.customRadiusPx === 'number' ? { customRadiusPx: rec.customRadiusPx } : {}),
    ...(rec.borderContrast ? { borderContrast: rec.borderContrast } : {}),
    ...(typeof rec.glassIntensity === 'number' ? { glassIntensity: rec.glassIntensity } : {}),
    ...(!hasLockedCustomBrand && rec.seedPalette ? { seedPalette: rec.seedPalette } : {}),
  };
}
