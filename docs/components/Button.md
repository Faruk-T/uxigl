# Button

**TR:** Standart, toggle (`aria-pressed`), açılır-kapanır (`aria-expanded`), bölünmüş menü (`splitAction`) ve yalnızca ikon modlarını destekleyen temel eylem butonu.  
**EN:** Core action button supporting standard, toggle (`aria-pressed`), collapsible (`aria-expanded`), split-menu (`splitAction`), and icon-only modes.

```tsx
import { Button } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Button } from 'truncgil-uxigl';
import { Download, Sparkles } from 'lucide-react';

export function ButtonExample() {
  const [syncing, setSyncing] = useState(false);

  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Button variant="filled" leadingIcon={<Sparkles size={15} />}>
        Kaydet / Save
      </Button>

      <Button
        variant="glass"
        toggleable
        statusDot
        pressed={syncing}
        onToggle={setSyncing}
      >
        Canlı Senkronizasyon
      </Button>

      <Button
        variant="tonal"
        leadingIcon={<Download size={14} />}
        splitAction
        splitItems={[
          { id: 'xlsx', label: 'Excel (.xlsx)' },
          { id: 'csv', label: 'CSV (.csv)' },
        ]}
        onSplitSelect={(id) => console.log('Selected:', id)}
      >
        Dışa Aktar / Export
      </Button>
    </div>
  );
}
```

## Props

| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `variant` | `'filled' \| 'tonal' \| 'glass' \| 'outlined' \| 'ghost' \| 'danger' \| 'success' \| 'warning'` | `'filled'` | Görsel yüzey ve anlamsal ton / Visual surface and semantic tone |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 8pt ızgara boyut ölçeği / Size scale on 8pt grid |
| `leadingIcon` / `trailingIcon` | `ReactNode` | `undefined` | Başlangıç veya bitiş ikon slotu / Leading or trailing icon slot |
| `loading` / `loadingText` | `boolean` / `string` | `false` | Yüklenme göstergesi ve `aria-busy` / Spinner state with `aria-busy` |
| `disabled` | `boolean` | `false` | Etkileşimi devre dışı bırakır / Disables user interaction |
| `fullWidth` / `pill` / `iconOnly` | `boolean` | `false` | Tam genişlik, kapsül köşe veya yalnızca ikon modu / Full-width, pill shape, or icon-only mode |
| `toggleable` / `pressed` / `onToggle` | `boolean` / `boolean` / `(pressed: boolean) => void` | `false` | Durumlu toggle butonu (`aria-pressed`) / Stateful toggle mode (`aria-pressed`) |
| `collapsible` / `expanded` / `onExpandChange` | `boolean` / `boolean` / `(expanded: boolean) => void` | `false` | Açılır-kapanır chevron modu (`aria-expanded`) / Collapsible chevron mode (`aria-expanded`) |
| `splitAction` / `splitItems` / `onSplitSelect` | `boolean` / `SplitButtonMenuItem[]` / `(id: string) => void` | `false` | Birincil eylem + ek menü tetikleyicisi / Primary action with attached dropdown menu |
| `statusDot` / `badgeCount` | `boolean` / `number \| string` | `false` | Durum noktası veya sayaç rozeti / Live status dot or counter badge |
| `liquidGlass` | `boolean` | `false` | Kalite Modu açıkken bu buton için WebGL2 Liquid Glass yüzeyini etkinleştirir (hero/CTA butonları için önerilir) / Opts in to WebGL2 Liquid Glass surface when Kalite Modu is active (recommended for hero/CTA buttons) |
| `disableLiquidGlass` | `boolean` | `false` | `liquidGlass={true}` olsa bile WebGL2 Liquid Glass köprüsünü devre dışı bırakır / Opts out of WebGL2 Liquid Glass bridge even when `liquidGlass` is enabled |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `iconOnly` kullanıldığında mutlaka açıklayıcı bir `aria-label` verin / Always provide an explicit `aria-label` when using `iconOnly`.
- **TR / EN:** `toggleable` otomatik olarak `aria-pressed`, `collapsible` ise `aria-expanded` durumunu yönetir / `toggleable` manages `aria-pressed` and `collapsible` manages `aria-expanded` automatically.
- **TR / EN:** `loading={true}` durumunda `aria-busy="true"` ayarlanır ve çift tıklamalar engellenir / Sets `aria-busy="true"` while loading to prevent duplicate submissions.
- **TR / EN:** Performans için standart `<Button>` varsayılan olarak hafif CSS (`.uxu-btn`) ile çizilir; WebGL2 sıvı cam efektini yalnızca öne çıkan butonlarda `liquidGlass` prop'u ile açın / Standard `<Button>` renders as lightweight CSS by default for high FPS; opt in with `liquidGlass` only on prominent hero/CTA buttons.
