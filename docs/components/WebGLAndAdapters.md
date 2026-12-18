# WebGL & Adapters (`WebGLAuroraCanvas`, `SheetGLGridAdapter`, `FileManGLExplorerAdapter`)

**TR:** Düşük güç tüketimli WebGL arka plan kanvası (`WebGLAuroraCanvas`), 120 FPS WebGL veri ızgarası (`SheetGLGridAdapter`) ve WebGL2 sanal dosya gezgini (`FileManGLExplorerAdapter`).  
**EN:** Ultra-low-power WebGL ambient canvas (`WebGLAuroraCanvas`), 120 FPS WebGL spreadsheet DataGrid (`SheetGLGridAdapter`), and WebGL2 virtual file explorer (`FileManGLExplorerAdapter`).

```tsx
import {
  WebGLAuroraCanvas,
  SheetGLGridAdapter,
  FileManGLExplorerAdapter,
} from 'truncgil-uxigl';
```

## Kullanım / Usage

```tsx
import {
  WebGLAuroraCanvas,
  SheetGLGridAdapter,
  FileManGLExplorerAdapter,
} from 'truncgil-uxigl';

export function WebGLAdaptersExample() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <WebGLAuroraCanvas />
      <SheetGLGridAdapter
        datasetPreset="finance-erp"
        initialRowCount={500}
        height={460}
        showPresetSwitcher
        showFormulaBar
        locale="tr"
      />
      <FileManGLExplorerAdapter
        height={480}
        driverType="vfs_memory"
        enableDualPane={false}
        enableRibbonToolbar
      />
    </div>
  );
}
```

## Props

### `WebGLAuroraCanvas`
- **TR / EN:** Doğrudan prop almaz; `useTheme()` üzerinden `webglEnabled`, `webglPreset`, `webglIntensity`, `reducedMotion` ve aktif renk paletini okur / Takes no props; controlled entirely via `ThemeProvider` (`webglEnabled`, `webglPreset`, `webglIntensity`, `reducedMotion`).

### `SheetGLGridAdapter`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `datasetPreset` | `'finance-erp' \| 'cloud-telemetry' \| 'hr-payroll' \| 'inventory-supply'` | `'finance-erp'` | Hazır kurumsal veri senaryosu / Built-in enterprise dataset preset |
| `initialRowCount` | `number` | Preset default | Başlangıç satır sayısı / Initial generated row count |
| `height` | `number \| string` | `520` | Izgara kapsayıcı yüksekliği / Grid container height |
| `showPresetSwitcher` / `showControlBar` / `showFormulaBar` | `boolean` | `true` | Senaryo seçici, araç çubuğu ve formül çubuğu görünürlüğü / Toggles preset switcher, control bar, and formula bar |
| `batchEditMode` | `boolean` | `false` | Toplu hücre düzenleme modu / Enables batch cell editing mode |
| `presetStyle` / `locale` | `'apple' \| 'google'` / `'tr' \| 'en'` | `'apple'` / `'tr'` | Görsel stil önayarı ve arayüz dili / Visual preset style and UI locale |

### `FileManGLExplorerAdapter`
| Prop | Type | Default | TR / EN Açıklama / Description |
| :--- | :--- | :--- | :--- |
| `defaultViewMode` | `ExplorerViewMode` | Default view | Başlangıç görünüm modu (`details`, `webgl_spatial`, `webgl_diskmap`, vb.) / Initial explorer view mode |
| `driverType` | `'vfs_memory' \| 'vfs_localstorage' \| 'rest_connector'` | `'vfs_memory'` | Sanal dosya sistemi sürücüsü / Virtual file system storage driver |
| `height` | `number \| string` | `540` | Gezgin konteyner yüksekliği / Explorer container height |
| `enableDualPane` / `enableRibbonToolbar` / `enableDetailsInspector` / `showQuickToolbar` | `boolean` | Preset defaults | Çift bölme, şerit araç çubuğu, detay denetçisi ve hızlı çubuk / Dual-pane, ribbon toolbar, inspector, and quick toolbar toggles |
| `locale` | `SupportedLocale` | `'tr'` | Gezgin arayüz dili / Explorer UI locale |

## Erişilebilirlik & Notlar / Accessibility & Notes

- **TR / EN:** Tek-Aktif-Motor ilkesi gereği aynı görünümde aynı anda yalnızca bir ağır WebGL tuvali (`SheetGL` veya `FileManGL`) mount edilmesi önerilir / Follow the Single-Active-Engine policy by mounting one heavy WebGL canvas per view.
- **TR / EN:** `WebGLAuroraCanvas` boştayken `0%` CPU/GPU tüketir ve `reducedMotion` açıkken animasyonu durdurur / `WebGLAuroraCanvas` consumes 0% idle CPU/GPU and respects `reducedMotion`.
