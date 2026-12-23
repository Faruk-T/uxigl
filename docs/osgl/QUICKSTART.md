# OSGL Quick Start Guide (TR / EN)

> **Parent Guide:** [OSGL Guide](../OSGL_GUIDE.md) · **Live Portal:** `/docs/osgl-workspace`  
> **Primary Exports:** `OSGLApp`, `OSWorkspaceShell` from `truncgil-uxigl`

---

## 1. Genel Bakış / Overview

**[TR]**  
Yeni bir uygulamaya OSGL’nin tüm masaüstü yeteneklerini (pencere yöneticisi, klasörler, Dock, widget’lar, WebGL duvar kağıtları, Tema Stüdyosu, Spotlight ve mobil başlatıcı) eksiksiz taşımak için vitrin kabuğu olan `OSGLTemplate` yerine parametrik **`OSWorkspaceShell`** motorunu (veya tek satır **`OSGLApp`** sarmalayıcısını) kullanın.

**[EN]**  
To carry all OSGL desktop capabilities (WASM window manager, desktop folders, Dock, widgets, WebGL wallpapers, OS Theme Studio, Spotlight, and mobile launcher) into a new application, import **`OSWorkspaceShell`** (or the turnkey **`OSGLApp`**) rather than the showcase demo wrapper `OSGLTemplate`.

---

## 2. Tek Satır Anahtar Teslim Kurulum (`<OSGLApp />`)

`ThemeProvider`, `ToastProvider`, 6 yerleşik masaüstü widget'ı, Global Tema Stüdyosu ve Klasik Sidebar geçişi otomatik dahildir:

```tsx
import { OSGLApp, type OSWorkspaceApp } from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';

const APPS: OSWorkspaceApp[] = [
  {
    id: 'analytics',
    label: 'Canlı Telemetri',
    shortLabel: 'Telemetri',
    googleIcon: 'monitoring',
    category: 'Operasyon',
    gradient: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    defaultOpen: true,
    element: <div>Analytics Content</div>,
  },
];

export function App() {
  return <OSGLApp apps={APPS} storageScopeKey="my-app-os" brandTitle="MyWorkspace" />;
}
```

### Tema Ayarları → Görünüm'de Yalnızca Seçilen Kabukları Gösterme / Scoping Selectable Shells

Uygulamanızda yalnızca izin verdiğiniz kabukların (ör. sadece `OSGL` ve `EnterpriseGL` veya `FlowGL`) Tema Ayarları → Görünüm galerisinde görünmesi için `uxigl.config.json` dosyasını `config` prop'u ile (veya doğrudan `availableShells` ile) geçin:

```tsx
import { OSGLApp } from 'truncgil-uxigl/osgl';
import uxiglConfig from './uxigl.config.json';
import 'truncgil-uxigl/styles';

// 1. Önerilen: uxigl.config.json manifestinden otomatik kısıtlama
export function App() {
  return <OSGLApp config={uxiglConfig} apps={APPS} storageScopeKey="my-app-os" />;
}

// 2. Alternatif: Kod içinden açık liste (sadece bu 2 tema görünür, 3.sü çıkmaz)
export function AppExplicit() {
  return (
    <OSGLApp
      availableShells={['osgl', 'flowgl']}
      apps={APPS}
      storageScopeKey="my-app-os"
    />
  );
}
```

---

## 3. İleri Seviye Parametrik Kurulum (`<OSWorkspaceShell />`)

Özel `ThemeProvider` / `ToastProvider` yapılandırması, harici pencere tetikleyicileri (`externalOpenRequest`) veya özel widget listeleri için `<OSWorkspaceShell />` kullanın:

```tsx
import React, { useState } from 'react';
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

const APPS: OSWorkspaceApp[] = [
  {
    id: 'analytics',
    label: 'Canlı Telemetri',
    shortLabel: 'Telemetri',
    googleIcon: 'monitoring',
    category: 'Operasyon',
    gradient: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    defaultSize: { width: 920, height: 600 },
  },
  {
    id: 'files',
    label: 'FileManGL',
    shortLabel: 'Dosyalar',
    googleIcon: 'folder_open',
    category: 'Depolama',
    gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
    fullBleed: true,
  },
];

const WIDGETS: OSDesktopWidgetDefinition[] = [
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
];

export function App() {
  const [openReq, setOpenReq] = useState<{ appId: string; nonce: number } | null>(null);

  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue">
      <ToastProvider>
        <OSWorkspaceShell
          apps={APPS}
          dockAppIds={['analytics', 'files']}
          widgets={WIDGETS}
          storageScopeKey="my-app-os"
          initialWallpaper="dijios-oxford"
          brandTitle="MyWorkspace"
          brandSubtitle="OSGL"
          externalOpenRequest={openReq}
          onOpenGlobalThemeStudio={() =>
            setOpenReq({ appId: 'os-theme-studio', nonce: Date.now() })
          }
          renderWindowContent={(appId) => <div>Active Module: {appId}</div>}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}
```
