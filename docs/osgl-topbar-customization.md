# OSGL Top Menu Bar Customization

Any form control (`Select`, `Input`, etc.) placed inside `OSWorkspaceShell`'s `headerRightSlot` automatically adapts to the OSGL top menubar (`[data-testid='osgl-top-menubar']`).

Projects can customize its dimensions, colors, and hover states by overriding the `--osgl-bar-*` CSS custom properties on `:root` or on the menubar element.

## Available Tokens

| Token | Default | Description |
| :--- | :--- | :--- |
| `--osgl-bar-control-height` | `26px` | Height of `Select` / `Input` controls inside the menubar |
| `--osgl-bar-control-radius` | `7px` | Border radius of menubar controls |
| `--osgl-bar-control-padding-x` | `8px` | Horizontal padding inside `Select` triggers |
| `--osgl-bar-control-font-size` | `11.5px` | Font size of menubar controls |
| `--osgl-bar-control-font-weight` | `650` | Font weight of `Select` triggers |
| `--osgl-bar-control-gap` | `5px` | Gap between icon, text, and chevron inside `Select` triggers |
| `--osgl-bar-pill-bg` | `rgba(255, 255, 255, 0.16)` | Background surface of menubar controls |
| `--osgl-bar-pill-hover-bg` | `rgba(255, 255, 255, 0.24)` | Hover / open background surface |
| `--osgl-bar-pill-border` | `rgba(255, 255, 255, 0.24)` | Border color of menubar controls |
| `--osgl-bar-pill-hover-border` | `rgba(255, 255, 255, 0.36)` | Hover / open border color |
| `--osgl-bar-fg` | `#ffffff` | Foreground text and icon color |

## Example

```css
:root {
  --osgl-bar-control-height: 28px;
  --osgl-bar-control-radius: 999px;
  --osgl-bar-pill-bg: rgba(15, 23, 42, 0.32);
  --osgl-bar-pill-hover-bg: rgba(15, 23, 42, 0.48);
  --osgl-bar-pill-border: rgba(255, 255, 255, 0.22);
  --osgl-bar-fg: #f8fafc;
}
```

## Notes

- Controls inherit `--osgl-bar-fg` automatically, including icons, values, and chevrons.
- Light-background wallpapers automatically update `--osgl-bar-fg`, `--osgl-bar-pill-bg`, and `--osgl-bar-pill-border` on `TopMenuBar`.
- Source styles live in `src/styles/uxu/layout-topbar-shell.css`.
