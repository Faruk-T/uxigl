# Layout Shell (`Sidebar`, `TopHeader`, `WorkspaceShellGallery`)

**TR:** 5 farklı modlu kurumsal yan menü (`Sidebar`), üst çalışma alanı çubuğu (`TopHeader`) ve çalışma kabuğu önayar galerisi (`WorkspaceShellGallery`).  
**EN:** Five-mode enterprise navigation rail (`Sidebar`), workspace top bar (`TopHeader`), and workspace shell preset gallery (`WorkspaceShellGallery`).

```tsx
import { Sidebar, TopHeader, WorkspaceShellGallery } from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import { useState } from 'react';
import { Sidebar, TopHeader, GoogleIcon, type SidebarNavGroup, type SidebarVariant } from 'truncgil-uxigl';

const GROUPS: SidebarNavGroup[] = [
  {
    id: 'main',
    title: 'WORKSPACE',
    items: [{ id: 'overview', label: 'Dashboard', href: '/dashboard/overview', icon: <GoogleIcon name="dashboard" size={16} /> }],
  },
];

export function LayoutShellExample() {
  const [active, setActive] = useState('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [variant, setVariant] = useState<SidebarVariant>('stacked-vertical');

  return (
    <div style={{ display: 'flex', minHeight: 360 }}>
      <Sidebar
        groups={GROUPS}
        activeItemId={active}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        variant={variant}
        onToggleCollapse={() => setCollapsed((v) => !v)}
        onCloseMobile={() => setMobileOpen(false)}
        onSelect={(id) => setActive(id)}
        onOpenCommandPalette={() => {}}
        onOpenThemeStudio={() => {}}
      />
      <div style={{ flex: 1, minWidth: 0 }}>
        <TopHeader
          breadcrumbs={[{ id: 'root', label: 'uxiGL', href: '/' }, { id: 'dash', label: 'Dashboard' }]}
          sidebarVariant={variant}
          onSidebarVariantChange={setVariant}
          onOpenMobileMenu={() => setMobileOpen(true)}
          onOpenCommandPalette={() => {}}
          onOpenThemeStudio={() => {}}
        />
      </div>
    </div>
  );
}
```

## Props

### `Sidebar`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `groups` | `SidebarNavGroup[]` | Required | Hiyerarşik menü grupları ve alt öğeleri / Hierarchical navigation groups and sub-items |
| `activeItemId` / `activeSubItemId` | `string` / `string` | Required / `undefined` | Aktif ana ve alt menü kimliği / Active primary and secondary item IDs |
| `collapsed` / `mobileOpen` | `boolean` | Required | Daraltılmış ray ve mobil çekmece durumu / Collapsed rail and mobile drawer flags |
| `variant` | `'standard' \| 'mini-rail' \| 'stacked-vertical' \| 'dual-column' \| 'drawer'` | `'standard'` | 5 kenar çubuğu yerleşim mimarisi / Five sidebar layout architectures |
| `onSelect` / `onToggleCollapse` / `onCloseMobile` | Callbacks | Required | Seçim, daraltma ve mobil kapatma geri çağrıları / Selection, collapse, and mobile close handlers |
| `onOpenCommandPalette` / `onOpenThemeStudio` | `() => void` | Required | `⌘K` ve Tema Stüdyosu tetikleyicileri / Command Palette and Theme Studio triggers |
| `brandTitle` / `brandSubtitle` / `brandBadge` / `brandLogo` | `ReactNode` | `undefined` | Özel marka başlığı, rozeti ve logosu / Custom brand header slots |
| `accentColor` / `secondaryGroups` / `user` | `string` / `SidebarNavGroup[]` / `object` | `undefined` | Vurgu rengi, çift kolon ikincil menü ve alt kullanıcı kartı / Accent color, dual-column groups, and footer user card |

### `TopHeader` & `WorkspaceShellGallery`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `breadcrumbs` (`TopHeader`) | `BreadcrumbItem[]` | Required | Rota ekmek kırıntısı listesi / Route breadcrumb trail |
| `onOpenMobileMenu` / `onOpenCommandPalette` / `onOpenThemeStudio` (`TopHeader`) | `() => void` | Required | Mobil menü, `⌘K` ve Tema Stüdyosu geri çağrıları / Mobile menu, `⌘K`, and Theme Studio callbacks |
| `sidebarVariant` / `onSidebarVariantChange` (`TopHeader`) | `SidebarVariant` / `(v: SidebarVariant) => void` | `undefined` | Canlı kenar çubuğu modu seçici / Live sidebar variant switcher |
| `value` / `onChange` (`WorkspaceShellGallery`) | `WorkspaceShellPreset \| undefined` / `(next: WorkspaceShellPreset) => void` | `'auto'` / Required | Seçili çalışma alanı kabuğu önayarı (`auto`, `osgl`, `enterprisegl`, vb.) / Active workspace shell preset |
| `defaultRoleShell` / `compact` / `hideHeader` (`WorkspaceShellGallery`) | `ConcreteWorkspaceShellId` / `boolean` / `boolean` | `'enterprisegl'` / `false` / `false` | Rol varsayılanı, sıkı görünüm ve başlık gizleme / Role default, compact mode, and header toggle |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** `Sidebar` öğeleri `href` verildiğinde semantik `<a href>` üretir; Ctrl/Cmd ile yeni sekmede açmayı korur / Renders semantic `<a>` links when `href` is provided, preserving native new-tab clicks.
- **TR / EN:** `WorkspaceShellGallery` kartları ve "Rol Varsayılanı" düğmesi `aria-pressed` ile aktif seçimi bildirir / Exposes `aria-pressed` on the Role Default button and shell preset cards.
