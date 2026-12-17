# Form Controls (`Textarea`, `Switch`, `Checkbox`, `Slider`)

**TR:** `FormControlContract` standardını paylaşan çok satırlı metin alanı, açma/kapama anahtarı, onay kutusu ve kaydırıcı bileşenleri.  
**EN:** Multi-line text area, toggle switch, checkbox, and range slider primitives sharing `FormControlContract`.

```tsx
import { Textarea, Switch, Checkbox, Slider } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Textarea, Switch, Checkbox, Slider } from 'truncgil-uxigl';

export function FormControlsExample() {
  const [notes, setNotes] = useState('');
  const [enabled, setEnabled] = useState(true);
  const [accepted, setAccepted] = useState(false);
  const [opacity, setOpacity] = useState(75);

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Textarea
        label="Notlar / Notes"
        value={notes}
        onChange={setNotes}
        maxLength={240}
        showCount
        quickTemplates={['Onaylandı', 'İnceleme bekliyor']}
      />
      <Switch label="Canlı Bildirimler / Live Alerts" value={enabled} onChange={setEnabled} />
      <Checkbox label="Koşulları kabul ediyorum / Accept terms" value={accepted} onChange={setAccepted} />
      <Slider label="Cam Yoğunluğu / Glass Opacity" value={opacity} onChange={setOpacity} min={15} max={100} step={5} valueSuffix="%" />
    </div>
  );
}
```

## Props

### `Textarea`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` / `onChange` | `string` / `(next: string) => void` | Required | Kontrollü metin değeri ve geri çağrı / Controlled value and change handler |
| `label` / `rows` | `ReactNode` / `number` | `undefined` / `3` | Etiket ve satır sayısı / Field label and visible row count |
| `surface` / `validationState` | `InputSurfaceStyle` / `InputValidationState` | `'glass'` / `'default'` | Yüzey ve doğrulama durumu / Surface style and validation state |
| `maxLength` / `showCount` / `clearable` | `number` / `boolean` / `boolean` | `undefined` / `false` / `false` | Karakter sınırı, sayaç ve temizle düğmesi / Limit, live counter, and clear button |
| `quickTemplates` | `string[]` | `undefined` | Tek tıkla eklenen hızlı metin şablonları / Quick-insert text template pills |

### `Switch` & `Checkbox`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` / `onChange` | `boolean` / `(next: boolean) => void` | Required | Kontrollü boolean değer ve geri çağrı / Controlled boolean state and callback |
| `label` / `description` | `ReactNode` | `undefined` | Ana etiket ve ikincil açıklama / Primary label and secondary description |
| `tone` / `size` / `disabled` | `SemanticTone` / `ComponentSize` / `boolean` | `'primary'` / `'md'` / `false` | Anlamsal ton, boyut ve devre dışı durumu / Semantic tone, size, and disabled flag |
| `showThumbIcon` (`Switch`) | `boolean` | `false` | Anahtar başlığında durum ikonu / Optional icon inside the switch thumb |
| `indeterminate` / `variant` (`Checkbox`) | `boolean` / `'box' \| 'capsule'` | `false` / `'box'` | Kısmi seçim (`-`) ve kapsül görünümü / Indeterminate state and capsule visual variant |

### `Slider`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` / `onChange` | `number` / `(next: number) => void` | Required | Kontrollü sayısal değer ve geri çağrı / Controlled numeric value and callback |
| `min` / `max` / `step` | `number` | `0` / `100` / `1` | Alt sınır, üst sınır ve adım aralığı / Minimum, maximum, and step interval |
| `showValue` / `valueSuffix` / `showTicks` | `boolean` / `string` / `boolean` | `true` / `''` / `false` | Değer etiketi, birim eki (`%`, `px`) ve kademe çizgileri / Value readout, suffix, and tick marks |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `Switch` (`role="switch"`), `Checkbox` (`aria-checked="mixed"` destekli) ve `Slider` (`<input type="range">`) standart WAI-ARIA semantiğini korur / All controls preserve standard WAI-ARIA semantics including `role="switch"` and `indeterminate` checkbox states.
- **TR / EN:** `Switch`, `Checkbox` ve `Slider`, `LiquidGlassProvider` aktifken otomatik olarak WebGL2 cam köprüsüne geçebilir / `Switch`, `Checkbox`, and `Slider` automatically upgrade via Liquid Glass bridges when `LiquidGlassProvider` is active.
