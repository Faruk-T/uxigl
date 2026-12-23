# Providers & Theme Studio (`ThemeProvider`, `ToastProvider`, `ThemeStudioDrawer`, `ThemeStudioPanel`)

**TR:** Dinamik tema motoru sağlayıcısı (`ThemeProvider`), 5 yönlü bildirim kuyruğu (`ToastProvider`), yüzen Tema Stüdyosu çekmecesi (`ThemeStudioDrawer`) ve gömülebilir Tema Stüdyosu paneli (`ThemeStudioPanel`).  
**EN:** Dynamic theme engine provider (`ThemeProvider`), five-corner toast notification provider (`ToastProvider`), floating Theme Studio drawer (`ThemeStudioDrawer`), and embeddable Theme Studio panel (`ThemeStudioPanel`).

```tsx
import {
  ThemeProvider,
  useTheme,
  ToastProvider,
  useToast,
  ThemeStudioDrawer,
  ThemeStudioPanel,
} from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import {
  ThemeProvider,
  ToastProvider,
  ThemeStudioDrawer,
  Button,
  useToast,
} from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';

function Workspace() {
  const [studioOpen, setStudioOpen] = useState(false);
  const { notify } = useToast();

  return (
    <>
      <Button onClick={() => setStudioOpen(true)}>Tema Stüdyosu / Theme Studio</Button>
      <Button
        variant="tonal"
        onClick={() => notify({ title: 'Kaydedildi / Saved', tone: 'success' })}
      >
        Bildirim Göster / Show Toast
      </Button>
      <ThemeStudioDrawer open={studioOpen} onClose={() => setStudioOpen(false)} />
    </>
  );
}

export function AppRoot() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="sapphire">
      <ToastProvider>
        <Workspace />
      </ToastProvider>
    </ThemeProvider>
  );
}
```

## Props

### `ThemeProvider`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | Required | Tema bağlamını tüketen uygulama ağacı / Application tree consuming theme context |
| `defaultMode` / `defaultPalette` / `defaultRadius` / `defaultShell` | `ThemeMode` / `SeedPaletteId` / `number` / `WorkspaceShellPreset` | `'dark'` / `'sapphire'` / `12` / `'auto'` | Hızlı başlangıç görünüm, palet, yarıçap ve kabuk kısayolları / Shorthand initial theme defaults |
| `initialPreferences` | `Partial<ThemePreferences>` | `undefined` | Ayrıntılı başlangıç tercih nesnesi / Detailed initial preferences object |
| `extraPalettes` | `SeedPaletteDefinition[]` | `undefined` | Uygulamaya özel ek marka paletleri / Custom host-registered brand palettes |
| `availableShells` | `ReadonlyArray<ConcreteWorkspaceShellId>` | `undefined` | Tema Stüdyosu ve OS Tema Ayarları → Görünüm altında gösterilecek kabukların izin listesi (ör. `['osgl', 'flowgl']`). Ayarlanmayan kabuklar gizlenir / Strict allowlist of selectable workspace shells shown in Theme Settings |
| `config` | `UxiGLProjectConfig` | `undefined` | Doğrudan `import uxiglConfig from './uxigl.config.json'` nesnesi. `availableShells`, `shells` veya `screens` alanlarından yalnızca projeye eklenen kabukları otomatik çözer / Project `uxigl.config.json` manifest that automatically restricts selectable shells |
| `initialUserScopeKey` | `string` | `undefined` | Kullanıcı bazlı `localStorage` kapsam anahtarı / Per-user storage scope key |
| `storageAdapter` / `themeEngine` | `IThemeStorageAdapter` / `IThemeEngine` | Built-in | Özel kalıcılık veya CSS değişken motoru (DIP) / Custom persistence or CSS engine injection |

### `ThemeStudioDrawer` & `ThemeStudioPanel`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `open` / `onClose` (`ThemeStudioDrawer`) | `boolean` / `() => void` | Required | Çekmece görünürlüğü ve kapatma geri çağrısı / Drawer open flag and close handler |
| `sidebarVariant` / `onSidebarVariantChange` / `sidebarAccent` / `onSidebarAccentChange` | `SidebarVariant` / callbacks / `string` | `undefined` | Canlı kenar çubuğu modu ve vurgu rengi senkronizasyonu / Live sidebar variant and accent sync |
| `defaultRoleShell` / `onOpenInstitutionBranding` | `ConcreteWorkspaceShellId` / `() => void` | `undefined` | Rol varsayılan kabuğu ve kurumsal marka eylemi / Default role shell and branding callback |
| `themeOverride` (`ThemeStudioPanel`) | `ThemeContextContract` | `useTheme()` | Global temayı değiştirmeden kiracı (tenant) teması düzenleme / Controlled theme context for isolated tenant editing |
| `layout` / `initialTab` (`ThemeStudioPanel`) | `'sidebar' \| 'tabs'` / `'appearance' \| 'colors' \| 'typography' \| 'effects'` | `'sidebar'` / `'appearance'` | İki kolonlu yan menü veya yatay sekme düzeni / Two-column sidebar or horizontal tabs layout |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `ThemeStudioDrawer` `role="dialog"` + `aria-modal="true"`, `Escape` ile kapatma ve dikey WAI-ARIA `tablist` (`ArrowUp`/`ArrowDown`/`Home`/`End`) desteği sunar / Supports modal dialog semantics, `Escape` dismissal, and vertical WAI-ARIA tabs.
- **TR / EN:** `ToastProvider` `useToast()` ve güvenli `useOptionalToast()` kancalarını sunar; `ThemeProvider` ise `useTheme()` ve `useOptionalTheme()` kancalarını dışa aktarır / Both providers expose strict and optional hooks for safe composition.

## Uygulama İçi Kabuk / Tema Kısıtlama (`uxigl.config.json` & `availableShells`)

**[TR]** Canlı vitrin/landing sayfalarında tüm kabuklar listelenebilir; ancak **kendi uygulamanızda yalnızca 2 kabuk/tema ayarladıysanız Tema Ayarları → Görünüm (`WorkspaceShellGallery`) ekranında 3.sü görünmemelidir.** Bunu `uxigl.config.json` dosyanızı doğrudan `<ThemeProvider config={uxiglConfig} />` (veya `<OSGLApp config={uxiglConfig} />`) içine vererek sağlarsınız.

**[EN]** While the showcase portal lists all shells, consumer applications should only display the workspace shells they actually ship. Pass `uxigl.config.json` via `config` (or pass `availableShells` explicitly) to strictly scope `WorkspaceShellGallery`.

```tsx
import uxiglConfig from './uxigl.config.json';
import { ThemeProvider } from 'truncgil-uxigl/core';

// Yalnızca uxigl.config.json içinde tanımlı kabuklar Tema Ayarları'nda görünür
export function AppRoot({ children }: { children: React.ReactNode }) {
  return <ThemeProvider config={uxiglConfig}>{children}</ThemeProvider>;
}
```

### Çözümleme Öncelik Sırası / Resolution Priority
1. **`availableShells` prop'u** (en yüksek öncelik — doğrudan `ConcreteWorkspaceShellId[]` listesi)
2. **`config.availableShells` veya `config.shells`** (`uxigl.config.json` içindeki açık izin listesi)
3. **`config.screens` + `config.modules` / `config.profile`** (`npx truncgil-uxigl add screen:...` ile projeye eklenen ekranlardan otomatik türetilir)
4. **Hiçbiri verilmezse (`undefined`)**: Geriye dönük uyumluluk ve vitrin siteleri için tam katalog gösterilir.
