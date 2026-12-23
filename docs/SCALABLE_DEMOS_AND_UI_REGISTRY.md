# uxiGL Ölçeklenebilir Demo Mimarisi & Seçici UI Registry Rehberi
# uxiGL Scalable Demo Architecture & Selective UI Registry Guide

> **TR / EN Bilingual Technical Specification** — Bu doküman, `truncgil-uxigl` ekosisteminin **100+ demoya kadar performans kaybı olmadan ölçeklenme mimarisini**, **seçici ekran/blok kurulum (Selective UI Registry)** metodolojisini ve geliştiricilerin yalnızca istedikleri arayüzleri projelerine nasıl dahil edebileceklerini ayrıntılı biçimde açıklar.

---

## 1. Temel Mimari Prensipler / Core Architectural Principles

| Prensip / Principle | Türkçe Açıklama | English Description |
| :--- | :--- | :--- |
| **1. Motoru Paketle, Arayüzleri Seç-Al** | Çekirdek bileşenler (`core`, `liquid-glass`, `sheet`, `fileman`, `osgl`) NPM paketi olarak güncellenir; ekranlar (`screen:*`) ve atomik bloklar (`block:*`) ise seçici kaynak kopyalama (`cli add`) ile projeye alınır. | Core engines stay versioned via NPM subpaths, while full screens (`screen:*`) and atomic blocks (`block:*`) are selectively copied into consumer projects via CLI. |
| **2. Sıfır Eager Import (Constant Initial Bundle)** | Hiçbir canlı demo `src/App.tsx` veya root `src/index.ts` içine statik import edilmez. Tüm demolar `React.lazy()` ile route-bazlı ayrı JS + CSS chunk'larına bölünür. | Demos are never statically imported into `src/App.tsx` or root `src/index.ts`. Every demo is dynamically code-split into its own JS + CSS chunk on demand. |
| **3. Tek Doğruluk Kaynağı (Single Source of Truth)** | Route çözümleme (`demoRoutes.ts`), lazy yükleyiciler (`demoRegistry.ts`) ve CLI seçici envanteri (`registry/ui-registry.json`) merkezi kayıt sisteminden beslenir. | Routing (`demoRoutes.ts`), lazy loaders (`demoRegistry.ts`), and the CLI manifest (`registry/ui-registry.json`) are driven by centralized registries. |
| **4. Props-First (`View` + `Demo` Ayrımı)** | Demo ekranları ve alt blokları dışarıdan kendi API verisini `props` ile kabul eder; prop verilmezse varsayılan vitrin verisine düşer. | Screens and blocks accept real API data via optional `props`, falling back to showcase data only when omitted. |
| **5. Görsel & DOM Ölçeklenebilirliği** | Landing marquee'de yalnızca ilk 3 öncelikli kart eager yüklenir; diğer tüm kartlar ve 3× klonlar `loading="lazy" decoding="async"` kullanır. 20+ demo eşiğinde marquee otomatik 14 öne çıkan kartla sınırlanır. | Only the first 3 primary cards load eagerly; all other cards and 3× marquee clones use `loading="lazy" decoding="async"`. Beyond 20 demos, the marquee caps at 14 featured highlights while all demos stay browsable in category grids. |
| **6. %100 Geriye Dönük Uyumluluk** | Mevcut `truncgil-uxigl` importları, subpath'ler, `RouteService` alias'ları ve eski CLI komutları kırılmadan çalışmaya devam eder. | All existing `truncgil-uxigl` imports, subpath exports, `RouteService` aliases, and CLI commands remain 100% backward-compatible. |

---

## 2. Ölçülen Performans Kazanımları / Measured Performance Impact

| Metrik / Metric | Öncesi (Eager 18 Demo) | Sonrası (Lazy Registry) | İyileşme / Improvement |
| :--- | :--- | :--- | :--- |
| İlk Açılış Ana JS (`index-*.js`) | **1,333.6 KB** | **91.3 KB** (gzip: `27.3 KB`) | **−93.1%** |
| İlk Açılış Ana CSS (`index-*.css`) | **465.0 KB** | **315.5 KB** (gzip: `49.6 KB`) | **−32.2%** (demo CSS'leri izole chunk'larda) |
| `src/App.tsx` Satır Sayısı | **1,610 satır** | **430 satır** | Modüler & Open/Closed uyumlu |
| Seçilebilir CLI Envanteri | Yok | **19 Ekran + 107 Atomik Blok** | Kullanılmayan demo = **0 KB** |

---

## 3. Seçici Ekran & Blok Kullanımı (CLI) / Selective Screen & Block CLI

Bir geliştirici tüm demoları değil, **yalnızca seçtiği ekranları veya alt blokları** projesine dahil etmek istediğinde aşağıdaki komutları kullanır:

### 3.1. Kullanılabilir Ekranları ve Blokları Listeleme / Listing Available Targets

```bash
# Tüm seçilebilir tam ekranları listele (dosya sayısı, blok sayısı, peer gereksinimi)
npx truncgil-uxigl list screens

# Tüm atomik UI bloklarını listele (107+ blok)
npx truncgil-uxigl list blocks

# Yalnızca belirli bir ekranın alt bloklarını listele
npx truncgil-uxigl list blocks skillora
npx truncgil-uxigl list blocks nuvesta
```

### 3.2. Yalnızca İstenen Ekranı veya Bloğu Projeye Ekleme / Adding Selected Screens or Blocks

```bash
# Sadece Skillora ekranını projenize kopyala (diğer 18 demo projeye hiç girmez)
npx truncgil-uxigl add screen:skillora

# Birden fazla ekranı tek komutta al
npx truncgil-uxigl add screen:skillora screen:nuvesta

# Tüm ekran yerine yalnızca seçtiğiniz atomik blokları alın
npx truncgil-uxigl add block:skillora-calendar-panel block:nuvesta-filter-rail

# Özel hedef klasör ve önizleme (--dry-run) ile çalıştırın
npx truncgil-uxigl add screen:havendesk --dir=src/ui/havendesk --dry-run

# Mevcut dosyaların üzerine yazmak için --overwrite kullanın
npx truncgil-uxigl add screen:skillora --overwrite
```

### 3.3. CLI Kopyalama Sırasında Otomatik Yapılan İşlemler / What the CLI Automates

1. **Seçici Dosya Kopyalama:** `registry/ui-registry.json` manifestinden yalnızca seçilen ekranın veya bloğun kendi `.tsx`, `.ts` ve `.css` dosyalarını kopyalar.
2. **Otomatik Import Dönüşümü (`rewriteImportsForConsumer`):** Monorepo içi göreli importları otomatik olarak genel paket alt yollarına çevirir:
   * `../../providers/ThemeProvider` → `'truncgil-uxigl/core'`
   * `../../components/primitives` → `'truncgil-uxigl/core'`
   * `../../components/liquid-glass` → `'truncgil-uxigl/liquid-glass'`
   * `../../core/...` & `../../hooks/...` → `'truncgil-uxigl/core'`
3. **Peer Bağımlılık Tespiti:** Seçilen ekran `sheetgl`, `filemangl` veya `@ui-sdk/react` kullanıyorsa kurulum özetinde eksik peer paketlerini açıkça bildirir; kullanmıyorsa `none required (core only)` raporlar.
4. **Geriye Dönük Uyumluluk:** `npx truncgil-uxigl add sheet fileman liquid-glass` gibi eski modül ekleme komutları aynen çalışmaya devam eder.

---

## 4. Uygulama İçi Tema Ayarlarında Sadece Seçilen Kabukları Gösterme (`uxigl.config.json`)

Canlı vitrinde tüm demolar listelenebilir; ancak **kendi uygulamanızda yalnızca 2 kabuk/tema ayarladıysanız Tema Ayarları → Görünüm (`WorkspaceShellGallery`) ekranında 3.sü asla görünmemelidir.**

Bunu `uxigl.config.json` dosyanızı doğrudan `<ThemeProvider>` veya `<OSGLApp>` içine vererek tek satırda sağlarsınız (`npx truncgil-uxigl install` ve `npx truncgil-uxigl add screen:...` bu dosyayı otomatik günceller):

```json
// uxigl.config.json
{
  "profile": "osgl",
  "availableShells": ["osgl", "flowgl"],
  "screens": ["flow-workspace"]
}
```

```tsx
import React from 'react';
import { OSGLApp } from 'truncgil-uxigl/osgl';
import uxiglConfig from './uxigl.config.json';
import 'truncgil-uxigl/styles';

export function App() {
  // Tema Ayarları -> Görünüm altında yalnızca uxigl.config.json'daki 2 kabuk görünür
  return <OSGLApp config={uxiglConfig} apps={APPS} />;
}
```

Alternatif olarak doğrudan `availableShells={['osgl', 'enterprisegl']}` prop'u da geçebilirsiniz.

### Çözümleme Öncelik Sırası / Resolution Priority
1. **`availableShells` prop'u** (`<ThemeProvider availableShells={[...]} />` veya `<OSGLApp availableShells={[...]} />`) — en yüksek öncelik.
2. **`config.availableShells` / `config.shells`** (`uxigl.config.json` içindeki açık izin listesi).
3. **`config.screens` + `config.modules` / `config.profile`** (`npx truncgil-uxigl add screen:...` ile eklenen ekranlardan otomatik eşlenir).
4. **Hiçbiri verilmezse (`undefined`)**: Vitrin/landing siteleri ve geriye dönük uyumluluk için tam katalog gösterilir.

### Desteklenen Kabuk ID & Alias Eşleşmeleri (`resolveShellIdAlias`)
| `uxigl.config.json` Değeri (`screens` / `availableShells`) | Çözümlenen `ConcreteWorkspaceShellId` |
| :--- | :--- |
| `osgl`, `os`, `macos`, `macosgl` | `osgl` |
| `enterprisegl`, `enterprise`, `classic` | `enterprisegl` |
| `flowgl`, `flow`, `flow-workspace` | `flowgl` |
| `tesseragl`, `tessera` | `tesseragl` |
| `cargogl`, `cargo` | `cargogl` |
| `synthgl`, `synth` | `synthgl` |
| `projectprogl`, `projectpro`, `project-pro` | `projectprogl` |
| `adlumegl`, `adlume` | `adlumegl` |
| `driveprogl`, `drivepro`, `drive-pro` | `driveprogl` |
| `haldengl`, `halden` | `haldengl` |
| `plusgapgl`, `plusgap` | `plusgapgl` |
| `contentprogl`, `contentpro`, `content-pro` | `contentprogl` |
| `taskflowgl`, `taskflow`, `task-flow` | `taskflowgl` |
| `havendeskgl`, `havendesk`, `haven-desk` | `havendeskgl` |

---

## 5. Props-First Kullanım Örneği / Props-First Consumer Usage

Kopyaladığınız veya import ettiğiniz ekranları kendi API verinizle doğrudan bağlayabilirsiniz:

```tsx
import React from 'react';
import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { SkilloraGLDemo } from './components/uxigl/SkilloraGLDemo';
import 'truncgil-uxigl/styles';

export function MyLearningPortal({ apiCourses, apiAssignments }) {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue">
      <ToastProvider>
        <SkilloraGLDemo
          curriculum={apiCourses}
          assignments={apiAssignments}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}
```

---

## 5. Yeni Demo Ekleme Kontrol Listesi / Adding a New Demo Checklist

Yeni bir demo veya ekran eklerken sistemin yavaşlamaması için aşağıdaki 4 adımı izleyin:

1. **Modüler Klasör & Props-First Tasarım:** Ekranı `src/features/demos/<name>/` altında alt bileşenler + sınıf önekli izole CSS dosyaları olarak oluşturun; ana bileşen veri props'larını opsiyonel (`?`) kabul etsin.
2. **Merkezi Kayıt (Sıfır Eager Import):**
   * Route ve alias bilgisini `src/core/registry/demoRoutes.ts` içine ekleyin.
   * Lazy yükleyiciyi (`lazyNamed(() => import('./<Name>GLDemo'), '<Name>GLDemo')`) `src/features/demos/demoRegistry.ts` içine ekleyin.
   * `src/App.tsx` veya root `src/index.ts` içine statik `import` **eklemeyin**.
3. **Registry Manifestini Güncelleme:**
   ```bash
   npm run generate:registry
   ```
4. **Görsel Optimizasyonu & Doğrulama:**
   ```bash
   npm run optimize:previews
   ./commands/run-test-all.bat --no-pause
   npm run build
   ```
