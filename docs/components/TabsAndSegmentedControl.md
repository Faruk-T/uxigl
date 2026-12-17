# Tabs, SegmentedControl, Accordion & Stepper

**TR:** Tam WAI-ARIA klavye gezinmesi (`Arrow`, `Home`, `End`) sunan sekme çubuğu (`Tabs`), kayan kapsül seçici (`SegmentedControl`), açılır-kapanır panel (`Accordion`) ve adım sihirbazı (`Stepper`).  
**EN:** Navigation and disclosure composites with full WAI-ARIA keyboard support (`Arrow`, `Home`, `End`): `Tabs`, `SegmentedControl`, `Accordion`, and `Stepper`.

```tsx
import { Tabs, SegmentedControl, Accordion, Stepper } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Tabs, SegmentedControl, Accordion, Stepper } from 'truncgil-uxigl';

export function NavigationCompositesExample() {
  const [tab, setTab] = useState('overview');
  const [mode, setMode] = useState<'grid' | 'list'>('grid');

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <Tabs
        activeId={tab}
        onChange={setTab}
        items={[
          { id: 'overview', label: 'Genel Bakış / Overview' },
          { id: 'logs', label: 'Kayıtlar / Logs', count: 4 },
        ]}
      />
      <SegmentedControl<'grid' | 'list'>
        aria-label="Görünüm Modu / View Mode"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'grid', label: 'Izgara / Grid' },
          { value: 'list', label: 'Liste / List' },
        ]}
      />
      <Accordion
        defaultExpandedIds={['a1']}
        items={[
          { id: 'a1', title: 'Kurulum / Setup', content: 'npm install truncgil-uxigl' },
        ]}
      />
      <Stepper
        activeStep={1}
        steps={[
          { id: 's1', title: 'Hesap / Account', status: 'completed' },
          { id: 's2', title: 'Doğrulama / Verify', status: 'active' },
        ]}
      />
    </div>
  );
}
```

## Props

### `Tabs` & `SegmentedControl<T>`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `items` / `activeId` / `onChange` (`Tabs`) | `TabItem[]` / `string` / `(id: string) => void` | Required | Sekme listesi, aktif kimlik ve seçim geri çağrısı / Tab descriptors, active ID, and change callback |
| `variant` / `size` (`Tabs`) | `'underline' \| 'pill'` / `ComponentSize` | `'underline'` / `'md'` | Gösterge stili ve boyut / Indicator variant and size |
| `options` / `value` / `onChange` (`SegmentedControl`) | `SegmentedOption<T>[]` / `T` / `(v: T) => void` | Required | Seçenekler, aktif değer ve değişiklik geri çağrısı / Segment options, active value, and change callback |
| `fullWidth` / `label` / `aria-label` (`SegmentedControl`) | `boolean` / `ReactNode` / `string` | `false` | Tam genişlik ve erişilebilir grup etiketi / Stretch full width and accessible group label |

### `Accordion` & `Stepper`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `items` (`Accordion`) | `AccordionItemData[]` | Required | `{ id, title, subtitle?, icon?, content, disabled? }` panelleri / Collapsible panel items |
| `allowMultiple` / `defaultExpandedIds` / `variant` (`Accordion`) | `boolean` / `string[]` / `'glass' \| 'tonal' \| 'outlined'` | `false` / `[]` / `'glass'` | Çoklu açılma, başlangıçta açık paneller ve yüzey stili / Multi-expand, initial open IDs, and surface variant |
| `steps` / `activeStep` / `onStepClick` (`Stepper`) | `StepperItem[]` / `number` / `(i: number) => void` | Required / `0` | Adım listesi, aktif adım indeksi ve tıklama geri çağrısı / Step items, active index, and click handler |
| `orientation` (`Stepper`) | `'horizontal' \| 'vertical'` | `'horizontal'` | Yatay veya dikey yerleşim / Horizontal or vertical layout |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `Tabs` ve `SegmentedControl` `role="tablist"` / `role="tab"` ile `ArrowLeft`, `ArrowRight`, `Home`, `End` klavye gezinmesini destekler / Both implement `tablist`/`tab` roving keyboard navigation.
- **TR / EN:** `Accordion` tetikleyicileri `aria-expanded` / `aria-controls` bağlar ve `ArrowDown`/`ArrowUp`/`Home`/`End` odak hareketini destekler / `Accordion` wires `aria-expanded`/`aria-controls` and vertical arrow-key focus navigation.
