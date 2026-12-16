export interface OsglFeatureCardItem {
  id: string;
  titleTr: string;
  titleEn: string;
  badge: string;
  summaryTr: string;
  summaryEn: string;
  bulletsTr: string[];
  bulletsEn: string[];
}

export const OSGL_FEATURE_PILLARS: OsglFeatureCardItem[] = [
  {
    id: 'windows',
    titleTr: 'WASM Pencere Yöneticisi & Hizalama',
    titleEn: 'WASM Window Manager & Tiling',
    badge: 'osWasmEngine',
    summaryTr:
      'WebAssembly destekli sınır hesaplayıcı ile pürüzsüz sürükleme, 8 yönlü boyutlandırma ve akıllı hizalama.',
    summaryEn:
      'WebAssembly-backed bounds solver with smooth dragging, 8-way resizing, and smart window tiling.',
    bulletsTr: [
      '8 yönlü kenar/köşe boyutlandırma (n, s, e, w, ne, nw, se, sw) ve minimum 380×220px koruma.',
      '12px Manyetik Pencere Boşluğu (WINDOW_MAGNETIC_MARGIN): Serbest pencereler birbirine bitişmez, canlı hizalama kılavuzlarıyla mıknatıslanır.',
      '7 Snap Bölgesi (Maximize, Sol/Sağ Yarı, 4 Köşe Kadran) + başlık çubuğundan sürükleyerek küçültme + Tam Ekran (Esc çıkışı).',
      '4 Düzenleme Modu: Cascade, Grid, Side-by-Side (Yan Yana) ve Quadrants (2×2) + @container osgl-win duyarlı gövde.',
      'Sağ veya Sol pencere kontrol düğmeleri (windowControlsSide) ve uygulama bazlı konum/boyut hafızası (windowBoundsByApp).',
    ],
    bulletsEn: [
      '8-direction edge/corner resizing (n, s, e, w, ne, nw, se, sw) with 380×220px min bounds.',
      '12px Window Magnetic Margin (WINDOW_MAGNETIC_MARGIN): Floating windows snap with live alignment guides instead of touching flush.',
      '7 Snap Zones (Maximize, Left/Right Half, 4 Quadrants) + unmaximize-on-drag + Fullscreen (Esc exit).',
      '4 Arrange Modes: Cascade, Grid, Side-by-Side, and Quadrants (2×2) + @container osgl-win responsive body.',
      'Switchable right or left window controls (windowControlsSide) and persisted bounds (windowBoundsByApp).',
    ],
  },
  {
    id: 'desktop-folders',
    titleTr: 'Masaüstü Izgarası, Klasörler & Sağ Tık',
    titleEn: 'Desktop Grid, Folders & Context Menus',
    badge: 'DesktopGrid',
    summaryTr:
      'Serbest slot ızgarası, çoklu seçim kutusu (marquee), sürükle-bırak klasörleme ve bağlamsal menüler.',
    summaryEn:
      'Free-slot column grid, marquee multi-selection, drag-to-folder grouping, and context menus.',
    bulletsTr: [
      'Sütun öncelikli serbest slot yerleştirme (iconSlots) ve canlı önizlemeli sürükle-bırak.',
      'Boş alana sürükleyerek çoklu simge seçimi (Marquee Selection) ve toplu açma/klasörleme.',
      'Klasör Sistemi: Seçilenlerden klasör oluşturma, simgeyi klasör üstüne bırakma, yeniden adlandırma, 6 renk etiketi ve dağıtma.',
      'Masaüstü sağ tık menüsü + öğe bazlı (app / folder / dock-app) akıllı sağ tık menüsü.',
    ],
    bulletsEn: [
      'Column-major free-slot placement (iconSlots) with live drop preview.',
      'Marquee box multi-selection on empty desktop to batch-open or group apps.',
      'Folder System: Create from selection, drag apps into folders, inline rename, 6 color presets, and dissolve.',
      'Desktop context menu + item-aware context menu for apps, folders, and Dock items.',
    ],
  },
  {
    id: 'dock',
    titleTr: 'Akıllı Alt Dock & Büyütme Efekti',
    titleEn: 'Smart Dock & Magnification',
    badge: 'useDockMagnification',
    summaryTr:
      'İmleç yakınlığına duyarlı macOS tarzı büyüme animasyonu, sürükleyerek sabitleme ve özelleştirici.',
    summaryEn:
      'Cursor-proximity macOS magnification, drag-to-pin, and interactive Dock customizer.',
    bulletsTr: [
      'İmleç mesafesine göre dinamik ölçeklenen simgeler ve açık uygulama gösterge noktası.',
      'Masaüstünden Dock’a sürükleyerek sabitleme ve Dock içi sürükle-bırak sıralama.',
      'Sabitlenmemiş ancak açık olan uygulamaların Dock sağ bölümünde otomatik gösterimi.',
      'Dock Özelleştirici (DockCustomizerPopover) ve hızlı Yan Yana / Izgara / Tümünü Kapat kısayolları.',
    ],
    bulletsEn: [
      'Proximity-based icon magnification and active running-window indicator dots.',
      'Drag desktop icons onto the Dock to pin, and drag within Dock to reorder.',
      'Automatically surfaces running unpinned apps in a separated Dock section.',
      'Built-in DockCustomizerPopover plus quick Side-by-Side / Grid / Close All buttons.',
    ],
  },
  {
    id: 'widgets',
    titleTr: 'Masaüstü Widget Motoru & Odak Sayacı',
    titleEn: 'Desktop Widgets & Focus Timer',
    badge: 'DesktopWidgetsHost',
    summaryTr:
      '20px ızgaraya oturan, özelleştirilebilir yüzeyli ve yerleşik FocusTimerWidget içeren widget altyapısı.',
    summaryEn:
      '20px snap-to-grid widget host with customizable surfaces and built-in FocusTimerWidget.',
    bulletsTr: [
      '16px Manyetik Widget Boşluğu (WIDGET_MAGNETIC_MARGIN): Widget’lar asla bitişik (0–15px) durmaz veya üst üste binmez; canlı kılavuz çizgileriyle hizalanır.',
      'Üst menü satır içi ayar düğmesi ve sağ tık ile WidgetCustomizePopover: Cam / Düz / Tonlu yüzey, 7 vurgu rengi, S/M/L önayarları.',
      'WidgetCustomField ile her widget’a özel seçenek alanları tanımlayabilme.',
      'Hazır FocusTimerWidget: 5/15/25 dk + özel süre, SVG halka, Web Audio API bitiş zili ve otomatik döngü.',
      'Tam ekran veya çakışan pencere açıldığında widget’ların otomatik gizlenmesi.',
    ],
    bulletsEn: [
      '16px Widget Magnetic Margin (WIDGET_MAGNETIC_MARGIN): Widgets never overlap or sit flush (0–15px), snapping with live alignment guides.',
      'Inline Top-Bar settings trigger & right-click WidgetCustomizePopover: Glass / Solid / Tinted surfaces, 7 accent swatches, S/M/L presets.',
      'Extensible WidgetCustomField API for widget-specific user settings.',
      'Built-in FocusTimerWidget: 5/15/25m + custom minutes, SVG ring, Web Audio API chime, and auto-loop.',
      'Auto-hides widgets when a window is maximized, fullscreen, or overlaps the widget column.',
    ],
  },
  {
    id: 'wallpapers-studio',
    titleTr: '7 WebGL Duvar Kağıdı & Tema Ayarları',
    titleEn: '7 WebGL Wallpapers & OS Theme Studio',
    badge: 'os-theme-studio',
    summaryTr:
      'GPU shader arka planları, 4 arka plan modu, 6 simge stili ve yerleşik Sistem Ayarları penceresi.',
    summaryEn:
      'GPU shader wallpapers, 4 background modes, 6 icon styles, and built-in System Settings window.',
    bulletsTr: [
      '7 WebGL Aurora sahnesi: dijios-oxford, sequoia, sonoma, ventura, monterey, bigsur, midnight.',
      '4 Arka Plan Modu: WebGL Aurora, Çift Renkli Gradyan, Düz Renk ve Özel Görsel (URL veya dosya yükleme).',
      '6 Simge Stili (IconBgStyle): vivid, gradient, soft, glass, sun, mono + 44–84px boyut ayarı.',
      'Otomatik eklenen "os-theme-studio" penceresi: 6 kategori (Görünüm, Duvar Kağıdı, Masaüstü & Dock, Simgeler, Yazı Tipi, Performans & Sıfırla).',
    ],
    bulletsEn: [
      '7 WebGL Aurora scenes: dijios-oxford, sequoia, sonoma, ventura, monterey, bigsur, midnight.',
      '4 Background Modes: WebGL Aurora, Dual-Color Gradient, Solid Color, and Custom Image (URL or file upload).',
      '6 Icon Styles (IconBgStyle): vivid, gradient, soft, glass, sun, mono + 44–84px size slider.',
      'Auto-injected "os-theme-studio" app with 6 tabs (Appearance, Wallpaper, Desktop & Dock, Icons, Typography, Performance & Reset).',
    ],
  },
  {
    id: 'menubar-mobile-storage',
    titleTr: 'Üst Menü, Spotlight (⌘K), Mobil & Kalıcılık',
    titleEn: 'Top Bar, Spotlight (⌘K), Mobile & Storage',
    badge: 'MobileLauncher',
    summaryTr:
      'Duyarlı mobil başlatıcı, klavye komut paleti, cihaz önizleme anahtarı ve kapsamlı localStorage kaydı.',
    summaryEn:
      'Responsive mobile launcher, keyboard command palette, device preview toggle, and scoped storage.',
    bulletsTr: [
      'TopMenuBar: Kategoriye göre gruplanmış Uygulamalar, Pencere, Görünüm, Widget menüleri ve canlı saat.',
      'Spotlight (Ctrl/Cmd + K): Tüm modüller ve pencere düzeni komutları için anlık arama.',
      'MobileLauncher: Mobil ekranlarda veya önizleme modunda arama çubuklu ana ekran ve tam ekran MobileActiveSheet.',
      'İzole Kalıcılık: storageScopeKey ile her uygulama için ayrı durum (v4) ve widget verisi (v2) saklama.',
    ],
    bulletsEn: [
      'TopMenuBar: Category-grouped Apps, Window, View, Widgets dropdowns, and live menu bar clock.',
      'Spotlight (Ctrl/Cmd + K): Instant search across all apps and window arrangement commands.',
      'MobileLauncher: Touch-friendly home screen with search, Dock, and full-screen MobileActiveSheet.',
      'Scoped Persistence: Isolated per-app state (v4) and widget data (v2) via storageScopeKey.',
    ],
  },
];
