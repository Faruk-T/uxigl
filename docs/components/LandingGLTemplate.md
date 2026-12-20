# LandingGLTemplate

> **Import Path:** `import { LandingGLTemplate } from 'truncgil-uxigl/landing';` (veya `truncgil-uxigl`)
> **Install Profile:** `npx truncgil-uxigl install --profile=landing`

`LandingGLTemplate`, hiçbir WebGL/DataGrid (`sheetgl`, `filemangl`, `@ui-sdk/*`) bağımlılığı gerektirmeyen, Light/Dark tema uyumlu, tam responsive ve erişilebilir (WCAG AA) modüler açılış sayfası şablonudur.

---

## Kullanım / Usage

```tsx
import { ThemeProvider, ToastProvider } from 'truncgil-uxigl/core';
import { LandingGLTemplate } from 'truncgil-uxigl/landing';
import 'truncgil-uxigl/styles';

export function ProductLanding() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue">
      <ToastProvider>
        <LandingGLTemplate
          brandName="NovaApp"
          hero={{
            eyebrow: 'Beta Açıldı',
            title: 'Ekipler İçin Yeni Nesil Çalışma Alanı',
            subtitle: 'Saniyeler içinde kurulum, sıfır gereksiz bağımlılık.',
            primaryCtaLabel: 'Hemen Başla',
            onPrimaryCta: () => console.log('start'),
          }}
        />
      </ToastProvider>
    </ThemeProvider>
  );
}
```

---

## Props Tablosu (`LandingGLTemplateProps`)

| Prop | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `brandName` | `string` | `'uxiGL'` | Üst çubuktaki marka adı |
| `brandTagline` | `string` | `'Design System'` | Marka alt etiketi |
| `logo` | `React.ReactNode` | `<UXILogo size={30} />` | Özel logo bileşeni |
| `navLinks` | `LandingNavLink[]` | Özellikler / Planlar / SSS | Üst gezinme bağlantıları (`[]` ile gizlenebilir) |
| `showThemeToggle` | `boolean` | `true` | `ThemeProvider` varsa Light/Dark geçiş butonu gösterir |
| `hero` | `Partial<LandingHeroConfig>` | `DEFAULT_LANDING_HERO` | Hero başlık, alt başlık, CTA butonları ve `mediaSlot` |
| `metrics` | `LandingMetricItem[]` | 4 örnek metrik | Hero altı metrik şeridi (`[]` ile gizlenir) |
| `featuresTitle` | `string` | `'Neden Modüler Mimari?'` | Özellikler bölüm başlığı |
| `featuresSubtitle` | `string` | Varsayılan açıklama | Özellikler alt başlığı |
| `features` | `LandingFeatureItem[]` | 3 örnek kart | 3 kolonlu özellik kartları (`[]` ile gizlenir) |
| `pricingTitle` | `string` | `'Şeffaf ve Ölçeklenebilir Planlar'` | Fiyatlandırma bölüm başlığı |
| `pricingTiers` | `LandingPricingTier[]` | 3 plan kartı | Plan kartları (`[]` ile gizlenir) |
| `faqTitle` | `string` | `'Sıkça Sorulan Sorular'` | SSS bölüm başlığı |
| `faqItems` | `LandingFaqItem[]` | 3 örnek soru | `Accordion` tabanlı SSS bölümü (`[]` ile gizlenir) |
| `ctaTitle` | `string` | `'Dakikalar İçinde Üretime Hazır'` | Alt CTA başlığı |
| `ctaSubtitle` | `string` | Varsayılan açıklama | Alt CTA açıklaması |
| `ctaButtonLabel` | `string` | `'Kurulumu Başlat'` | Alt CTA buton metni |
| `onFinalCta` | `() => void` | `hero.onPrimaryCta` | Alt CTA tıklama geri çağırımı |
| `footerNote` | `string` | Telif metni | Alt bilgi metni |
| `className` | `string` | `''` | Kök kapsayıcıya eklenecek özel CSS sınıfı |

---

## Bölümleri Gizleme & Özelleştirme

İstemediğiniz herhangi bir bölümü boş dizi (`[]`) geçerek kolayca kapatabilirsiniz:

```tsx
<LandingGLTemplate
  pricingTiers={[]}
  faqItems={[]}
  hero={{
    title: 'Minimal Ürün Lansmanı',
    mediaSlot: <img src="/preview.webp" alt="Ürün önizleme" style={{ width: '100%', borderRadius: 16 }} />,
  }}
/>
```
