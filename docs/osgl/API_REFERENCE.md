# OSGL API & Contracts Reference (TR / EN)

> **Parent Guide:** [OSGL Guide](../OSGL_GUIDE.md) · **Source:** `src/features/osgl/OSWorkspaceShell.tsx`

---

## 1. `OSWorkspaceShellProps` API

| Prop | Type | Default | Description (TR / EN) |
| :--- | :--- | :--- | :--- |
| `apps` *(required)* | `OSWorkspaceApp[]` | — | **TR:** Masaüstü, Dock, Üst Menü ve Spotlight (⌘K) modül listesi.<br>**EN:** Application modules shown on Desktop, Dock, Top Bar, and Spotlight. |
| `renderWindowContent` *(required)* | `(appId: string) => React.ReactNode` | — | **TR:** Her pencere ve mobil tam ekran sayfası için içerik üreticisi.<br>**EN:** Content renderer for floating windows and mobile active sheets. |
| `dockAppIds` | `string[]` | First 6 apps | **TR:** Varsayılan sabitlenmiş Dock simgeleri.<br>**EN:** Default pinned Dock app IDs. |
| `widgets` | `OSDesktopWidgetDefinition[]` | `[]` | **TR:** 20px ızgaraya oturan masaüstü widget tanımları.<br>**EN:** Desktop widget definitions snapping to a 20px grid. |
| `storageScopeKey` | `string` | `'default'` | **TR:** `localStorage` kalıcılık kapsam anahtarı (`uxu.osgl.state.v4.<scope>`).<br>**EN:** Scoped persistence key (`uxu.osgl.state.v4.<scope>`). |
| `initialWallpaper` | `OSWallpaperId` | `'dijios-oxford'` | **TR:** Başlangıç WebGL duvar kağıdı.<br>**EN:** Initial WebGL Aurora shader wallpaper. |
| `wallpaperGallery` | `OSWallpaperGalleryItem[]` | `undefined` | **TR:** Host uygulamaya özel küratörlü duvar kağıdı galerisi (`id`, `name`, `url`, `description?`, `badge?`, `isLight?`). `uxiGL` çekirdeği marka-bağımsız kalır; proje duvar kağıtları bu prop ile enjekte edilir.<br>**EN:** Host-provided curated wallpaper gallery injected into OS Theme Studio while keeping `uxiGL` brand-agnostic. |
| `wallpaperGalleryTitle` | `string` | `'Galeri'` | **TR:** OS Tema Stüdyosu → Duvar Kağıdı sekmesinde özel galeri sekmesinin etiket adı.<br>**EN:** Tab label for the curated wallpaper gallery inside OS Theme Studio. |
| `brandLogo` / `brandTitle` / `brandSubtitle` | `ReactNode / string / string` | `'uxiGL'` | **TR:** Üst Menü Çubuğu sol marka alanı.<br>**EN:** Top Menu Bar left brand slot. |
| `headerRightSlot` / `topBannerSlot` | `ReactNode` | `undefined` | **TR:** Üst sağ tepsi önü ve üst çubuk altı özel alanlar.<br>**EN:** Custom slots before the top-right tray or below the Top Menu Bar. |
| `onSwitchToClassic` | `() => void` | `undefined` | **TR:** Klasik arayüz düzenine dönüş geri çağrısı.<br>**EN:** Callback to switch back to classic shell layout. |
| `onOpenGlobalThemeStudio` | `() => void` | `undefined` | **TR:** Global Tema Stüdyosu çekmecesini açma geri çağrısı.<br>**EN:** Callback to open the global Theme Studio drawer. |
| `externalOpenRequest` | `{ appId: string; nonce: number } \| null` | `null` | **TR:** Dışarıdan programatik pencere açma/odaklama tetikleyicisi.<br>**EN:** Programmatic trigger to open/focus a window externally. |

---

## 2. `OSWorkspaceApp` Sözleşmesi / Contract

- `id`, `label`, `shortLabel`: Benzersiz kimlik, tam pencere başlığı ve kısa simge etiketi.
- `googleIcon` / `iconNode`: Material Symbols ikon adı veya özel React ikonu.
- `category` / `gradient`: Üst menü/Spotlight kategori grubu ve canlı ikon gradyanı.
- `badge` / `description`: İkon rozeti ve mobil/Spotlight açıklaması.
- `fullBleed`: `true` olduğunda pencere iç boşluğu kaldırılır (`SheetGL`, `FileManGL`).
- `defaultSize` / `defaultMaximized`: İlk açılış boyutu veya tam ekran başlangıcı.

---

## 3. `OSGLAppProps` Ek Prop'ları / Turnkey Wrapper Props

`<OSGLApp />` tüm `OSWorkspaceShellProps` özelliklerine ek olarak şu üst düzey tema/kabuk kapsamı prop'larını kabul eder:

| Prop | Type | Default | Description (TR / EN) |
| :--- | :--- | :--- | :--- |
| `defaultMode` / `defaultPalette` / `defaultRadius` | `ThemeMode` / `SeedPaletteId` / `number` | `'dark'` / `'cupertino-blue'` / `12` | **TR:** Otomatik oluşturulan `ThemeProvider` başlangıç değerleri.<br>**EN:** Initial defaults when `OSGLApp` auto-mounts `ThemeProvider`. |
| `defaultShell` | `WorkspaceShellPreset` | `'osgl'` | **TR:** Başlangıç çalışma alanı kabuğu.<br>**EN:** Initial active workspace shell. |
| `availableShells` | `ReadonlyArray<ConcreteWorkspaceShellId>` | `undefined` | **TR:** Tema Ayarları → Görünüm galerisinde görünecek kabukları yalnızca bu listeyle sınırlar (ör. `['osgl', 'enterprisegl']`).<br>**EN:** Strictly restricts the shells displayed inside Theme Settings → Appearance. |
| `config` | `UxiGLProjectConfig` | `undefined` | **TR:** `uxigl.config.json` nesnesi (`import uxiglConfig from './uxigl.config.json'`). Projeye eklenen `availableShells` / `screens` listesine göre galeriyi otomatik filtreler.<br>**EN:** Project `uxigl.config.json` manifest used to auto-filter selectable shells. |
| `allowClassicSwitch` | `boolean` | `true` | **TR:** OSGL Masaüstü ↔ Klasik Sidebar geçişini açar/kapatır.<br>**EN:** Enables or disables switching between OSGL Desktop and Classic Sidebar. |
