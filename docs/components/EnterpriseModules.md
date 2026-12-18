# Enterprise Modules (`Calendar`, `Messenger`, `Kanban`, `Profile`, `Reports`, `Analytics`, `AnalogDigitalClock`)

**TR:** Kontrollü veya yerleşik durumla (opsiyonel `storageKey` kalıcılığı ve `locale: 'tr' | 'en'`) doğrudan kullanılabilen 7 tam kapsamlı kurumsal uygulama modülü.  
**EN:** Seven full-featured enterprise composite modules supporting controlled or uncontrolled state (`storageKey` persistence and `locale: 'tr' | 'en'`).

```tsx
import {
  Calendar,
  Messenger,
  Kanban,
  Profile,
  Reports,
  Analytics,
  AnalogDigitalClock,
} from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { Analytics, Kanban, AnalogDigitalClock } from 'truncgil-uxigl';

export function EnterpriseModulesExample() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <AnalogDigitalClock locale="tr" size={136} showDate showFormatToggle />
      <Analytics locale="tr" defaultPeriod="30d" onExport={(period) => console.log(period)} />
      <Kanban locale="tr" defaultView="board" showStats enableDragDrop />
    </div>
  );
}
```

## Props

| Component | Key Props (`Type`) | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `Calendar` | `events?`, `onEventsChange?`, `initialEvents?`, `defaultView?: 'month' \| 'week' \| 'day' \| 'agenda'`, `defaultDate?`, `locale?: 'tr' \| 'en'`, `showClock?: boolean` | `'week'` / `'tr'` / `true` | Sürükle-bırak takvim, ajanda ve opsiyonel saat paneli / Drag-and-drop calendar with agenda and clock sidebar |
| `Messenger` | `conversations?`, `onConversationsChange?`, `initialConversations?`, `storageKey?`, `locale?: 'tr' \| 'en'`, `height?: number \| string`, `compact?: boolean` | `'tr'` / `560` | Çoklu sohbet, arama, yanıtlama, emoji tepkileri ve mobil görünüm / Multi-thread chat with replies, reactions, and responsive pane |
| `Kanban` | `tasks?`, `onTasksChange?`, `initialTasks?`, `columns?`, `locale?: 'tr' \| 'en'`, `defaultView?: 'board' \| 'list'`, `showStats?: boolean`, `enableDragDrop?: boolean` | `'tr'` / `'board'` / `true` | 4 sütunlu Agile görev panosu, liste görünümü ve klavye hareketi / Agile sprint board, list view, and keyboard card movement |
| `Profile` | `profile?`, `onProfileChange?`, `initialProfile?`, `defaultTab?: 'overview' \| 'security' \| 'activity'`, `locale?: 'tr' \| 'en'`, `storageKey?`, `onSave?` | `'overview'` / `'tr'` | Kullanıcı profili, yetenekler, 2FA/oturum güvenliği ve aktivite akışı / User profile, skills, security sessions, and activity log |
| `Reports` | `reports?`, `onReportsChange?`, `initialReports?`, `locale?: 'tr' \| 'en'`, `storageKey?`, `onDownload?`, `onGenerateReport?` | `'tr'` | Kurumsal rapor merkezi, önizleme ve özel rapor oluşturucu / Enterprise reports gallery with preview and generator modal |
| `Analytics` | `period?: '24h' \| '7d' \| '30d' \| '1y'`, `onPeriodChange?`, `defaultPeriod?`, `dataset?`, `locale?: 'tr' \| 'en'`, `title?`, `subtitle?`, `onExport?` | `'30d'` / `'tr'` | Dönem seçicili KPI, SVG alan/çubuk grafiği ve kanal kırılımı / Period-switched KPIs, SVG area/bar chart, and channel breakdown |
| `AnalogDigitalClock` | `size?: number`, `showSeconds?: boolean`, `hour12?: boolean`, `locale?: 'tr' \| 'en'`, `variant?: 'glass' \| 'tonal'`, `showDate?: boolean`, `showFormatToggle?: boolean`, `compact?: boolean`, `scale?: number` | `136` / `true` / `false` / `'tr'` / `'glass'` | SVG analog kadran + canlı dijital saat ve 24H/12H geçişi / SVG analog dial + live digital readout with 24H/12H toggle |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `Analytics` grafik veri noktaları `tabIndex={0}` ve `role="graphics-symbol"` ile klavye odağını, kanal çubukları ise `role="progressbar"` semantiğini destekler / `Analytics` chart points support keyboard focus and breakdown bars expose `role="progressbar"`.
- **TR / EN:** `Kanban` liste görünümü satırları `Enter`/`Space` ile açılır; kart içi kolon taşıma düğmesi kabarcıklanmadan çalışır / `Kanban` list rows support keyboard activation and nested move buttons stop event bubbling.
- **TR / EN:** Tüm modüller `locale="tr"` veya `locale="en"` ile tam çift dilli arayüz sunar / Every module supports full bilingual `tr`/`en` rendering.
