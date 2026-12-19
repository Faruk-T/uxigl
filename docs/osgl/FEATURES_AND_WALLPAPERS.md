# OSGL Features, Widgets & WebGL Wallpapers (TR / EN)

> **Parent Guide:** [OSGL Guide](../OSGL_GUIDE.md)

---

## 1. WASM Pencere Yöneticisi (`osWasmEngine` & `useWindowManager`)
- **8 Yönlü Boyutlandırma:** `n`, `s`, `e`, `w`, `ne`, `nw`, `se`, `sw` tutamaçları (min `380×220px`).
- **7 Snap Bölgesi:** `maximize`, `left-half`, `right-half`, `top-left`, `top-right`, `bottom-left`, `bottom-right`.
- **4 Düzenleme Modu:** `cascade`, `grid`, `side-by-side`, `quadrants` (2×2).
- **Kontrol Tarafı (`windowControlsSide`):** `'right'` (Windows/Linux) veya `'left'` (macOS trafik ışıkları).
- **Kalıcı Pencere Boyutları:** `windowBoundsByApp` + viewport yeniden boyutlandırma koruması (`clampWindowToViewport`).

---

## 2. Masaüstü Izgarası, Klasörler & Sağ Tık Menüleri
- **Serbest Slot Izgarası (`DesktopGrid`):** Sütun öncelikli `iconSlots` yerleşimi, canlı bırakma önizlemesi ve sürükle-bırak sıralama.
- **Marquee Çoklu Seçim:** Boş alana sürükleyerek birden fazla uygulamayı seçme, topluca açma veya klasörleme.
- **Klasör Sistemi (`DesktopFolderPopoverModal`):** Seçili uygulamalardan veya boş alandan klasör oluşturma, simgeyi klasör üzerine bırakma, satır içi adlandırma, 6 renk etiketi (`FOLDER_COLOR_PRESETS`) ve klasörü masaüstüne dağıtma.
- **Bağlamsal Menüler (`ContextMenu` & `ItemContextMenu`):** Masaüstü, uygulama simgesi, klasör ve Dock simgesi için ayrı akıllı sağ tık menüleri.

---

## 3. Akıllı Dock (`Dock`, `DockCustomizerPopover`, `useDockMagnification`)
- İmleç mesafesine duyarlı macOS büyütme animasyonu ve açık pencere gösterge noktaları.
- Masaüstünden Dock’a sürükleyerek sabitleme, Dock içi sürükle-bırak sıralama.
- Sabitlenmemiş açık uygulamaların Dock sağ bölümünde otomatik gösterimi.
- Hızlı Yan Yana / Izgara / Tümünü Kapat eylemleri ve `DockCustomizerPopover`.

---

## 4. Masaüstü Widget’ları & `FocusTimerWidget`
- **20px Izgara:** `WIDGET_GRID_STEP = 20`, genişlik `220–560px`, yükseklik `96–540px`.
- **Özelleştirme (`WidgetCustomizePopover`):** `glass | solid | tinted` yüzey, 7 vurgu rengi (`WIDGET_ACCENT_SWATCHES`), özel başlık, `small | medium | large` önayarları ve `WidgetCustomField` seçenekleri.
- **Otomatik Gizleme:** Tam ekran/büyütülmüş veya widget alanıyla çakışan pencere açıldığında widget’lar otomatik gizlenir.
- **Yerleşik `FocusTimerWidget`:** 5/15/25 dk + sınırsız özel dakika, SVG ilerleme halkası, Web Audio API zil sesi ve otomatik döngü.

---

## 5. WebGL Duvar Kağıtları & OS Tema Stüdyosu (`os-theme-studio`)
- **7 WebGL Sahnesi (`OSWallpaperId`):** `dijios-oxford`, `sequoia`, `sonoma`, `ventura`, `monterey`, `bigsur`, `midnight`.
- **4 Arka Plan Modu (`BgMode`):** `aurora`, `gradient`, `solid`, `image` (URL, dosya yükleme veya host `wallpaperGallery` koleksiyonu).
- **Host Özel Galeri (`wallpaperGallery`):** `OSWallpaperGalleryItem[]` listesi verildiğinde Tema Stüdyosu → Duvar Kağıdı bölümünde `Özel Görsel` yanında otomatik olarak galeri sekmesi açılır; `isLight: true` olan duvar kağıtlarında masaüstü metin kontrastı otomatik olarak koyu renge uyarlanır.
- **6 Simge Stili (`IconBgStyle`):** `vivid`, `gradient`, `soft`, `glass`, `sun`, `mono` + `44–84px` boyut ayarı.
- **Otomatik `os-theme-studio` Penceresi:** Görünüm, Duvar Kağıdı, Masaüstü & Dock, Simgeler, Yazı Tipi, Performans & Sıfırla sekmeleri.

---

## 6. Üst Menü, Spotlight (`⌘K`), Mobil Başlatıcı & Kalıcılık
- **TopMenuBar:** Kategori gruplu Uygulamalar, Pencere, Görünüm, Widget menüleri, cihaz önizleme (`auto | desktop | mobile`) ve canlı saat.
- **Spotlight (`Ctrl/Cmd + K`):** Tüm uygulamalar ve pencere düzeni komutları için `CommandPalette`.
- **MobileLauncher & MobileActiveSheet:** Mobil ekranlarda arama çubuklu ana ekran, Dock ve tam ekran uygulama sayfası.
- **İzole Kalıcılık Yardımcıları:** `loadOSGLState`, `saveOSGLState` (`uxu.osgl.state.v4.<scope>`) ve `loadOSGLWidgetData`, `saveOSGLWidgetData` (`uxu.osgl.widget.v2.<scope>.<widget>`).

---

## 7. Bağımsız WebGL Aurora Arka Planı (`OSAuroraCanvas`)

**[TR]** `OSWorkspaceShell` kullanmadan herhangi bir hero, vitrin veya tam ekran konteynere OSGL WebGL Aurora arka planını eklemek için `OSAuroraCanvas` bileşenini kullanabilirsiniz. `ThemeProvider` içindeyken `resolvedMode` değerini tek kaynak olarak izler; görünüm dışındayken (`IntersectionObserver`) veya `prefers-reduced-motion: reduce` aktifken GPU döngüsünü otomatik duraklatır.  
**[EN]** Use `OSAuroraCanvas` to mount the official OSGL WebGL Aurora backdrop inside any hero or full-bleed container without `OSWorkspaceShell`. It follows `ThemeProvider.resolvedMode` as its single source of truth and automatically pauses rendering when offscreen (`IntersectionObserver`) or when `prefers-reduced-motion: reduce` is enabled.

```tsx
import { OSAuroraCanvas } from 'truncgil-uxigl';

export function HeroBackdrop() {
  return (
    <section className="relative min-h-[420px] overflow-hidden">
      <OSAuroraCanvas lightWallpaper="bigsur" darkWallpaper="midnight" veil />
      <div className="relative z-10 p-8">Hero Content</div>
    </section>
  );
}
```

| Prop | Type | Default | Description (TR / EN) |
| :--- | :--- | :--- | :--- |
| `lightWallpaper` | `OSWallpaperId` | `'bigsur'` | **TR:** Aydınlık modda kullanılan WebGL paleti.<br>**EN:** WebGL wallpaper preset used in Light mode. |
| `darkWallpaper` | `OSWallpaperId` | `'midnight'` | **TR:** Karanlık modda kullanılan WebGL paleti.<br>**EN:** WebGL wallpaper preset used in Dark mode. |
| `veil` | `boolean` | `true` | **TR:** WCAG metin okunabilirliği için aurora üzerine yarı saydam kontrast tülü ekler.<br>**EN:** Renders a subtle translucent contrast veil over the aurora for WCAG legibility. |
| `className` | `string` | `''` | **TR:** Dış kapsayıcıya eklenen özel CSS sınıfları.<br>**EN:** Extra CSS classes applied to the outer container. |
