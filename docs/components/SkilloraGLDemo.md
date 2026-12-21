# SkilloraGLDemo

`SkilloraGLDemo` is a warm editorial studio learning dashboard built inside `uxiGL` with Light/Dark theme support, responsive bento layout, interactive curriculum spotlight, active sprint checklist, skill telemetry, weekly schedule & RSVP card, assignments table, and notifications panel.

## Kullanım / Usage

```tsx
import { SkilloraGLDemo } from './src/features/demos/SkilloraGLDemo';

export function App() {
  return <SkilloraGLDemo />;
}
```

## Props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onNavigate` | `(sectionId: string, subItemId?: string) => void` | No | Optional callback triggered when a sidebar navigation item is selected. |

## Architecture

Located under `src/features/demos/skillora/`:

- `skilloraTypes.ts` — Shared TypeScript interfaces and union types.
- `skilloraData.ts` — Static curriculum, sprint tasks, telemetry, calendar events, assignments, and notifications.
- `skillora.theme.css` — Light & Dark CSS custom properties (`--sk-*`), surface elevations, buttons, and focus states.
- `skillora.layout.css` — App shell grid, sidebar drawer behavior, and responsive breakpoints (`1200px`, `1024px`).
- `skillora.widgets.css` — Topbar, hero spotlight, checklist, calendar strip, featured RSVP card, and table styles.
- `SkilloraSidebar.tsx` — Brand header, streak profile card, grouped navigation, and dark Help Center card.
- `SkilloraTopbar.tsx` — Category tabs, search box (`⌘K`), Light/Dark switch, notifications button, and CTA.
- `SkilloraHeroRow.tsx` — Welcome metrics, daily pace bar, Spotlight card, and Curriculum Index selector.
- `SkilloraSpotlightArt.tsx` — Isometric vector mobile/UI preview illustration.
- `SkilloraSprintCard.tsx` — Interactive checklist that recalculates completion percentage in real time.
- `SkilloraTelemetryCard.tsx` — Mini SVG sparkline and skill distribution bars.
- `SkilloraCalendarPanel.tsx` — Week 16 selector, session timeline, and RSVP actions.
- `SkilloraAssignments.tsx` — Filterable deliverable table with score threshold toggle (`≥ 8.0`).
- `SkilloraNotifications.tsx` — Unread notification list with clear-all state.

## Theme Integration

`SkilloraGLDemo` reads `resolvedMode` and `setMode` from `ThemeProvider` (`useTheme()`), and also honors `?theme=light` / `?theme=dark` query overrides. Notifications and interactive actions use `useToast()`.

## Interactive Behaviors

- Switching categories (`UI/UX Design`, `Illustration`, `Typography`) updates the active tab state.
- Selecting any item in the **Curriculum Index** updates the **Spotlight** card and hero metrics.
- Toggling sprint checklist items recalculates `X% · Y of Z complete`.
- Filtering assignments supports both live text search and the `Score ≥ 8.0` toggle.
- Clicking **Accept** / **Reschedule** on the featured **Board meeting** card updates the RSVP badge and emits a toast.
- Clicking **Clear** empties the Notifications panel and resets unread badges.
