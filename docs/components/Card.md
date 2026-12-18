# Card

**TR:** `SurfaceContract` kontratını uygulayan; Liquid Glass (`glass`), Dinamik Tonal (`tonal`), `elevated`, `outlined` ve `flat` yüzey katmanları sunan ana içerik kartı.  
**EN:** Primary surface container implementing `SurfaceContract` with `glass`, `tonal`, `elevated`, `outlined`, and `flat` material layers.

```tsx
import { Card } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { Card, Badge, Button } from 'truncgil-uxigl';
import { Layers } from 'lucide-react';

export function CardExample() {
  return (
    <Card
      variant="glass"
      padding="md"
      eyebrow="SISTEM DURUMU / SYSTEM STATUS"
      title="Küme Telemetrisi / Cluster Telemetry"
      subtitle="Gerçek zamanlı 8pt ızgara özet kartı"
      headerIcon={<Layers size={18} aria-hidden="true" />}
      headerAction={<Badge tone="success" size="xs" pulse>Aktif</Badge>}
      footer={<Button size="xs" variant="tonal">Raporu Aç / Open Report</Button>}
      interactive
      glowOnHover
    >
      <p style={{ margin: 0 }}>Tüm düğümler %99.98 çalışma süresi ile sağlıklı.</p>
    </Card>
  );
}
```

## Props

| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | Required | Kart gövde içeriği / Card body content |
| `variant` | `'glass' \| 'tonal' \| 'elevated' \| 'outlined' \| 'flat'` | `'glass'` | Yüzey tasarım varyantı / Surface design variant |
| `material` | `'ultraThin' \| 'thin' \| 'regular' \| 'thick' \| 'liquid-regular' \| 'liquid-clear'` | `undefined` | Apple HIG cam/materyal kalınlığı / Apple HIG material thickness preset |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | İç boşluk ölçeği / Inner padding scale |
| `eyebrow` | `ReactNode` | `undefined` | Başlık üstü küçük kategori etiketi / Small eyebrow label above the title |
| `title` / `subtitle` | `ReactNode` | `undefined` | Kart başlığı ve alt açıklaması / Card title and subtitle |
| `headerIcon` / `headerAction` | `ReactNode` | `undefined` | Üst başlık sol ikon ve sağ eylem slotları / Header leading icon and trailing action slots |
| `footer` | `ReactNode` | `undefined` | Alt eylem veya özet çubuğu slotu / Footer slot |
| `interactive` / `glowOnHover` | `boolean` | `false` | Üzerine gelindiğinde yükselme ve ışık parıltısı / Hover elevation and specular glow feedback |
| `onClick` | `() => void` | `undefined` | Tıklanabilir kart geri çağrısı / Click handler for interactive cards |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Dekoratif `headerIcon` ikonlarında `aria-hidden="true"` kullanın / Mark decorative `headerIcon` elements with `aria-hidden="true"`.
- **TR / EN:** Tema motorundaki (`ThemeProvider`) köşe yarıçapı, cam yoğunluğu ve karanlık/aydınlık kontrast tokenlarına otomatik uyum sağlar / Automatically adapts to `ThemeProvider` border-radius, glass intensity, and dark/light contrast tokens.
