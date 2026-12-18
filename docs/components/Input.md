# Input

**TR:** `FormControlContract<string>` kontratını uygulayan; dahili maskeler (`phone`, `iban`, `tax-id`, `credit-card`, `date-mask`), doğrulama durumları ve temizleme/şifre görünürlüğü sunan metin giriş bileşeni.  
**EN:** Text field implementing `FormControlContract<string>` with built-in masks (`phone`, `iban`, `tax-id`, `credit-card`, `date-mask`), validation states, clear button, and password reveal toggle.

```tsx
import { Input, applyInputMask } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Input } from 'truncgil-uxigl';
import { Phone } from 'lucide-react';

export function InputExample() {
  const [phone, setPhone] = useState('');

  return (
    <Input
      label="Kurumsal Telefon / Phone"
      mask="phone"
      value={phone}
      onChange={setPhone}
      leadingIcon={<Phone size={15} />}
      placeholder="(5XX) XXX XX XX"
      clearable
      helperText="10 haneli numara / 10-digit number"
    />
  );
}
```

## Props

| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` | `string` | Required | Kontrollü metin değeri / Controlled string value |
| `onChange` | `(nextValue: string) => void` | Required | Doğrudan metin değişikliği geri çağrısı / Direct string value change callback |
| `label` | `ReactNode` | `undefined` | Alan etiketi (`<label>` ile bağlanır) / Field label linked via `<label>` |
| `aria-label` | `string` | `undefined` | Görünür `label` olmadığında erişilebilir etiket / Accessible label when no visible `label` is rendered |
| `type` | `'text' \| 'email' \| 'password' \| 'search' \| 'number' \| 'url' \| 'tel'` | `'text'` | HTML input türü / Native input type |
| `surface` | `'glass' \| 'tonal' \| 'outlined'` | `'glass'` | Yüzey materyal varyantı / Material surface variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Boyut ölçeği / Size scale |
| `mask` | `'none' \| 'phone' \| 'iban' \| 'tax-id' \| 'credit-card' \| 'date-mask'` | `'none'` | Otomatik giriş biçimlendirme maskesi / Automatic enterprise formatting mask |
| `validationState` | `'default' \| 'success' \| 'warning' \| 'error'` | `'default'` | Anlamsal doğrulama durumu / Semantic validation state |
| `helperText` / `errorText` / `successText` / `warningText` | `ReactNode` / `string` | `undefined` | Yardımcı veya doğrulama mesajları / Helper and validation status messages |
| `leadingIcon` / `trailingIcon` | `ReactNode` | `undefined` | Sol veya sağ ikon slotu / Leading or trailing icon slot |
| `prefixText` / `suffixText` | `string` | `undefined` | Giriş içi ön ek veya son ek rozeti / Inline prefix or suffix text badge |
| `clearable` / `revealablePassword` | `boolean` | `false` | Tek tık temizleme (`×`) veya şifre göster/gizle / One-click clear (`×`) or password reveal toggle |
| `maxLength` / `showCount` | `number` / `boolean` | `undefined` / `false` | Karakter sınırı ve canlı sayaç / Character limit and live counter |
| `shortcutHint` | `string` | `undefined` | Sağ tarafta klavye kısayol ipucu (ör. `⌘K`) / Trailing keyboard shortcut hint |
| `disabled` / `required` / `autoFocus` | `boolean` | `false` | Devre dışı, zorunlu veya otomatik odak / Disabled, required, or auto-focus state |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Görünür `label` (`string` veya `ReactNode`) verildiğinde `<label htmlFor>` otomatik bağlanır; `placeholder`, görünür etiketi `aria-label` ile ezmez / Visible `label` (`string` or `ReactNode`) binds via `<label htmlFor>` without being overridden by `placeholder`.
- **TR / EN:** `errorText` verildiğinde `validationState` otomatik olarak `'error'` olarak çözümlenir / Providing `errorText` automatically resolves `validationState` to `'error'`.
- **TR / EN:** Saf yardımcı `applyInputMask(raw, mask)` dışa aktarılır ve form dışı biçimlendirmede kullanılabilir / The pure helper `applyInputMask(raw, mask)` is exported for standalone formatting.
