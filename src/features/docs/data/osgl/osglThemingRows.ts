export interface OsglThemingRow {
  group: string;
  values: readonly string[];
  separator: ', ' | ' | ';
  notes: string;
}

interface BilingualThemingRow {
  group: string;
  values: readonly string[];
  separator: ', ' | ' | ';
  notesTr: string;
  notesEn: string;
}

const OSGL_THEMING_SPECS: readonly BilingualThemingRow[] = [
  {
    group: 'OSWallpaperId',
    values: [
      'dijios-oxford',
      'sequoia',
      'sonoma',
      'ventura',
      'monterey',
      'bigsur',
      'midnight',
    ],
    separator: ', ',
    notesTr: '7 adet WebGL GLSL Aurora sahnesi (performans modunda CSS fallback).',
    notesEn: '7 WebGL GLSL Aurora shaders with CSS gradient fallback in performance mode.',
  },
  {
    group: 'BgMode',
    values: ['aurora', 'gradient', 'solid', 'image'],
    separator: ' | ',
    notesTr: 'Shader, çift renkli özel gradyan, düz renk veya URL/dosya yükleme görseli.',
    notesEn: 'Shader, dual-color custom gradient, solid color, or URL/uploaded image.',
  },
  {
    group: 'IconBgStyle',
    values: ['vivid', 'gradient', 'soft', 'glass', 'sun', 'mono'],
    separator: ' | ',
    notesTr: '6 simge arka plan stili + 44–84px boyut kaydırıcısı + özel ikon/dolgu rengi.',
    notesEn: '6 icon surface styles + 44–84px size slider + custom icon/background colors.',
  },
  {
    group: 'QualityMode',
    values: ['quality', 'performance'],
    separator: ' | ',
    notesTr: 'quality: WebGL + blur(26px); performance: düşük GPU yükü için statik arka plan.',
    notesEn: 'quality: WebGL + blur(26px); performance: disables heavy shader/blur for low-power devices.',
  },
  {
    group: 'TopMenuBar Tokens',
    values: [
      '--osgl-bar-control-height',
      '--osgl-bar-control-radius',
      '--osgl-bar-control-padding-x',
      '--osgl-bar-control-font-size',
      '--osgl-bar-control-font-weight',
      '--osgl-bar-control-gap',
      '--osgl-bar-pill-bg',
      '--osgl-bar-pill-hover-bg',
      '--osgl-bar-pill-border',
      '--osgl-bar-pill-hover-border',
      '--osgl-bar-fg',
    ],
    separator: ', ',
    notesTr:
      'OSGL üst menü çubuğuna (headerRightSlot) eklenen Select / Input kontrollerinin yükseklik, kenarlık, dolgu ve renklerini proje bazlı özelleştirir.',
    notesEn:
      'Customizes height, radius, padding, and surface/foreground colors of Select / Input controls inside OSGL top menubar (headerRightSlot).',
  },
];

export function getOsglThemingRows(isTR: boolean): OsglThemingRow[] {
  return OSGL_THEMING_SPECS.map((spec) => ({
    group: spec.group,
    values: spec.values,
    separator: spec.separator,
    notes: isTR ? spec.notesTr : spec.notesEn,
  }));
}
