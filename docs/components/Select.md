# Select

**TR:** Türkçe karakter duyarsız arama (`foldTrSearch` / `matchesTrSearch`), seçenek gruplama, rozet, portal konumlandırma ve klavye gezinmesi sunan açılır seçim bileşeni.  
**EN:** Searchable dropdown selector with Turkish-diacritic folding (`foldTrSearch` / `matchesTrSearch`), option groups, badges, portal positioning, and keyboard navigation.

```tsx
import { Select, type SelectOptionItem } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Select, type SelectOptionItem } from 'truncgil-uxigl';

const ROLE_OPTIONS: SelectOptionItem[] = [
  { value: 'admin', label: 'Yönetici / Admin', badge: 'Full', badgeTone: 'primary' },
  { value: 'editor', label: 'Editör / Editor', description: 'İçerik düzenleme yetkisi' },
  { value: 'viewer', label: 'İzleyici / Viewer' },
];

export function SelectExample() {
  const [role, setRole] = useState('editor');

  return (
    <Select
      label="Çalışma Alanı Rolü / Role"
      value={role}
      onChange={setRole}
      options={ROLE_OPTIONS}
      searchable
      clearable
    />
  );
}
```

## Props

| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` | `string` | Required | Seçili seçenek değeri / Currently selected option value |
| `onChange` | `(nextValue: string) => void` | Required | Seçim değiştiğinde çağrılır / Fired when selection changes |
| `options` | `SelectOptionItem[]` | Required | `{ value, label, description?, group?, icon?, badge?, badgeTone?, disabled? }` listesi / List of option descriptors |
| `label` | `ReactNode` | `undefined` | Alan etiketi / Field label |
| `placeholder` | `string` | `'Seçiniz...'` | Seçim yokken görünen metin / Placeholder text when empty |
| `searchable` | `boolean` | `true` | Açılır menü içinde canlı filtreleme / Enables live search inside dropdown |
| `searchPlaceholder` | `string` | `'Seçeneklerde ara...'` | Arama kutusu ipucu metni / Search input placeholder |
| `clearable` | `boolean` | `false` | Seçimi temizleme (`×`) düğmesi / Shows clear selection button |
| `surface` | `'glass' \| 'tonal' \| 'outlined'` | `'glass'` | Yüzey materyali / Surface material variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Boyut ölçeği / Size scale |
| `validationState` | `'default' \| 'success' \| 'warning' \| 'error'` | `'default'` | Doğrulama durumu / Validation state |
| `helperText` / `errorText` / `successText` / `warningText` | `ReactNode` | `undefined` | Yardımcı veya doğrulama mesajı / Helper or validation message |
| `leadingIcon` | `ReactNode` | `undefined` | Tetikleyici sol ikon slotu / Trigger leading icon slot |
| `disabled` / `required` | `boolean` | `false` | Devre dışı veya zorunlu alan / Disabled or required state |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Açılır liste `createPortal` ile konumlandırılır; `overflow: hidden` kapsayıcılar içinde kırpılmaz / Dropdown mounts via `createPortal` so it is never clipped by `overflow: hidden` parents.
- **TR / EN:** `ArrowUp`, `ArrowDown`, `Enter` ve `Escape` tuşlarıyla tam klavye seçimi desteklenir / Supports full keyboard navigation with `ArrowUp`, `ArrowDown`, `Enter`, and `Escape`.
- **TR / EN:** Arama `İ/ı/ş/ğ/ü/ö/ç` katlamasıyla Türkçe ve İngilizce terimleri tutarlı eşleştirir / Built-in Turkish character folding (`matchesTrSearch`) matches accented and ASCII queries consistently.
