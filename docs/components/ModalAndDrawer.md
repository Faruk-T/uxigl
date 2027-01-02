# Modal & Drawer

**TR:** WAI-ARIA `role="dialog"` + `aria-modal="true"` semantiği, `aria-labelledby`/`aria-describedby` bağlantısı ve gövde kaydırma kilidi sunan iletişim kutusu (`Modal`) ve kayan panel (`Drawer`).  
**EN:** Accessible modal dialog (`Modal`) and slide-over panel (`Drawer`) with WAI-ARIA `role="dialog"`, `aria-modal="true"`, labelled headings, and body scroll lock.

```tsx
import { Modal, Drawer } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Button, Modal, Drawer } from 'truncgil-uxigl';

export function ModalAndDrawerExample() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div style={{ display: 'flex', gap: 10 }}>
      <Button onClick={() => setModalOpen(true)}>Modal Aç / Open Modal</Button>
      <Button variant="tonal" onClick={() => setDrawerOpen(true)}>Drawer Aç / Open Drawer</Button>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        variant="confirm"
        title="Kaydı Sil / Delete Record"
        subtitle="Bu işlem geri alınamaz."
        closeOnBackdrop
        closeOnEscape
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>Vazgeç</Button>
            <Button variant="danger" onClick={() => setModalOpen(false)}>Sil / Delete</Button>
          </>
        }
      >
        <p style={{ margin: 0 }}>Seçili öğeyi kalıcı olarak silmek istiyor musunuz?</p>
      </Modal>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement="right"
        title="Öğe Detayları / Inspector"
        subtitle="Canlı yapılandırma paneli"
      >
        <p style={{ margin: 0 }}>Panel içeriği / Drawer body content.</p>
      </Drawer>
    </div>
  );
}
```

## Props

### `Modal`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `open` / `onClose` | `boolean` / `() => void` | Required | Görünürlük durumu ve kapatma geri çağrısı / Open state and dismiss handler |
| `title` / `subtitle` | `ReactNode` | `undefined` | `aria-labelledby` ve `aria-describedby` ile bağlanan başlık/alt başlık / Heading and subtitle wired to ARIA attributes |
| `variant` | `'default' \| 'alert' \| 'confirm' \| 'danger' \| 'sheet' \| 'glass'` | `'default'` | İletişim kutusu arketipi / Modal archetype |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Genişlik ölçeği / Dialog width scale |
| `tone` | `SemanticTone \| 'glass'` | `'primary'` | Üst ikon ve vurgu tonu / Header icon and accent tone |
| `icon` / `footer` | `ReactNode` | `undefined` | Özel başlık ikonu ve alt eylem düğmeleri / Custom header icon and footer slot |
| `showMacTrafficLights` | `boolean` | `false` | Sol üstte macOS pencere kontrol noktaları / Renders macOS traffic light dots in header |
| `closeOnBackdrop` / `closeOnEscape` | `boolean` | `false` / `false` | Arka plana tıklama veya `Escape` ile kapatmayı etkinleştirir / Opt-in backdrop click and `Escape` dismissal |

### `Drawer`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `open` / `onClose` / `title` | `boolean` / `() => void` / `ReactNode` | Required | Açık durumu, kapatma geri çağrısı ve başlık / Open flag, dismiss handler, and heading |
| `placement` | `'right' \| 'left' \| 'bottom'` | `'right'` | Panelin açılacağı ekran kenarı / Viewport edge from which the drawer slides |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Panel genişlik/yükseklik ölçeği / Panel size scale |
| `variant` | `'glass' \| 'elevated' \| 'tonal'` | `'glass'` | Yüzey materyali / Surface material style |
| `subtitle` / `badge` / `icon` / `footer` | `ReactNode` | `undefined` | Alt başlık, üst rozet, ikon ve yapışkan alt çubuk / Subtitle, eyebrow badge, icon, and sticky footer |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Güvenlik gereği `Modal`'da `closeOnBackdrop` ve `closeOnEscape` varsayılan olarak `false`'tur; kritik olmayan iletişim kutularında açıkça `true` verin / `Modal` defaults `closeOnBackdrop` and `closeOnEscape` to `false` to prevent accidental dismissal of forms.
- **TR / EN:** Hem `Modal` hem `Drawer` açıkken sayfa arka plan kaydırmasını kilitler ve kapanınca temizler / Both components lock body scroll while open and restore it cleanly on close/unmount.
- **TR / EN:** `Modal` ve `Drawer`, `useBackStackEntry` üzerinden `BackStackService` LIFO yığınına kaydolur; `BackStackService` `popstate` dinleyicisini servis oluşturulurken erken (capture-phase) kaydederek alt sekme/rota dinleyicilerinden önce çalışır ve React 19 `<React.StrictMode>` çift-mount döngülerinde `history.back()` çağrısını mikro-görevle iptal edilebilir şekilde erteleyerek `?sub=...` sekme geçmişini korur / `Modal` and `Drawer` register into `BackStackService` via `useBackStackEntry`; `BackStackService` attaches its capture-phase `popstate` listener eagerly on service instantiation ahead of downstream tab/route listeners and coalesces React 19 `<React.StrictMode>` mount/unmount/remount cycles via cancellable microtask deferral so underlying query-tab history stays intact.
- **TR / EN:** `Modal`, `Drawer` ve `ThemeStudioDrawer` ortak `OverlayCloseButton` bileşenini kullanır: Kalite Modunda (`useLiquidGlassActive() === true`) kırmızı dairesel `material="tinted"` `GlassButton` (`data-glass-host`, `data-uxu-glass-close="true"`, 36×36px), Performans Modunda (`useLiquidGlassActive() === false`) ise sıfır `<canvas>` içeren aynı görünümlü native `<button>` (`data-uxu-glass-close="false"`) render edilir / `Modal`, `Drawer`, and `ThemeStudioDrawer` share `OverlayCloseButton`, rendering a 36×36px circular crimson `material="tinted"` `GlassButton` (`data-glass-host`, `data-uxu-glass-close="true"`) in Quality Mode and a zero-`<canvas>` native `<button>` (`data-uxu-glass-close="false"`) with identical crimson styling in Performance Mode.
