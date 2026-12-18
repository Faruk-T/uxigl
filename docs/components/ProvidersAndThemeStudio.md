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
