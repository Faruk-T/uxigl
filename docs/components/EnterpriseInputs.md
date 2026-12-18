# Enterprise Inputs (`CurrencyInput`, `DateTimePickerInput`, `MultiSelectTagInput`, `FileUploadDropzone`)

**TR:** Finans, tarih/saat planlama, çoklu etiket ve dosya yükleme iş akışları için hazır kurumsal B2B giriş bileşenleri.  
**EN:** Turnkey enterprise B2B input primitives for currency/VAT calculation, date-time scheduling, multi-tag selection, and file upload dropzones.

```tsx
import {
  CurrencyInput,
  DateTimePickerInput,
  MultiSelectTagInput,
  FileUploadDropzone,
  type UploadedFileItem,
} from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import {
  CurrencyInput,
  DateTimePickerInput,
  MultiSelectTagInput,
  FileUploadDropzone,
  type CurrencyCode,
  type UploadedFileItem,
} from 'truncgil-uxigl';

export function EnterpriseInputsExample() {
  const [amount, setAmount] = useState(148500);
  const [currency, setCurrency] = useState<CurrencyCode>('TRY');
  const [date, setDate] = useState('2026-12-20');
  const [time, setTime] = useState('14:30');
  const [tags, setTags] = useState(['ERP', 'B2B']);
  const [files, setFiles] = useState<UploadedFileItem[]>([]);

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <CurrencyInput
        label="Fatura Tutarı / Invoice Amount"
        value={amount}
        onChange={setAmount}
        currency={currency}
        onCurrencyChange={setCurrency}
        vatRate={20}
        showVatBreakdown
      />
      <DateTimePickerInput
        label="Vade Tarihi / Due Date"
        dateValue={date}
        timeValue={time}
        onDateChange={setDate}
        onTimeChange={setTime}
        showPresets
      />
      <MultiSelectTagInput label="Etiketler / Tags" tags={tags} onChange={setTags} maxTags={8} />
      <FileUploadDropzone label="Ekler / Attachments" files={files} onChange={setFiles} maxSizeMb={25} />
    </div>
  );
}
```

## Props

### `CurrencyInput`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `value` / `onChange` | `number` / `(next: number) => void` | Required | Sayısal tutar ve değişiklik geri çağrısı / Numeric amount and change handler |
| `currency` / `onCurrencyChange` | `'TRY' \| 'USD' \| 'EUR' \| 'GBP'` / `(c: CurrencyCode) => void` | `'TRY'` | Para birimi ve seçici geri çağrısı / Currency code and switcher callback |
| `vatRate` / `showVatBreakdown` | `number` / `boolean` | `undefined` / `false` | KDV oranı (ör. `20`) ve canlı KDV dökümü / VAT rate (e.g. `20`) and live VAT breakdown |

### `DateTimePickerInput`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `dateValue` / `onDateChange` | `string` / `(next: string) => void` | Required | ISO tarih değeri (`YYYY-MM-DD`) / ISO date string and change handler |
| `timeValue` / `onTimeChange` | `string` / `(next: string) => void` | `undefined` | Saat değeri (`HH:mm`) / Time value and change handler |
| `includeTime` / `showPresets` | `boolean` | `true` / `false` | Saat alanı ve hızlı tarih önayarları / Toggle time field and quick date presets |

### `MultiSelectTagInput` & `FileUploadDropzone`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `tags` / `onChange` (`MultiSelectTagInput`) | `string[]` / `(next: string[]) => void` | Required | Seçili etiketler ve güncelleme geri çağrısı / Selected tags list and update handler |
| `suggestions` / `maxTags` (`MultiSelectTagInput`) | `string[]` / `number` | `undefined` | Önerilen etiketler ve maksimum etiket sayısı / Suggested tags and maximum tag count |
| `files` / `onChange` (`FileUploadDropzone`) | `UploadedFileItem[]` / `(next: UploadedFileItem[]) => void` | Required | Yüklenen dosya listesi ve güncelleme geri çağrısı / Uploaded file items and update handler |
| `acceptLabel` / `maxSizeMb` (`FileUploadDropzone`) | `string` / `number` | `undefined` | İzin verilen tür etiketi ve MB sınırı / Accepted formats label and max size in MB |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Tüm bileşenler ortak `label`, `surface`, `validationState`, `helperText` ve `disabled` düzenini paylaşır / All four primitives share consistent `label`, `surface`, `validationState`, `helperText`, and `disabled` ergonomics.
- **TR / EN:** `MultiSelectTagInput` içinde `Enter` ile etiket eklenir, her etikette klavye ile erişilebilir silme düğmesi bulunur / `MultiSelectTagInput` supports `Enter` to add tags and keyboard-accessible remove buttons.
