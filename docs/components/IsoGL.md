# IsoGL — WebGL İzometrik İşletim Sistemi (Isometric OSGL)

**IsoGL**, `OSGL` masaüstü deneyimini 3B **WebGL izometrik ızgara** üzerine taşıyan, **Domain-Driven Design (DDD)** ve **SOLID** prensipleriyle tasarlanmış yenilikçi işletim sistemi kabuğudur.

## Mimari Katmanlar

1. **Flagship `uxiGL OS` Blueprint (`uxigl-os`):** `Dashboard`, `Analytics`, `SheetGL`, `FileManGL`, `Products`, `Orders`, `Users`, `Forms`, `UI Components`, `Calendar`, `Messages`, `Kanban` ve `Reports` modülleri 512×512 3B izometrik PNG objeler olarak haritada yer alır; tıklandığında gerçek **uxiGL / OSGL** uygulamalarını açar.
2. **Domain & Çoklu Grid Boyutu (`domain/`):** Her modül `1×1`, `2×2` veya `3×3` izometrik kare kaplayabilir (`span`). Sağ tık bağlam menüsü (`IsoContextMenu`) ile modüller büyütülüp küçültülebilir veya boş alana sağ tıklayarak tüm harita grid alanı dinamik olarak genişletilip daraltılabilir.
3. **Sıfır-Bağımlılık WebGL Motoru (`engine/`):** WebGL2/WebGL1 (+ Canvas2D fallback), 2:1 izometrik projeksiyon, çoklu kare derinlik sıralaması, akan bağlantı hatları ve masaüstü + mobil swipe/pinch-to-zoom.
4. **OSGL Pencere & Widget Entegrasyonu (`adapters/` & `IsoGLDemo.tsx`):** `adaptFacilitiesToOSApps` üzerinden doğrudan **OSGL `FloatingWindows`**, **`useWindowManager`**, **`MobileActiveSheet`** ve canlı **`DesktopWidgets`** (Saat, KPI, Sistem vb.) kullanılır.
5. **İzometrik 3B Giriş Sayfası (`IsoLoginGate.tsx` & `isogl.login.css`):** 3B izometrik `uxiGL` logosu (`/demos/isogl/sprites/iso-uxigl-logo.png`), e-posta/parola doğrulama, Passkey hızlı giriş, çalışma alanı seçici ve Light/Dark tema desteği sunar.
5. **Görünüm Ayarları & Etiket Modları (`IsoSettingsPopover` & `useIsoPreferences`):** Üst HUD'daki Ayarlar paneli üzerinden modül etiketlerinin **Üstüne Gelince (`hover`)**, **Her Zaman (`always`)** veya **Gizli (`hidden`)** görünüm modları seçilebilir ve `localStorage` üzerinde kalıcı olarak saklanır. Aynı panelden OSGL Widget'ları, tema, grafik modu ve ızgara boyutu da hızlıca yönetilebilir.

## Kullanım / Usage (Props-First & DDD)

```tsx
import { IsoGLDemo } from 'truncgil-uxigl/demos';

// 1) Varsayılan uxiGL İzometrik İşletim Sistemi (OSGL)
<IsoGLDemo />

// 2) Özel Domain Blueprint enjeksiyonu
<IsoGLDemo
  blueprint={myCustomBlueprint}
  skipLogin
  renderModuleContent={(facility, activeModule) => (
    <MyDomainModuleView facility={facility} module={activeModule} />
  )}
/>
```

## Props (`IsoGLDemoProps`)

| Prop | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `blueprint` | `IsoBlueprint` | — | Özel domain şablonu (verilmezse yerleşik şablonlar kullanılır) |
| `initialBlueprintId` | `string` | `'uxigl-os'` | Başlangıç şablonu (`'uxigl-os'` \| `'industrial-erp'` \| `'campus-erp'`) |
| `skipLogin` | `boolean` | `false` | Giriş ekranını atlayıp haritayı doğrudan açar |
| `defaultLabelVisibility` | `'hover' \| 'always' \| 'hidden'` | `'hover'` | Modül etiketlerinin varsayılan görünüm modu |
| `renderModuleContent` | `(facility, mod) => ReactNode` | — | Pencere gövdesini özel domain bileşeniyle doldurur |
