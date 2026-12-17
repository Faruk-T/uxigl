# DataTable, Pagination & StatCard

**TR:** Sıfır WebGL bağımlılıklı semantik HTML veri tablosu (`DataTable<TRow>`), sayfalama çubuğu (`Pagination`) ve SVG kıvılcım grafikli KPI kartı (`StatCard`).  
**EN:** Zero-WebGL semantic HTML data table (`DataTable<TRow>`), pagination bar (`Pagination`), and KPI metric card with SVG sparkline (`StatCard`).

```tsx
import { DataTable, Pagination, StatCard, type DataTableColumn } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { DataTable, Pagination, StatCard, type DataTableColumn } from 'truncgil-uxigl';

interface OrderRow extends Record<string, unknown> {
  id: string;
  customer: string;
  amount: string;
}

const COLUMNS: DataTableColumn<OrderRow>[] = [
  { key: 'customer', header: 'Müşteri / Customer', sortable: true },
  { key: 'amount', header: 'Tutar / Amount', align: 'right', sortable: true },
];

export function DataTableAndStatCardExample() {
  const [page, setPage] = useState(1);
  const rows: OrderRow[] = [
    { id: '1', customer: 'Trunçgil Teknoloji', amount: '₺148.500' },
    { id: '2', customer: 'Anadolu Lojistik', amount: '₺92.400' },
  ];

  return (
    <div style={{ display: 'grid', gap: 14 }}>
      <StatCard
        label="Aylık Gelir / MRR"
        value="₺1.42M"
        delta="+18.4%"
        trend="up"
        tone="success"
        sparklineData={[28, 34, 31, 42, 49, 58, 64]}
      />
      <DataTable<OrderRow> columns={COLUMNS} data={rows} rowKey="id" searchable selectable />
      <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
    </div>
  );
}
```

## Props

### `DataTable<TRow>`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `columns` | `DataTableColumn<TRow>[]` | Required | `{ key, header, sortable?, align?, width?, render? }` sütun tanımları / Column definitions |
| `data` / `rowKey` | `TRow[]` / `keyof TRow & string` | Required | Satır kayıtları ve benzersiz anahtar alanı / Row records and unique row key |
| `variant` / `size` | `'default' \| 'striped' \| 'bordered' \| 'minimal'` / `'sm' \| 'md' \| 'lg'` | `'default'` / `'md'` | Tablo yüzey stili ve yoğunluğu / Surface style and padding density |
| `searchable` / `selectable` / `stickyHeader` | `boolean` | `true` / `false` / `false` | Anlık arama, satır seçimi ve sabit başlık / Live search filter, row checkboxes, and sticky `<thead>` |
| `searchPlaceholder` / `emptyMessage` | `string` | Built-in | Arama kutusu ipucu ve boş durum mesajı / Search placeholder and empty state copy |
| `toolbarRight` / `footerSummary` / `onRowClick` | `ReactNode` / `ReactNode` / `(row: TRow) => void` | `undefined` | Araç çubuğu, alt özet ve satır tıklama geri çağrısı / Toolbar slot, footer summary, and row click callback |

### `Pagination` & `StatCard`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `currentPage` / `totalPages` / `onPageChange` (`Pagination`) | `number` / `number` / `(next: number) => void` | `1` / Required / Required | Aktif sayfa, toplam sayfa ve geçiş geri çağrısı / Active page, total pages, and change handler |
| `totalItems` / `pageSize` / `pageSizeOptions` / `onPageSizeChange` (`Pagination`) | `number` / `number` / `number[]` / `(s: number) => void` | `undefined` | Toplam kayıt ve sayfa boyutu seçici / Total count and page-size selector |
| `label` / `value` (`StatCard`) | `string` / `string` | Required | KPI başlığı ve biçimlendirilmiş değer / Metric title and formatted readout |
| `delta` / `trend` / `tone` (`StatCard`) | `string` / `'up' \| 'down' \| 'neutral'` / `SemanticTone` | `undefined` / `'up'` / `'primary'` | Değişim rozeti, trend yönü ve renk tonu / Delta badge, trend direction, and tone |
| `sparklineData` / `icon` / `subtitle` (`StatCard`) | `number[]` / `ReactNode` / `string` | 7-pt sample / `undefined` | SVG kıvılcım serisi, ikon ve alt açıklama / SVG sparkline series, icon, and subtitle |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `DataTable` sıralanabilir sütun başlıkları klavye (`Enter` / `Space`) ve `aria-sort` özniteliğini destekler / Sortable column headers support keyboard activation and `aria-sort`.
- **TR / EN:** Büyük veri setleri (10.000+ satır, formül, canlı CSV) için `DataTable` yerine [`SheetGLGridAdapter`](./WebGLAndAdapters.md) kullanın / Use `SheetGLGridAdapter` for high-volume spreadsheets with formulas.
