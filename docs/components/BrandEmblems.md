# Brand Emblems & Icons (`UXILogo`, `GithubIcon`, `GoogleIcon`)

**TR:** `uxiGL` marka monogramı (`UXILogo`), GitHub simgesi (`GithubIcon`) ve Google Material Symbols değişken font ikonu (`GoogleIcon`).  
**EN:** `uxiGL` brand monogram (`UXILogo`), GitHub mark (`GithubIcon`), and Google Material Symbols variable-font icon primitive (`GoogleIcon`).

```tsx
import { UXILogo, GithubIcon, GoogleIcon } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { UXILogo, GithubIcon, GoogleIcon } from 'truncgil-uxigl';

export function BrandAndIconsExample() {
  return (
    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
      <UXILogo size={36} preserveRatio glow />
      <GithubIcon size={20} />
      <GoogleIcon name="dashboard" tone="primary" size="md" iconStyle="rounded" filled />
      <GoogleIcon name="verified" tone="success" size={22} title="Doğrulandı / Verified" />
    </div>
  );
}
```

## Props

### `UXILogo` & `GithubIcon`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `size` / `width` / `height` (`UXILogo`) | `number` | `32` | Logo boyutları (px) / Logo dimensions in pixels |
| `variant` / `surfaceMode` (`UXILogo`) | `'image' \| 'svg'` / `'light' \| 'dark' \| 'auto'` | `'svg'` / `'auto'` | SVG veya görsel modu ve tema kontrast uyumu / SVG or image mode with light/dark adaptation |
| `glow` / `preserveRatio` (`UXILogo`) | `boolean` | `false` / `true` | Parıltı efekti ve en-boy oranı koruması / Specular glow effect and aspect ratio lock |
| `src` / `alt` (`UXILogo`) | `string` | Built-in | Özel görsel kaynağı ve `alt` metni / Custom image source and `alt` attribute |
| `size` / `className` / `style` (`GithubIcon`) | `number` / `string` / `CSSProperties` | `18` | GitHub SVG simge boyutu ve stili / GitHub SVG mark size and styling |

### `GoogleIcon`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Required | Resmi Google Material Symbols ligatür adı (ör. `'dashboard'`, `'palette'`) / Material Symbols ligature name |
| `iconStyle` | `'rounded' \| 'outlined' \| 'sharp'` | Active theme | Değişken font ailesi stili / Variable font family variant |
| `filled` / `weight` / `grade` | `boolean` / `number` (`100..700`) / `number` (`-25..200`) | Active theme | Material Symbols `FILL`, `wght` ve `GRAD` eksenleri / Variable font axes |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| number` | `'md'` | Anlamsal boyut önayarı veya piksel değeri / Semantic size preset or pixel number |
| `tone` | `SemanticTone \| 'inherit' \| 'muted'` | `'inherit'` | Renk tonu / Color tone |
| `title` | `string` | `undefined` | Erişilebilir etiket; boş bırakılırsa `aria-hidden="true"` uygulanır / Accessible label; decorative (`aria-hidden="true"`) when omitted |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `GoogleIcon`, `title` verilmediğinde otomatik olarak dekoratif (`aria-hidden="true"`) kabul edilir; anlam taşıyan tekil ikonlarda `title` verin / `GoogleIcon` is automatically `aria-hidden="true"` unless `title` is supplied.
- **TR / EN:** Font yüklenmediğinde `GoogleIcon` yerleşik SVG fallback haritasına düşerek ham ligatür metni sızıntısını engeller / Includes built-in SVG fallbacks so raw ligature text never leaks before web fonts load.
