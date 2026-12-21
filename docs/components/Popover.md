# Popover

`Popover`, 12 farklı yönde açılabilen, tıklama/hover/focus/manual tetikleme modlarına sahip, yapılandırılmış başlık/gövde/alt bilgi (`header`/`body`/`footer`) ve Liquid Glass / Dark / Elevated / Bordered varyantlarını destekleyen etkileşimli uxiGL primitive bileşenidir.

## Import

```tsx
import {
  Popover,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
  PopoverBody,
  PopoverFooter,
  PopoverAction,
} from '@/components/primitives';
```

## Yönler (`placement`)

- Üst: `top`, `top-start`, `top-end`
- Alt: `bottom`, `bottom-start`, `bottom-end`
- Sol: `left`, `left-start`, `left-end`
- Sağ: `right`, `right-start`, `right-end`

## Props (`PopoverProps`)

| Prop | Tip | Varsayılan | Açıklama |
|------|-----|------------|----------|
| `trigger` | `ReactNode` | — | Popover'ı açıp kapatan tetikleyici. |
| `content` | `ReactNode` | — | Popover gövde içeriği. |
| `title` | `ReactNode` | — | Üst başlık metni. |
| `subtitle` | `ReactNode` | — | Başlık altındaki açıklama. |
| `icon` | `ReactNode` | — | Başlıkta sol ikon alanı. |
| `footer` | `ReactNode` | — | Alt aksiyon alanı. |
| `showCloseButton` | `boolean` | `false` | Kapatma (`×`) butonunu gösterir. |
| `closeButtonLabel` | `string` | `'Kapat'` | Kapatma butonunun `aria-label` değeri. |
| `placement` | `PopoverPlacement` | `'bottom'` | 12 yönden biri. |
| `triggerMode` | `'click' \| 'hover' \| 'focus' \| 'manual'` | `'click'` | Tetikleme davranışı. |
| `variant` | `'default' \| 'glass' \| 'elevated' \| 'bordered' \| 'dark'` | `'glass'` | Yüzey stili. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'auto'` | `'md'` | Genişlik ön ayarı. |
| `arrow` | `boolean` | `true` | Yön okunu göster/gizle. |
| `open` | `boolean` | — | Kontrollü açık/kapalı durumu. |
| `defaultOpen` | `boolean` | `false` | Kontrolsüz başlangıç durumu. |
| `onOpenChange` | `(open: boolean) => void` | — | Durum değişim geri çağrısı. |
| `closeOnOutsideClick` | `boolean` | `true` | Dışarı tıklamada kapanır. |
| `closeOnEscape` | `boolean` | `true` | `Escape` tuşuyla kapanır. |
| `closeDelay` | `number` | `120` | `triggerMode="hover"` için kapanma gecikmesi (ms). |
| `disabled` | `boolean` | `false` | Etkileşimi devre dışı bırakır. |
| `role` | `'dialog' \| 'menu' \| 'listbox' \| 'region'` | `'dialog'` | ARIA rolü. |
| `width` | `number \| string` | — | Özel genişlik değeri. |

## Kullanım / Usage

```tsx
<Popover
  trigger={<button>Paylaş</button>}
  title="Bağlantıyı Paylaş"
  subtitle="Ekip üyeleriyle anında paylaşın."
  showCloseButton
  placement="right-start"
  variant="glass"
  content={<p>https://uxigl.dev/demo</p>}
  footer={
    <>
      <PopoverAction>İptal</PopoverAction>
      <PopoverAction variant="primary">Kopyala</PopoverAction>
    </>
  }
/>
```

## Erişilebilirlik (A11y)

- Tetikleyici `aria-expanded`, `aria-haspopup` ve `aria-controls` özniteliklerini yönetir.
- `title` verildiğinde panel `aria-labelledby` ile başlığa bağlanır.
- Dışarı tıklama ve `Escape` tuşu ile güvenli kapanış desteklenir.
