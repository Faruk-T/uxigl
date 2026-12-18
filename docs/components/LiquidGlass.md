# Liquid Glass (`LiquidGlassProvider`, `GlassLayer`, `Glass*` Primitives)

**TR:** WebGL2 destekli gerçek optik kırılma (refraction) katmanı (`LiquidGlassProvider`, `GlassLayer`) ve cam etkileşim bileşenleri (`GlassButton`, `GlassActionButton`, `GlassTabs`, `GlassBadge`, `GlassCard`, `GlassButtonGroup`, `GlassSlideToConfirm`, `GlassLens`, `GlassPopup*`, `GlassCounter`).  
**EN:** WebGL2 optical refraction engine (`LiquidGlassProvider`, `GlassLayer`) and interactive glass primitives (`GlassButton`, `GlassActionButton`, `GlassTabs`, `GlassBadge`, `GlassCard`, `GlassButtonGroup`, `GlassSlideToConfirm`, `GlassLens`, `GlassPopup*`, `GlassCounter`).

```tsx
import {
  LiquidGlassProvider,
  useLiquidGlassActive,
  supportsWebGL2,
  GlassLayer,
  GlassButton,
  GlassCard,
  GlassTabs,
  GlassBadge,
} from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import {
  LiquidGlassProvider,
  GlassLayer,
  GlassButton,
  GlassCard,
  GlassTabs,
} from 'truncgil-uxigl';

export function LiquidGlassExample() {
  const [tab, setTab] = useState('glass');

  return (
    <LiquidGlassProvider active>
      <GlassCard className="p-4">
        <GlassTabs
          value={tab}
          onValueChange={setTab}
          options={[
            { value: 'glass', label: 'Liquid Glass' },
            { value: 'tonal', label: 'Tonal' },
          ]}
        />
        <GlassButton onClick={() => console.log('Pressed')}>
          Devam Et / Continue
        </GlassButton>
      </GlassCard>

      {/* Özel bir [data-glass-host] elemanına kendi cam katmanınızı eklemek için: */}
      <div data-glass-host="" className="relative rounded-2xl p-4">
        <GlassLayer material="clear" />
        <span className="relative z-10">Custom Glass Surface</span>
      </div>
    </LiquidGlassProvider>
  );
}
```

## Props & Exported Building Blocks

### `LiquidGlassProvider` & Runtime Helpers
| Symbol / Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `LiquidGlassProvider.active` | `boolean` | Required | `false` iken WebGL2 cam motorunu sıfır maliyetle kapatır / Disables WebGL2 liquid-glass effects with zero overhead when `false` |
| `LiquidGlassProvider.children` | `ReactNode` | Required | Cam bağlamını paylaşan alt ağaç / Subtree consuming liquid-glass context |
| `useLiquidGlassActive()` | `() => boolean` | — | WebGL2 + aktif sağlayıcı durumunu döndürür / Returns whether WebGL2 liquid glass is currently active |
| `supportsWebGL2()` | `() => boolean` | — | Tarayıcının WebGL2 desteğini güvenli şekilde denetler / Safely checks browser WebGL2 capability |
| `setGlassTempo(tempo)` / `useGlassTempo()` | `GlassTempo` (`'default' \| 'quick'`) | `'default'` | Cam fizik ve hareket temposunu ayarlar / Configures glass physics and motion tempo |

### `Glass*` Component Family
| Export | TR / EN Rol / Role |
| :--- | :--- |
| `GlassLayer` / `GlassStyles` / `GlassSwap` / `GlassReveal` | `[data-glass-host]` içine ilk çocuk olarak yerleştirilen WebGL2 kırılma katmanı ve görünürlük yardımcıları / Self-closing WebGL2 refraction layer (placed as first child of `[data-glass-host]`) and reveal helpers |
| `GlassButton` / `GlassActionButton` / `GlassButtonGroup` | Basınçla şişen buton, eriyen ok eylem butonu ve ortak cam buton grubu / Swelling press button, droplet action button, and shared-body button group |
| `GlassTabs` / `GlassLens` | Büyüteç mercekli sekme çubuğu ve özel sekme kapsayıcıları için mercek / Travelling-lens tabs and standalone lens building block |
| `GlassCard` / `GlassBadge` / `GlassCounter` | Kırılma kenarlı kart, kayan metinli cam rozet ve tamburlu sayı sayacı / Refracting card, flowing marquee badge, and rolling drum counter |
| `GlassSlideToConfirm` / `GlassPopup*` (`Anchor`, `Surface`, `Text`, `useGlassPopup`) | Sürükle-onayla kontrolü ve morfolojik cam açılır menü yapı taşları / Drag-to-confirm slider and morphing glass popup primitives |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** WebGL2 desteklenmeyen ortamlarda (`jsdom`, eski GPU veya `active={false}`) standart `Button`, `Switch`, `Checkbox`, `Slider`, `Badge` ve `SegmentedControl` otomatik olarak hafif CSS sürümüne düşer / Core primitives gracefully fall back to lightweight CSS surfaces when WebGL2 is unavailable or `active={false}`.
- **TR / EN:** `GlassButton` ve `GlassTabs` etkileşim ve klavye davranışlarını `@ui-sdk/core` ve `@ui-sdk/react` üzerinden alır / `GlassButton` and `GlassTabs` delegate accessible interaction behavior to `@ui-sdk/react`.
