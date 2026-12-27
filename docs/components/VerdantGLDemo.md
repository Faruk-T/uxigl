# VerdantGLDemo

Botanik çam yeşili ve lime paletli kişisel sağlık ve klinik randevu paneli / Botanical pine-and-lime personal health and clinical appointment dashboard (`src/features/demos/VerdantGLDemo.tsx`).

## Kullanım / Usage

```tsx
import { VerdantGLDemo } from 'truncgil-uxigl/demos';

<VerdantGLDemo />
```

## Kurulum & Rota / Install & Route

- **Live Route:** `/demos/verdantgl` (aliases: `verdant`, `verdant-clinic`, `yarrow`)
- **CLI Install:** `npx truncgil-uxigl add screen:verdantgl`

## Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `onNavigate` | `(sectionId: string, subItemId?: string) => void` | `undefined` | Optional navigation callback when embedded in a host shell. |
| `patient` | `VerdantPatientProfile` | `VERDANT_PATIENT` | Patient name, ID, clinic name, date label, sync time, and initials. |
| `initialMedications` | `readonly VerdantMedicationItem[]` | `VERDANT_INITIAL_MEDICATIONS` | Initial daily medication strip items. |

## Modüller / Architecture

- `verdantTypes.ts` — Shared TypeScript contracts.
- `verdantData.ts` — Default showcase patient, vitals, medications, doctors, calendar, and time slots.
- `verdant.theme.css` / `verdant.layout.css` / `verdant.cards.css` / `verdant.booking.css` — Isolated `vg-` prefixed Light & Dark stylesheets.
- `VerdantSidebar`, `VerdantTopbar`, `VerdantGreetingBanner` — Navigation rail, top search bar, and daily check-in hero.
- `VerdantHeartRateCard`, `VerdantSleepCard`, `VerdantGlucoseCard`, `VerdantWeightCard` — Interactive SVG vitals cards.
- `VerdantMedicationStrip`, `VerdantBookingPanel` — Daily medication tracker and appointment booking rail.
