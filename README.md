# uxiGL — Modular Liquid Glass × Dynamic Tonal Design System

> **Uniting User Experience (UX), User Interface (UI), and Hardware-Accelerated WebGL (`SheetGL` + `FileManGL`) into a Single Enterprise Architecture.**

[![Version](https://img.shields.io/badge/version-3.6.6-0284c7.svg)](https://github.com/umitunc/uxigl)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6.svg)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-10b981.svg)](https://opensource.org/licenses/MIT)

---

## 🎨 Brand Identity & Single-Glyph Monogram (`U` + `X` + `I`)

**`uxiGL`** is part of the `GL` ecosystem alongside **`SheetGL`** and **`FileManGL`**.

The [`UXILogo`](src/components/brand/UXILogo.tsx) emblem reduces the three letters **U**, **X**, and **I** into a **single unified 3D Liquid-Glass glyph**:
1. **`U` — Outer Liquid-Glass Cradle:** The outer continuous ribbon forms a 3D `U` bowl that holds the entire symbol.
2. **`X` — Intersecting Diagonal Blades:** Two crossed diagonal light ribbons (`\ /`) bridge the arms of the `U`.
3. **`I` — Central Crystalline Pillar:** A vertical luminescent spine passes directly through the center of the `X` and `U`, crowned with a floating diamond node (`•`).

---

## ✨ Key Architectural Highlights

1. **Liquid Glass & Standard Materials:**
   - **Liquid Glass (`Regular` & `Clear`):** Reserved strictly for the floating navigation and transient control layer (`Sidebar`, `TopHeader`, `CommandPalette`, `SegmentedControl`, `Slider` & `Switch` thumbs).
   - **Standard Materials (`UltraThin`, `Thin`, `Regular`, `Thick`):** Applied to the content layer (`Card`, `DataTable`, KPI panels) with 4-tier **Vibrancy** (`label-primary`, `label-secondary`, `label-tertiary`, `fill-vibrant`).
2. **Dynamic Tonal Engine & Live `0px–32px` Border Radius Engine:**
   - **6 Seed Color Palettes:** *Sapphire Blue, Royal Iris, Emerald Mint, Solar Coral, Amber Gold, Titanium Mono* with automatic dark/light tonal adaptation.
   - **Live Corner Geometry (`0px–32px`):** Switch between `Sharp (4px)`, `Squircle (12px)`, `Pill (22px)`, or fine-tune any pixel radius (`0px–32px`) from the TopHeader (`R- | R:12px | R+`), Component Playground, or Theme Studio Drawer.
   - **Global Font Scale (`80%–125%`):** Real-time root `rem` scaling persisted in `localStorage`.
3. **Dual Data Table Architecture (`SheetGL` + Native `<DataTable />`):**
   - **`SheetGLGridAdapter` (WebGL/Canvas DataGrid):** Includes **4 enterprise scenarios** (*SaaS & Enterprise Finance*, *AI & Cloud Node Telemetry*, *Workforce & Payroll Matrix*, *Global Logistics & SKU Inventory*) with live formula evaluation, sorting, filtering, and CSV export.
   - **Native `<DataTable />`:** Zero-GPU semantic HTML table with **4 visual variants** (`default`, `striped`, `bordered`, `compact`), column sorting, search filtering, and row selection.
4. **FileManGL WebGL2 Virtual File System (`FileManGLExplorerAdapter`):**
   - Windows 11 tabbed explorer UX, 3D Spatial View (`webgl_spatial`), Disk Treemap (`webgl_diskmap`), and a 5-layer **NTFS ACL + POSIX (`0755`)** permission engine.
5. **Clean HTML5 History API Routing (`RouteService`):**
   - Every navigation item, tab, breadcrumb, and component renders as a semantic `<a href="...">` with clean URLs (`/`, `/dashboard/*`, `/components/*`, `/docs/*`) and full browser Back/Forward (`popstate`) support.
6. **Zero Idle CPU/GPU Resource Footprint & SOLID Principles:**
   - Single-Active-Engine policy ensures only one heavy canvas (`SheetGL` or `FileManGL`) is mounted per view.
   - Strict Dependency Inversion (`ThemeEngineService`, `StorageService`, `RouteService`) and Open/Closed component contracts.
7. **8 Ready-Made Enterprise Page Templates (`PageTemplatesShowcaseView` & `EnterpriseSettingsPage`):**
   - **Login & Auth (`page-login`):** Split-Screen Enterprise SSO + Centered Floating Liquid Glass card, Passkey/WebAuthn & password visibility toggle.
   - **Register & 2FA (`page-register`):** 3-step onboarding (Account -> Workspace Role -> 6-digit OTP verification) with live password strength meter.
   - **SaaS Pricing (`page-pricing`):** Annual/Monthly billing toggle, interactive Team Seat Calculator (`Slider`), 3-tier pricing cards & FAQ `Accordion`.
   - **User Profile (`page-profile`):** Cover banner, online `Avatar`, 4-KPI strip, skill chips, 2FA/security switches, connected devices & activity timeline.
   - **B2B e-Fatura & Checkout (`page-invoice`):** Printable Turkish GİB e-Invoice line-item table with VAT (%20 KDV) breakdown + live interactive Credit Card preview.
   - **Kanban Sprint Board (`page-kanban`):** 4-column agile board (`Backlog`, `In Progress`, `Code Review`, `Completed`) with instant search filter, task creation & column movement.
   - **404, 500 & Live SLA Status (`page-status`):** 404 Not Found, 500 Planned Cluster Maintenance with Trace ID, and 90-day Uptime SLA Telemetry monitor.
   - **Enterprise Settings & Preferences (`page-settings`):** Tabbed workspace configuration (`Appearance`, `Account`, `Notifications`) directly wired to `ThemeEngineService`, `StorageService` (`uxigl.workspace.settings.v1`), and persistent workspace preferences.
8. **Scalable Lazy Demo Architecture & Selective UI Registry (v3.6.6):**
   - **Route-Based `React.lazy()` Code-Splitting:** Centralized `src/core/registry/demoRoutes.ts` + `src/features/demos/demoRegistry.ts` splits every showcase demo and its CSS into an isolated on-demand chunk — reducing the initial landing JS bundle by **93.1%** (`1,333 KB -> 91 KB`, `27 KB` gzip) and keeping startup time constant at 100+ demos.
   - **Selective Screen & Atomic Block CLI (`npx truncgil-uxigl add screen:<id> / block:<id>`):** Powered by `registry/ui-registry.json` (**19 screens, 107 atomic blocks**), consumers copy only the exact screens or sub-blocks they want into their own project with automatic `truncgil-uxigl/core` import rewriting and zero unused demo bloat.
   - **Landing Marquee Image & DOM Scaling:** Priority-aware `loading="lazy" decoding="async"` image loading, a 20+ demo marquee cap (14 featured highlights + full category grids), one-click CLI copy buttons per card, and `npm run optimize:previews` WebP audit tooling.
   - **100% Backward-Compatible:** All existing `truncgil-uxigl` imports, subpath exports, `RouteService` aliases, and CLI profile commands work with zero breaking changes.

---

## 🆕 Recent Architectural Changes (v3.6.6)

- **Centralized Demo Registry & Lazy Loading:** Removed all 18 static demo imports from `src/App.tsx` (reduced from 1,610 lines to ~430 lines) in favor of `demoRoutes.ts`, `demoRegistry.ts`, `DemoSuspenseFallback`, `AppSidebarConfig`, and `AppCommandActions`.
- **Selective UI Registry & CLI (`bin/lib/registryCommand.mjs`):** Added `npx truncgil-uxigl list screens|blocks` and `npx truncgil-uxigl add screen:<id> block:<id>` with `--dir`, `--dry-run`, and `--overwrite` support, plus `npm run generate:registry`.
- **Props-First Pilot Demos:** Updated `SkilloraGLDemo` and `NuvestaGLDemo` to accept optional live data props (`curriculum`, `assignments`, `properties`, etc.) with built-in showcase defaults.
- **Full Technical Specification (TR / EN):** See [Scalable Demo Architecture & Selective UI Registry Guide](docs/SCALABLE_DEMOS_AND_UI_REGISTRY.md).

---

## 🔗 Application Route Map

| URL Route | View / Module | Description |
| :--- | :--- | :--- |
| `/` | `UXILandingPage` | Full-screen `uxiGL` product landing page with live interactive preview & phonetic guide |
| `/demos/flow-workspace` | `FlowWorkspaceDemo` | FlowGL Workspace — Full-screen enterprise productivity & inner pages showcase |
| `/demos/cargogl` | `CargoGLDemo` | CargoGL — Global logistics, fleet telemetry & supply chain showcase |
| `/demos/synthgl` | `SynthGLDemo` | SynthGL — AI orchestration, neural pipelines & model studio showcase |
| `/dashboard/overview` | `AppleGoogleAppShowcase` | Command Center Overview (KPIs, neural telemetry, native table & SheetGL summary) |
| `/dashboard/analytics` | `AppleGoogleAppShowcase` | Live Analytics & Regional Performance Matrix |
| `/dashboard/analytics-telemetry` | `AnalyticsDashboardView` | Interactive Multi-Scenario KPI Telemetry Dashboard (`SheetGL` Finance ERP, Cloud Telemetry, HR Payroll & Supply Chain) |
| `/dashboard/crm-orders` | `SheetGLGridAdapter` | Full-page SheetGL (4 enterprise presets) + Native `<DataTable />` comparison |
| `/dashboard/file-manager` | `FileManGLExplorerAdapter` | Full-page FileManGL WebGL2 Virtual File System Explorer |
| `/dashboard/page-login` | `PageTemplatesShowcaseView` | Enterprise Split-Screen SSO & Centered Floating Glass Login Demo |
| `/dashboard/page-register` | `PageTemplatesShowcaseView` | 3-Step Registration, Role Onboarding & 6-Digit 2FA OTP Verification Demo |
| `/dashboard/page-pricing` | `PageTemplatesShowcaseView` | SaaS Pricing Plans, Annual Discount Switcher & Interactive Team Seat Calculator |
| `/dashboard/page-profile` | `PageTemplatesShowcaseView` | Developer Portfolio, Security Switches, Connected Devices & Activity Timeline |
| `/dashboard/page-invoice` | `PageTemplatesShowcaseView` | Printable B2B e-Fatura Table & Live Credit Card Checkout Preview |
| `/dashboard/page-kanban` | `PageTemplatesShowcaseView` | 4-Column Agile Sprint & Task Management Board Demo |
| `/dashboard/page-status` | `PageTemplatesShowcaseView` | 404 Not Found, 500 Cluster Maintenance & 90-Day Live Uptime SLA Monitor |
| `/dashboard/page-settings` | `EnterpriseSettingsPage` | Enterprise Workspace Settings, Live Theme/Appearance Sync, Account Profile & Notification Preferences |
| `/dashboard/smart-cluster` | `AppleGoogleAppShowcase` | AI Neural Engine Compilation & Hardware Cluster Controls |
| `/components/inputs/:id` | `InteractivePlayground` | Form Controls (`button`, `input`, `switch`, `checkbox`, `slider`) |
| `/components/surfaces/:id` | `InteractivePlayground` | Surfaces, Navigation & Page Templates (`card`, `segmented-control`, `tabs-accordion`, `sidebar`, `page-templates`, `modal-command`) |
| `/components/feedback/:id` | `InteractivePlayground` | Data & Feedback (`chips-badges`, `progress-avatar`, `datatable-statcard`, `filemangl-explorer`) |
| `/docs/:topic` | `ArchitectureDocsView` | Interactive Documentation (`getting-started`, `theming-tokens`, `layout-shell`, `cli-shortcuts`, `page-templates`) |

---

## 🚀 Quick Start (Smart Parameterized Setup)

### 1. Install Only What You Need (Zero-Breaking Profile-Based Setup)

Existing apps using `npm install truncgil-uxigl` stay **100% backward-compatible**, while profile-based CLI scaffolding and **Subpath Exports** (`truncgil-uxigl/core`, `truncgil-uxigl/landing`) keep unused WebGL/DataGrid/demo modules at **0 KB in your production browser bundle**:

```bash
# Landing Page only (ultra-light, zero optional peer packages)
npx truncgil-uxigl install --profile=landing

# Core UI & Theme Engine only
npx truncgil-uxigl install --profile=core

# SaaS App (Core + Landing + 8 Page Templates + Theme Studio)
npx truncgil-uxigl install --profile=saas --with=liquid-glass

# Enterprise Suite (SheetGL + FileManGL + Liquid Glass)
npx truncgil-uxigl install --profile=enterprise

# OSGL Desktop Workspace
npx truncgil-uxigl install --profile=osgl

# Add modules later anytime
npx truncgil-uxigl add sheet fileman

# Or selectively copy ONLY the screens / atomic blocks you want (zero unused demo code)
npx truncgil-uxigl list screens
npx truncgil-uxigl list blocks skillora
npx truncgil-uxigl add screen:skillora
npx truncgil-uxigl add block:skillora-calendar-panel block:nuvesta-filter-rail --dir=src/ui
```

See the full [Parameterized Installation, Profiles & Subpath Exports Guide](docs/INSTALLATION_AND_PROFILES.md), [Scalable Demo Architecture & Selective UI Registry Guide](docs/SCALABLE_DEMOS_AND_UI_REGISTRY.md), and [LandingGLTemplate Guide](docs/components/LandingGLTemplate.md).

### 2. Scaffold Ready-to-Use Workspace via NPX

```bash
# Generates a pre-configured <UXIWorkspace /> or Landing component
npx truncgil-uxigl init --template landing
```

### 3. Usage Example

#### Option A: Full OSGL Desktop & Multi-Shell Application (`<OSGLApp />`)

```tsx
import React from 'react';
import { OSGLApp, Card, SheetGLGridAdapter, type OSWorkspaceApp } from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';

const APPS: OSWorkspaceApp[] = [
  {
    id: 'overview',
    label: 'Overview',
    shortLabel: 'Home',
    googleIcon: 'dashboard',
    category: 'Workspace',
    gradient: 'linear-gradient(135deg, #2563eb, #06b6d4)',
    defaultOpen: true,
    element: <Card variant="glass" title="OSGL Ready">Full desktop + classic shell</Card>,
  },
  {
    id: 'sheet',
    label: 'SheetGL',
    shortLabel: 'Sheet',
    googleIcon: 'table_chart',
    category: 'Data',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    fullBleed: true,
    element: <SheetGLGridAdapter scenario="saas_finance" />,
  },
];

export default function App() {
  return <OSGLApp apps={APPS} storageScopeKey="my-app-osgl" brandTitle="MyApp" />;
}
```

#### Option B: Standard Component Usage

```tsx
import React from 'react';
import {
  ThemeProvider,
  ToastProvider,
  Button,
  Card,
  SheetGLGridAdapter,
  FileManGLExplorerAdapter,
} from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';

export default function App() {
  return (
    <ThemeProvider defaultMode="dark" defaultPalette="cupertino-blue" defaultRadius={12}>
      <ToastProvider>
        <Card variant="glass" title="uxiGL Enterprise Dashboard">
          <SheetGLGridAdapter datasetPreset="finance-erp" />
        </Card>
      </ToastProvider>
    </ThemeProvider>
  );
}
```

### 4. Local Development & NPM Library Build

```bash
# Start Vite development server
npm run dev

# Run Vitest unit & component test suite
npm test

# Build both demo SPA (dist/index.html) and npm library bundle (dist/lib)
npm run build

# Or compile the npm library & TypeScript declarations only
npm run build:lib

# Run package diagnostics
npm run doctor
```

---

## 📄 License

MIT License • Crafted with ❤️ by [Trunçgil Teknoloji](https://www.truncgil.com)
