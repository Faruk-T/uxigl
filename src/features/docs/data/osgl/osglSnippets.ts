export const OSGL_FULL_INTEGRATION_SNIPPET = `import React, { useState } from 'react';
import {
  ThemeProvider,
  ToastProvider,
  OSWorkspaceShell,
  FocusTimerWidget,
  FOCUS_TIMER_SIZE_PRESETS,
  FOCUS_TIMER_CUSTOM_FIELDS,
  type OSWorkspaceApp,
  type OSDesktopWidgetDefinition,
} from 'truncgil-uxigl';

const MY_APPS: OSWorkspaceApp[] = [
  {
    id: 'analytics',
    label: 'Canlı Telemetri',
    shortLabel: 'Telemetri',
    googleIcon: 'monitoring',
    category: 'Operasyon',
    gradient: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    description: 'Sistem metrikleri ve canlı performans panosu',
    defaultSize: { width: 920, height: 600 },
  },
  {
    id: 'files',
    label: 'FileManGL Gezgini',
    shortLabel: 'Dosyalar',
    googleIcon: 'folder_open',
    category: 'Depolama',
    gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
    fullBleed: true,
    defaultMaximized: false,
  },
];

const MY_WIDGETS: OSDesktopWidgetDefinition[] = [
  {
    id: 'focus-timer',
    labelTr: 'Odak Sayacı',
    labelEn: 'Focus Timer',
    defaultEnabled: true,
    defaultSize: { width: 360, height: 190 },
    sizePresets: FOCUS_TIMER_SIZE_PRESETS,
    customFields: FOCUS_TIMER_CUSTOM_FIELDS,
    render: (ctx) => <FocusTimerWidget ctx={ctx} storageScopeKey="my-app-os" />,
  },
  {
    id: 'quick-kpi',
    labelTr: 'Hızlı Özet',
    labelEn: 'Quick Summary',
    defaultEnabled: true,
    defaultSize: { width: 300, height: 140 },
    render: (ctx) => (
      <div style={{ ...ctx.cardStyle, padding: 14, height: '100%' }}>
        <div style={{ fontWeight: 700, fontSize: 13 }}>
          {ctx.customPrefs?.customTitle || (ctx.locale === 'tr' ? 'Hızlı Özet' : 'Quick Summary')}
        </div>
        <button type="button" onClick={() => ctx.openSideBySide('analytics', 'files')}>
          {ctx.locale === 'tr' ? 'Yan Yana Aç' : 'Open Side-by-Side'}
        </button>
      </div>
    ),
  },
];

export function MyOSApp() {
  const [openReq, setOpenReq] = useState<{ appId: string; nonce: number } | null>(null);

  return (
    <ThemeProvider defaultMode="dark" defaultPalette="ocean">
      <ToastProvider>
        <OSWorkspaceShell
          apps={MY_APPS}
          dockAppIds={['analytics', 'files']}
          widgets={MY_WIDGETS}
          storageScopeKey="my-app-os"
          initialWallpaper="dijios-oxford"
          brandTitle="MyWorkspace"
          brandSubtitle="OSGL v2"
          externalOpenRequest={openReq}
          onSwitchToClassic={() => console.log('Switch to classic layout')}
          onOpenGlobalThemeStudio={() => setOpenReq({ appId: 'os-theme-studio', nonce: Date.now() })}
          renderWindowContent={(appId) => {
            if (appId === 'analytics') return <div>Analytics Module</div>;
            if (appId === 'files') return <div>FileManGL Module</div>;
            return null;
          }}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}`;

export const OSGL_WIDGET_PERSISTENCE_SNIPPET = `import {
  loadOSGLState,
  saveOSGLState,
  loadOSGLWidgetData,
  saveOSGLWidgetData,
  buildScopedOSGLKey,
} from 'truncgil-uxigl';

// 1. OSGL masaüstü durumunu oku / kaydet (anahtar: uxu.osgl.state.v4.<scopeKey>)
const current = loadOSGLState('my-app-os');
saveOSGLState('my-app-os', { ...current, dockVisible: true });

// 2. Özel widget verisini oku / kaydet (anahtar: uxu.osgl.widget.v2.<scopeKey>.<widgetKey>)
const savedNotes = loadOSGLWidgetData<string[]>('sticky_notes', [], 'my-app-os');
saveOSGLWidgetData('sticky_notes', [...savedNotes, 'Yeni görev'], 'my-app-os');`;

export const OSGL_MAGNETIC_AND_WINDOW_OPS_SNIPPET = `import {
  WIDGET_MAGNETIC_MARGIN, // 16px minimum breathing room between widgets
  WINDOW_MAGNETIC_MARGIN, // 12px magnetic margin between floating/snapped windows
  RESIZE_HANDLE_SPECS,    // 8-way resize handles: n, s, e, w, ne, nw, se, sw
  resolveWidgetOverlaps,
  computeWidgetMagneticSnap,
  computeWindowMagneticSnap,
  computeSnapBounds,
} from 'truncgil-uxigl';

// 1. Widget'ların bitişik (0-15px) durmasını engeller; en az 16px nefes payı bırakır
const resolvedWidgets = resolveWidgetOverlaps(
  [
    { id: 'focus-timer', pos: { x: 1020, y: 280 }, size: { width: 360, height: 180 }, locked: true },
    { id: 'daily-flow', pos: { x: 1080, y: 460 }, size: { width: 300, height: 220 } },
  ],
  900
);
// resolvedWidgets['daily-flow'].y === 476 (280 + 180 + WIDGET_MAGNETIC_MARGIN)

// 2. Pencere sürüklemede 12px manyetik boşluk + komşu kenar hizalama kılavuzları üretir
const windowSnap = computeWindowMagneticSnap({
  rawX: 656,
  rawY: 44,
  winW: 600,
  winH: 480,
  siblings: [{ x: 40, y: 44, width: 600, height: 480 }],
  vw: 1440,
  vh: 900,
  dockVisible: true,
});
// windowSnap.x === 652 (640 + WINDOW_MAGNETIC_MARGIN), windowSnap.guides -> MagneticGuideLine[]

// 3. Dock açıkken 4 köşe kadran ve yarı ekran snap sınırları 12px dış/iç boşluk korur
const topLeftBounds = computeSnapBounds('top-left', 1440, 900, true);`;
