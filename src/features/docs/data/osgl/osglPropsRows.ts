import type { DocPropRow } from '../../types';

interface BilingualPropSpec {
  name: string;
  type: string;
  defaultValue: string;
  required?: boolean;
  descriptionTr: string;
  descriptionEn: string;
}

function toDocPropRows(
  specs: readonly BilingualPropSpec[],
  isTR: boolean
): DocPropRow[] {
  return specs.map((spec) => ({
    name: spec.name,
    type: spec.type,
    defaultValue: spec.defaultValue,
    required: spec.required,
    description: isTR ? spec.descriptionTr : spec.descriptionEn,
  }));
}

const OSGL_SPATIAL_HELPER_SPECS: readonly BilingualPropSpec[] = [
  {
    name: 'WIDGET_MAGNETIC_MARGIN / resolveWidgetOverlaps',
    type: '16 / (items, vh, margin?) => Record<string, WidgetPosition>',
    defaultValue: '16px',
    descriptionTr:
      'Masaüstü widget’larının üst üste binmesini veya bitişik (0–15px) kalmasını önler; her iki widget arasında en az 16px manyetik boşluk korur.',
    descriptionEn:
      'Prevents desktop widgets from overlapping or sitting flush (0–15px), enforcing at least a 16px magnetic breathing margin.',
  },
  {
    name: 'computeWidgetMagneticSnap / computeWidgetResizeMagneticSnap',
    type: '(params) => { x, y, guides }',
    defaultValue: 'threshold: 14px',
    descriptionTr:
      'Sürükleme ve boyutlandırma sırasında komşu widget’larla 16px manyetik boşluk ve sol/sağ/üst/alt kenar hizası ile canlı kılavuz çizgileri üretir.',
    descriptionEn:
      'Computes 16px magnetic margin snaps, sibling edge alignments, and live MagneticGuideLine guides during widget drag and resize.',
  },
  {
    name: 'WINDOW_MAGNETIC_MARGIN / computeWindowMagneticSnap',
    type: '12 / (params) => { x, y, guides }',
    defaultValue: '12px (threshold: 14px)',
    descriptionTr:
      'Serbest pencereler taşınırken veya 8 yönden boyutlandırılırken komşu pencerelerle 12px manyetik boşluk ve kenar hizalaması sağlar.',
    descriptionEn:
      'Snaps floating windows to a 12px magnetic margin or clean edge alignment against sibling windows during drag and 8-way resize.',
  },
  {
    name: 'RESIZE_HANDLE_SPECS / computeResizedWindowBounds',
    type: "ReadonlyArray<ResizeHandleSpec> ('n'|'s'|'e'|'w'|'ne'|'nw'|'se'|'sw')",
    defaultValue: 'min 380×220px',
    descriptionTr:
      '4 kenar ve 4 köşe dahil 8 yönlü pencere boyutlandırma tutamaçları ve karşı kenarı sabitleyen sınır çözücüsü.',
    descriptionEn:
      '8-directional edge and corner window resize handle specifications and opposite-edge anchored bounds solver.',
  },
  {
    name: 'detectEdgeSnapZone / computeSnapBounds',
    type: "'maximize' | 'left-half' | 'right-half' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'",
    defaultValue: 'dockVisible: false',
    descriptionTr:
      '7 ekran kenarı/köşesi yapışma bölgesini algılar; Dock görünürken alt çubuğu ezmeden 12px manyetik boşluklu yerleşim üretir.',
    descriptionEn:
      'Detects all 7 screen-edge and quadrant snap zones, preserving Dock clearance and 12px magnetic margins when Dock is visible.',
  },
];

const OSGL_SHELL_PROP_SPECS: readonly BilingualPropSpec[] = [
  {
    name: 'apps',
    type: 'OSWorkspaceApp[]',
    defaultValue: '—',
    required: true,
    descriptionTr: 'Masaüstünde, Dock’ta, Üst Menüde ve Spotlight (⌘K) aramasında görünecek uygulama modülleri.',
    descriptionEn: 'Application modules displayed on the Desktop, Dock, Top Menu Bar, and Spotlight (⌘K).',
  },
  {
    name: 'renderWindowContent',
    type: '(appId: string) => React.ReactNode',
    defaultValue: '—',
    required: true,
    descriptionTr: 'Açık pencere veya mobil tam ekran sayfası içinde render edilecek içerik üreticisi.',
    descriptionEn: 'Renderer function returning the React content for each floating window or mobile sheet.',
  },
  {
    name: 'dockAppIds',
    type: 'string[]',
    defaultValue: 'İlk 6 app',
    descriptionTr: 'Varsayılan olarak alt Dock çubuğuna sabitlenecek uygulama kimlikleri.',
    descriptionEn: 'Default app IDs pinned to the bottom Dock bar.',
  },
  {
    name: 'widgets',
    type: 'OSDesktopWidgetDefinition[]',
    defaultValue: '[]',
    descriptionTr: 'Masaüstü sağ tarafında 20px ızgaraya oturan, sürüklenip boyutlandırılabilen widget tanımları.',
    descriptionEn: 'Draggable, resizable desktop widget definitions snapping to a 20px grid.',
  },
  {
    name: 'storageScopeKey',
    type: 'string',
    defaultValue: "'default'",
    descriptionTr: 'localStorage kalıcılığını uygulama/oturum bazında izole eden anahtar (uxu.osgl.state.v4.<scope>).',
    descriptionEn: 'Isolates localStorage persistence per app or tenant (uxu.osgl.state.v4.<scope>).',
  },
  {
    name: 'initialWallpaper',
    type: 'OSWallpaperId',
    defaultValue: "'dijios-oxford'",
    descriptionTr: "Başlangıç WebGL duvar kağıdı ('dijios-oxford' | 'sequoia' | 'sonoma' | 'ventura' | 'monterey' | 'bigsur' | 'midnight').",
    descriptionEn: "Initial WebGL shader wallpaper ('dijios-oxford' | 'sequoia' | 'sonoma' | 'ventura' | 'monterey' | 'bigsur' | 'midnight').",
  },
  {
    name: 'brandLogo / brandTitle / brandSubtitle',
    type: 'ReactNode / string / string',
    defaultValue: "'uxiGL'",
    descriptionTr: 'Üst Menü Çubuğu sol tarafındaki marka logosu, başlığı ve alt etiketi.',
    descriptionEn: 'Brand logo, title, and subtitle rendered on the left side of the Top Menu Bar.',
  },
  {
    name: 'headerRightSlot / topBannerSlot',
    type: 'ReactNode',
    defaultValue: 'undefined',
    descriptionTr: 'Üst çubuk sağ sistem tepsisi önüne veya üst çubuk altına eklenen özel slotlar.',
    descriptionEn: 'Custom slots injected before the top-right tray or directly below the Top Menu Bar.',
  },
  {
    name: 'onSwitchToClassic / onOpenGlobalThemeStudio',
    type: '() => void',
    defaultValue: 'undefined',
    descriptionTr: 'Klasik görünüme dönüş veya global Tema Stüdyosu çekmecesini açma geri çağrıları.',
    descriptionEn: 'Callbacks to switch back to classic shell or open the global Theme Studio drawer.',
  },
  {
    name: 'externalOpenRequest',
    type: '{ appId: string; nonce: number } | null',
    defaultValue: 'null',
    descriptionTr: 'Dış bileşenlerden programatik olarak bir pencere açmak/öne getirmek için tetikleyici.',
    descriptionEn: 'Programmatic trigger to open or focus a window from outside OSWorkspaceShell.',
  },
];

const OSGL_APP_MODEL_SPECS: readonly BilingualPropSpec[] = [
  {
    name: 'id / label / shortLabel',
    type: 'string',
    defaultValue: '—',
    required: true,
    descriptionTr: 'Benzersiz uygulama kimliği, tam pencere başlığı ve masaüstü/Dock kısa etiketi.',
    descriptionEn: 'Unique app ID, full window title, and compact label for Desktop/Dock.',
  },
  {
    name: 'googleIcon / iconNode',
    type: 'string / ReactNode',
    defaultValue: '—',
    required: true,
    descriptionTr: 'Material Symbols ikon adı veya özel React SVG/Lucide ikon düğümü.',
    descriptionEn: 'Google Material Symbols icon name or optional custom React icon node.',
  },
  {
    name: 'category / gradient',
    type: 'string',
    defaultValue: '—',
    required: true,
    descriptionTr: 'Üst menü ve Spotlight gruplama kategorisi ile varsayılan canlı simge gradyanı.',
    descriptionEn: 'Grouping category for Top Menu/Spotlight and default vivid icon gradient.',
  },
  {
    name: 'badge / description',
    type: 'string',
    defaultValue: 'undefined',
    descriptionTr: 'Simge rozeti (ör. "Yeni", "3") ve mobil/Spotlight alt açıklaması.',
    descriptionEn: 'Optional badge pill on the icon and subtitle in Spotlight/mobile launcher.',
  },
  {
    name: 'fullBleed',
    type: 'boolean',
    defaultValue: 'false',
    descriptionTr: 'true olduğunda pencere iç boşluğunu kaldırır (SheetGL, FileManGL gibi tam tuval uygulamalar için).',
    descriptionEn: 'Removes inner padding for edge-to-edge apps like SheetGL or FileManGL.',
  },
  {
    name: 'defaultSize / defaultMaximized',
    type: '{ width, height } / boolean',
    defaultValue: '780×540 / false',
    descriptionTr: 'Pencere ilk açıldığında kullanılacak başlangıç boyutu veya tam ekran başlangıç tercihi.',
    descriptionEn: 'Initial window dimensions or maximized state when opened for the first time.',
  },
];

export function getOsglSpatialHelpersRows(isTR: boolean): DocPropRow[] {
  return toDocPropRows(OSGL_SPATIAL_HELPER_SPECS, isTR);
}

export function getOsglShellPropsRows(isTR: boolean): DocPropRow[] {
  return toDocPropRows(OSGL_SHELL_PROP_SPECS, isTR);
}

export function getOsglAppModelRows(isTR: boolean): DocPropRow[] {
  return toDocPropRows(OSGL_APP_MODEL_SPECS, isTR);
}
