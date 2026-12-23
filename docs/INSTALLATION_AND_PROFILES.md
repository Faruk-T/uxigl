# uxiGL Parametreli Kurulum, Profiller ve Modüler Performans Rehberi

> **TR / EN Guide:** `truncgil-uxigl` tüm vitrin demolarını ve kurumsal modülleri korurken, projenizin ihtiyacına göre **yalnızca gereken bağımlılıkları indiren** ve **yalnızca kullanılan modülleri bundle'a alan** parametreli bir kurulum sistemine sahiptir.

---

## 1. Hızlı Başlangıç: İhtiyacına Göre Tek Komutla Kurulum

`truncgil-uxigl` mevcut tüm uygulamalarla **%100 geriye dönük uyumlu** kalacak şekilde `sheetgl`, `filemangl` ve `@ui-sdk/*` paketlerini doğrudan desteklerken, **parametreli CLI profilleri** ve **Subpath Exports** (`truncgil-uxigl/core`, `truncgil-uxigl/landing` vb.) sayesinde projenizin **tarayıcı (production) bundle'ına yalnızca seçtiğiniz modüllerin girmesini** sağlar:

```bash
# 1. Sadece Landing Page (Tarayıcı bundle'ına sheetgl, filemangl, demos 0 KB girer)
npx truncgil-uxigl install --profile=landing

# 2. Sadece Çekirdek UI Bileşenleri & Tema Motoru
npx truncgil-uxigl install --profile=core

# 3. SaaS Uygulaması (Core + Landing + 8 Sayfa Şablonu + Theme Studio)
npx truncgil-uxigl install --profile=saas

# 4. SaaS + WebGL2 Liquid Glass
npx truncgil-uxigl install --profile=saas --with=liquid-glass

# 5. Kurumsal Panel (SheetGL + FileManGL + Liquid Glass + Şablonlar)
npx truncgil-uxigl install --profile=enterprise

# 6. Kurumsal Panel ama FileManGL olmadan
npx truncgil-uxigl install --profile=enterprise --without=fileman

# 7. OSGL Masaüstü Çalışma Alanı (Pencere yöneticisi, Dock, Widget'lar, Aurora)
npx truncgil-uxigl install --profile=osgl

# 8. Tüm Modüller + Tüm Vitrin Demoları
npx truncgil-uxigl install --profile=full
```

Kurulum yapmadan önce sistemin tam olarak ne indireceğini görmek için `--dry-run` kullanın:

```bash
npx truncgil-uxigl install --profile=landing --dry-run
```

---

## 2. Kurulum Profilleri Matrisi (`--profile`)

| Profil | Dahil Edilen Modüller | İndirilen Opsiyonel Paketler | Kullanım Senaryosu |
| :--- | :--- | :--- | :--- |
| `landing` | `core`, `landing` | **Yok (0 ek paket)** | Ürün tanıtım / pazarlama açılış sayfası (`LandingGLTemplate`) |
| `core` | `core` | **Yok (0 ek paket)** | Temel UI bileşenleri, formlar, kartlar, tema ve token motoru |
| `saas` | `core`, `landing`, `templates`, `theme-studio` | **Yok (0 ek paket)** | Login, Pricing, Kanban, Settings, Profile, Invoice, Status sayfaları |
| `enterprise` | `core`, `templates`, `theme-studio`, `sheet`, `fileman`, `liquid-glass` | `sheetgl`, `filemangl`, `@ui-sdk/core`, `@ui-sdk/react` | Veri yoğun ERP / CRM / SRE yönetim panelleri |
| `osgl` | `core`, `osgl`, `theme-studio`, `liquid-glass` | `sheetgl`, `@ui-sdk/core`, `@ui-sdk/react` | Masaüstü benzeri yüzen pencereli uygulama kabuğu (`OSGLApp`) |
| `full` | Tüm modüller + `demos` | `sheetgl`, `filemangl`, `@ui-sdk/core`, `@ui-sdk/react` | Tüm vitrin demoları (`FlowGL`, `CargoGL`, `SynthGL`, `TesseraGL`, `OSGL`) |

---

## 3. CLI Parametre Referansı

### `npx truncgil-uxigl install [options]`

| Parametre | Kısa | Örnek | Açıklama |
| :--- | :--- | :--- | :--- |
| `--profile=<id>` | `-p` | `--profile=landing` | Başlangıç profilini seçer (`landing`, `core`, `saas`, `enterprise`, `osgl`, `full`). |
| `--with=<csv>` | `-m` | `--with=sheet,liquid-glass` | Profilin üzerine ek modül(ler) ve gerekli npm paketlerini ekler. |
| `--without=<csv>` | — | `--without=fileman` | Profilden istemediğiniz modülleri ve paketlerini çıkarır (`core` çıkarılamaz). |
| `--pm=<manager>` | — | `--pm=pnpm` | Paket yöneticisini zorlar (`npm`, `pnpm`, `yarn`, `bun`). Boşsa lockfile'dan otomatik algılar. |
| `--dry-run` | — | `--dry-run` | Kurulum çalıştırmadan planı, paket listesini ve `uxigl.config.json` önizlemesini gösterir. |
| `--no-scaffold` | — | `--no-scaffold` | Başlangıç `.tsx` bileşeni oluşturmadan yalnızca paket kurulumu ve config kaydı yapar. |
| `--out=<path>` | `-o` | `--out=src/pages/Landing.tsx` | Oluşturulacak başlangıç bileşeni için özel dosya yolu belirler. |

### Sonradan Modül Ekleme (`add`) ve Listeleme (`profiles`)

Projeye `landing` profiliyle başlayıp ileride `SheetGL` veya `FileManGL` eklemek isterseniz:

```bash
# Mevcut uxigl.config.json manifestini okur ve yalnızca yeni gereken paketleri kurar
npx truncgil-uxigl add sheet fileman

# Tüm profilleri, modülleri ve subpath import yollarını terminalde listeler
npx truncgil-uxigl profiles
```

### Seçici Ekran & Atomik Blok Ekleme (`list` & `add screen:/block:`)

Tüm demoları projeye dahil etmek yerine **yalnızca beğendiğiniz ekranları veya tekil alt blokları** kaynak kodu olarak kendi projenize kopyalayabilirsiniz (import yolları otomatik olarak `truncgil-uxigl/core` biçimine dönüştürülür):

```bash
# Kullanılabilir 19 ekranı ve 107 atomik bloğu listele
npx truncgil-uxigl list screens
npx truncgil-uxigl list blocks skillora

# Yalnızca Skillora ekranını kopyala (diğer demolar 0 KB)
npx truncgil-uxigl add screen:skillora

# Yalnızca belirli alt blokları özel klasöre kopyala
npx truncgil-uxigl add block:skillora-calendar-panel block:nuvesta-filter-rail --dir=src/ui

# Değişiklik yapmadan kopyalanacak dosyaları önizle
npx truncgil-uxigl add screen:nuvesta --dry-run
```

Ayrıntılı mimari prensipler için bkz: [Ölçeklenebilir Demo Mimarisi & Seçici UI Registry Rehberi](./SCALABLE_DEMOS_AND_UI_REGISTRY.md).

---

## 4. Modüler Alt Yol (Subpath Exports) Haritası

Bundle boyutunu minimumda tutmak için ana barrel (`truncgil-uxigl`) yerine doğrudan ihtiyacınız olan alt yoldan import edin:

| Subpath Import | Modül ID | Gerekli Opsiyonel Paket | İçerik |
| :--- | :--- | :--- | :--- |
| `truncgil-uxigl/core` | `core` | Yok | `ThemeProvider`, `ToastProvider`, Primitives, Core Composites, Token & Servisler |
| `truncgil-uxigl/landing` | `landing` | Yok | `LandingGLTemplate`, varsayılan veriler, tipler, `useInfiniteMarquee` |
| `truncgil-uxigl/templates` | `templates` | Yok | `LandingGLTemplate`, `LoginPage`, `RegisterPage`, `PricingPage`, `ProfilePage`, `InvoicePage`, `KanbanPage`, `StatusPage`, `EnterpriseSettingsPage` |
| `truncgil-uxigl/theme-studio` | `theme-studio` | Yok | `ThemeStudioDrawer`, `ThemeStudioPanel`, `WorkspaceShellGallery` |
| `truncgil-uxigl/liquid-glass` | `liquid-glass` | `@ui-sdk/core`, `@ui-sdk/react` | `LiquidGlassProvider` ve 21 `Glass*` bileşeni |
| `truncgil-uxigl/sheet` | `sheet` | `sheetgl` | `SheetGLGridAdapter` (WebGL/Canvas DataGrid) |
| `truncgil-uxigl/fileman` | `fileman` | `filemangl` | `FileManGLExplorerAdapter`, `ensureFileManGLStyleLayer` |
| `truncgil-uxigl/osgl` | `osgl` | `sheetgl` | `OSGLApp`, `OSWorkspaceShell`, widget'lar, `WebGLAuroraCanvas` |
| `truncgil-uxigl/demos` | `demos` | Tümü | `EnterpriseGLTemplate`, `FlowGLTemplate`, `CargoGLTemplate`, `SynthGLTemplate`, `OSGLTemplate`, `TesseraGLTemplate` |
| `truncgil-uxigl/styles` | — | Yok | CSS tasarım tokenları ve tema stilleri |

> **Geriye Dönük Uyumluluk:** `import { ... } from 'truncgil-uxigl'` (ana giriş noktası) tüm mevcut projelerle %100 uyumlu olarak çalışmaya devam eder.

---

## 5. Landing Page Kullanım Örneği (Sıfır Gereksiz Yük)

```tsx
import React from 'react';
import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { LandingGLTemplate } from 'truncgil-uxigl/landing';
import 'truncgil-uxigl/styles';

export function App() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue" defaultRadius={12}>
      <ToastProvider>
        <LandingGLTemplate
          brandName="Acme Cloud"
          brandTagline="v2.0"
          hero={{
            eyebrow: 'Yeni Sürüm',
            title: 'Hızlı ve Ölçeklenebilir Bulut Altyapısı',
            subtitle: 'Yalnızca landing modülü ile yüksek Lighthouse performansı.',
            primaryCtaLabel: 'Ücretsiz Dene',
            secondaryCtaLabel: 'Canlı Demo',
          }}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}
```

---

## 6. Maksimum Performans İçin En İyi Uygulamalar

1. **Subpath import kullanın:** `truncgil-uxigl` yerine `truncgil-uxigl/core` + `truncgil-uxigl/landing` import edin; böylece Vite/Webpack/Next.js kullanılmayan demo ve adaptör kodlarını bundle'a hiç almaz.
2. **Ağır motorları lazy-load edin:** Aynı uygulamada hem Landing hem Dashboard varsa, `SheetGLGridAdapter` veya `FileManGLExplorerAdapter` bileşenlerini `React.lazy(() => import('truncgil-uxigl/sheet'))` ile yalnızca ilgili rota açıldığında yükleyin.
3. **`uxigl.config.json` dosyasını repoda tutun:** CLI `install` ve `add` komutları seçili profili bu dosyada saklar; ekip arkadaşları ve CI süreçleri hangi modüllerin aktif olduğunu tek dosyadan görür.
4. **Build boyutu kontrolü:** Kütüphane geliştiricileri yayın öncesi `npm run pack:check` ile `.tgz` boyutunu doğrulamalıdır (`public/demos` görselleri ve `.map` dosyaları NPM paketine dahil edilmez).
