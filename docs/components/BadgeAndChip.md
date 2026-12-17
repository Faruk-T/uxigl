# Badge & Chip

**TR:** Durum göstergeleri için statik/canlı rozet (`Badge`) ve etkileşimli filtreleme/seçim için yonga (`Chip`) bileşenleri.  
**EN:** Status indicator pill (`Badge`) and interactive filter/selection pill (`Chip`) primitives.

```tsx
import { Badge, Chip } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Badge, Chip } from 'truncgil-uxigl';

export function BadgeAndChipExample() {
  const [selected, setSelected] = useState(true);

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge tone="success" variant="tonal" pulse size="sm">
        Canlı / Live
      </Badge>
      <Badge tone="primary" variant="glass" pill>
        v3.4.8
      </Badge>
      <Chip
        selected={selected}
        tone="primary"
        onClick={() => setSelected((v) => !v)}
        dismissible
        onDismiss={() => setSelected(false)}
      >
        Liquid Glass
      </Chip>
    </div>
  );
}
```

## Props

### `Badge`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | Required | Rozet içeriği / Badge label content |
| `tone` | `SemanticTone` | `'primary'` | Anlamsal renk tonu / Semantic color tone |
| `variant` | `'tonal' \| 'filled' \| 'glass' \| 'outlined'` | `'tonal'` | Görsel yüzey varyantı / Surface style variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'sm'` | Boyut ölçeği / Size scale |
| `pulse` / `pill` | `boolean` | `false` / `true` | Canlı nabız noktası ve kapsül köşe / Animated pulse dot and pill border radius |
| `leadingIcon` / `trailingIcon` | `ReactNode` | `undefined` | İkon slotları / Leading or trailing icon slots |
| `marquee` | `boolean` | `false` | Animasyonlu Liquid Glass `<GlassBadge>` modunu açıkça etkinleştirir / Explicit opt-in for animated Liquid Glass marquee badge |

### `Chip`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | Required | Yonga etiketi / Chip label content |
| `selected` | `boolean` | `false` | Seçili filtre durumu (`aria-pressed`) / Active filter selection state (`aria-pressed`) |
| `onClick` | `() => void` | `undefined` | Tıklama geri çağrısı / Click handler |
| `variant` | `'tonal' \| 'glass' \| 'outlined'` | `'tonal'` | Yüzey varyantı / Visual surface variant |
| `tone` / `size` / `pill` | `SemanticTone` / `ComponentSize` / `boolean` | `'primary'` / `'sm'` / `true` | Ton, boyut ve kapsül biçimi / Tone, size, and pill shape |
| `dismissible` / `onDismiss` | `boolean` / `() => void` | `false` | Kaldırma (`×`) düğmesi ve geri çağrısı / Dismiss (`×`) button and callback |
| `disabled` | `boolean` | `false` | Etkileşimi devre dışı bırakır / Disables interaction |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Standart `<Badge>` tüm temalarda sarma yapmayan (non-wrapping) net statik kapsül olarak render edilir; animasyonlu kayan metin için yalnızca `marquee` prop'unu açın / Standard `<Badge>` always renders as a crisp non-wrapping pill; pass `marquee` only when opting into animated Liquid Glass marquee behavior.
- **TR / EN:** Etkileşimli `<Chip>` seçili durumunu `aria-pressed` ile bildirir; `dismissible` düğmesi bağımsız odaklanabilir / Interactive `<Chip>` exposes `aria-pressed` and a separately focusable dismiss control.
