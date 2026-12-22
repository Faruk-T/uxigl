# NuvestaGLDemo

`NuvestaGLDemo` is a 3-column modern real estate marketplace and property discovery interface built inside `uxiGL`, featuring full Light/Dark theme support, multi-facet filtering with a price histogram, featured & grid/list property feeds, an interactive right-hand property inspector with photo gallery thumbnails, a vector neighborhood map card with layer toggles (`All`, `Transit`, `Comps`), and a lease & cost snapshot.

## Kullanım / Usage

```tsx
import { NuvestaGLDemo } from './src/features/demos/NuvestaGLDemo';

export function App() {
  return <NuvestaGLDemo />;
}
```

## Props

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `onNavigate` | `(sectionId: string, subItemId?: string) => void` | No | Optional navigation callback when integrating inside a host shell. |

## Architecture

Located under `src/features/demos/nuvesta/`:

- `nuvestaTypes.ts` — Shared TypeScript interfaces and union types.
- `nuvestaData.ts` — Curated listings, filter metadata, reviews, advisor details, and map pins.
- `nuvesta.theme.css` — Light & Dark CSS custom properties (`--nv-*`), button styles, and focus rings.
- `nuvesta.layout.css` — Sticky topbar, 3-column shell grid, and responsive breakpoints (`1280px`, `1080px`, `860px`, `520px`).
- `nuvesta.filters.css` — Custom filter cards, checkboxes, price histogram, slider, size chips, and verified switch.
- `nuvesta.cards.css` — Feed header, featured horizontal residence card, 2-column grid / list cards, and pagination.
- `nuvesta.detail.css` — Right inspector hero gallery, thumbnails, price box, tabs, advisor card, interactive map, and lease snapshot.
- `NuvestaTopbar.tsx` — Brand header, `Buy` / `Rent` / `Favorites` mode selector, search input, Light/Dark toggle, and user profile chip.
- `NuvestaFilterRail.tsx` — Location, Price Range (presets + histogram + slider), Size & Rooms, Type of Place, Amenities, and Verified Listings switch.
- `NuvestaFeaturedCard.tsx` — Highlighted horizontal property card with `Selected · Verified` badges and 3D Tour indicator.
- `NuvestaPropertyCard.tsx` — Grid/List residence card with favorite toggle, rating pill, and `Details →` action.
- `NuvestaMapCard.tsx` — Interactive SVG neighborhood map with `All` / `Transit` / `Comps` layers, zoom controls, and walk-time badges.
- `NuvestaDetailPanel.tsx` — Hero gallery switcher, price box, `Overview` / `Reviews` / `About` tabs, advisor card, `Schedule Tour` / `Order Now` CTAs, map preview, and lease snapshot.

## Theme Integration

`NuvestaGLDemo` consumes `resolvedMode` and `setMode` from `ThemeProvider` (`useTheme()`), and honors `?theme=light` / `?theme=dark` query string overrides for direct preview rendering.

## Interactive Behaviors

- Switching `Buy`, `Rent`, and `Favorites` updates the residence feed dynamically.
- Multi-facet filtering combines Location checkboxes, Price Range presets/slider, Beds/Baths pills, Min/Max Sq ft, Place Type, Amenities, Verified switch, and live search text.
- Clicking any property card updates the right-hand inspector gallery, pricing, specs, reviews, map, and lease snapshot.
- Switching gallery thumbnails updates the inspector hero image.
- Toggling the bookmark icon adds/removes residences from Favorites and emits toast feedback.
- Switching map layers (`All`, `Transit`, `Comps`) and zoom buttons updates the neighborhood preview live.
