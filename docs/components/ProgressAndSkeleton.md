# Progress, Skeleton & Tooltip

**TR:** Doğrusal/dairesel ilerleme göstergesi (`Progress`), parıltılı yükleme yer tutucusu (`Skeleton`) ve klavye kısayol rozetli ipucu baloncuğu (`Tooltip`).  
**EN:** Linear/circular progress indicator (`Progress`), shimmer loading placeholder (`Skeleton`), and floating glass tooltip with shortcut badge (`Tooltip`).

```tsx
import { Progress, Skeleton, Tooltip, Button } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { Progress, Skeleton, Tooltip, Button } from 'truncgil-uxigl';

export function FeedbackPrimitivesExample() {
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <Progress value={68} label="Senkronizasyon / Sync" showValue tone="primary" />
      <Progress variant="circular" indeterminate speed="normal" tone="info" />

      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <Skeleton variant="circular" width={36} height={36} />
        <Skeleton variant="text" width={180} height={14} />
      </div>

      <Tooltip content="Komut Paletini Aç / Open Command Palette" shortcut="⌘K" placement="top">
        <Button variant="tonal" size="sm">Komutlar / Commands</Button>
      </Tooltip>
    </div>
  );
}
```

## Props

### `Progress`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` / `max` | `number` / `number` | `0` / `100` | Mevcut ve maksimum değer / Current value and maximum bound |
| `variant` | `'linear' \| 'circular'` | `'linear'` | Çubuk veya SVG halka modu / Linear bar or circular SVG ring |
| `indeterminate` | `boolean` | `false` | Sürekli belirsiz yükleme animasyonu / Continuous indeterminate animation |
| `speed` | `'slow' \| 'normal' \| 'fast' \| number` | `'normal'` | Belirsiz animasyon hızı veya saniye cinsinden süre / Indeterminate speed preset or duration in seconds |
| `label` / `showValue` | `ReactNode` / `boolean` | `undefined` / `false` | Üst başlık ve yüzde göstergesi / Label and numeric percentage readout |
| `tone` / `size` | `SemanticTone` / `ComponentSize` | `'primary'` / `'md'` | Renk tonu ve boyut / Color tone and size scale |

### `Skeleton`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'text' \| 'circular' \| 'rectangular' \| 'squircle'` | `'text'` | Yer tutucu şekli / Placeholder shape geometry |
| `width` / `height` | `string \| number` | `'100%'` / `undefined` | Genişlik ve yükseklik / Width and height dimensions |
| `animated` / `speed` | `boolean` / `'slow' \| 'normal' \| 'fast' \| number` | `true` / `'normal'` | Parıltı animasyonu ve hızı / Shimmer animation toggle and speed |

### `Tooltip`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `content` | `ReactNode` | Required | İpucu metni veya içeriği / Tooltip label content |
| `children` | `ReactNode` | Required | İpucunu tetikleyen öğe / Trigger element wrapped by the tooltip |
| `shortcut` | `string` | `undefined` | Sağ tarafta klavye kısayol rozeti (ör. `⌘K`) / Optional keyboard shortcut badge |
| `placement` | `'top' \| 'bottom' \| 'left' \| 'right'` | `'top'` | Konum yönü / Floating placement direction |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `Progress` standart `role="progressbar"`, `aria-valuenow`, `aria-valuemin` ve `aria-valuemax` özniteliklerini sunar / `Progress` exposes `role="progressbar"` with value bounds.
- **TR / EN:** `Skeleton` dekoratiftir (`aria-hidden="true"`); yükleme kapsayıcısına `aria-busy="true"` eklemeniz önerilir / `Skeleton` is decorative; set `aria-busy="true"` on the loading container.
- **TR / EN:** `Tooltip` hem fare (`hover`) hem klavye (`focus`) etkileşiminde görünür / `Tooltip` reveals on both pointer hover and keyboard focus.
