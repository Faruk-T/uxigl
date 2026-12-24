# IsoGL — WebGL İzometrik İşletim Sistemi (Isometric OSGL)

**IsoGL**, `OSGL` masaüstü deneyimini 3B **WebGL izometrik ızgara** üzerine taşıyan, **Domain-Driven Design (DDD)** ve **SOLID** prensipleriyle tasarlanmış yenilikçi işletim sistemi kabuğudur.

## Merkez İzometrik Uygulama Logosu (Default Brand Logo Hub)

IsoGL'de inşa edilen her uygulama, haritanın tam merkezinde (`gx: 0, gy: 0`, `span: 2`, `isNexus: true`) konumlanan **3B izometrik bir uygulama logosu** etrafında organize olur. Sistemdeki tüm modüller (Analytics, SheetGL, FileManGL, Products, Orders, Users, Forms, UI Components, Calendar, Messages, Kanban, Reports) doğrudan bu merkez logoya bağlıdır.

- **Varsayılan Görüntü:** Herhangi bir `brandLogo` prop'u verilmediğinde `uxiGL` resmi 3B izometrik logosu (`/demos/isogl/sprites/iso-uxigl-logo.png`) varsayılan olarak ekrana gelir.
- **Tek Kaynaktan Yönetim:** `brandLogo` yapılandırması aynı anda 3 katmanı besler:
  1. **WebGL İzometrik Sahne Merkezi (`isNexus`):** Haritanın kalbindeki silinemez merkez düğüm (tüm veri/iş akışı hatlarının bağlandığı ana çekirdek).
  2. **İzometrik Giriş Sayfası (`IsoLoginGate`):** Kaide üzerinde süzülen 3B logo, uygulama adı ve alt başlık.
  3. **Üst HUD Barı (`IsoTopHud`):** Sol üst marka logosu ve uygulama başlığı.
- **Kendi Uygulamanız İçin Görsel Standardı:**
  - Format: `512×512` şeffaf arka planlı RGBA `.png`
  - Kamera açısı: `2:1` ortografik izometrik projeksiyon (`30°`)
  - Kompozisyon: Merkeze hizalı, kenarlardan güvenli boşluk bırakılmış 3B izometrik kaide/heykel formu

```mermaid
flowchart TD
    Hub["Merkez 3B İzometrik Logo (uxiGL / Custom App Core)"]
    Hub --> Analytics["Analytics (KPI)"]
    Hub --> SheetGL["SheetGL (Grid)"]
    Hub --> FileManGL["FileManGL (VFS)"]
    Hub --> UIKit["UI Components & Forms"]
    Hub --> Commerce["Products & Orders"]
    Hub --> Collab["Users, Calendar, Messages, Kanban & Reports"]
```

## Mimari Katmanlar

1. **Flagship `uxiGL OS` Blueprint (`uxigl-os`):** Merkezdeki `uxiGL` 3B izometrik logo çekirdeği (`CORE-00`, `2×2`) etrafında `Analytics`, `SheetGL`, `FileManGL`, `Products`, `Orders`, `Users`, `Forms`, `UI Components`, `Calendar`, `Messages`, `Kanban` ve `Reports` modülleri `512×512` 3B izometrik PNG objeler olarak yer alır; hepsi canlı bağlantı hatlarıyla merkez logoya bağlıdır ve tıklandığında gerçek **uxiGL / OSGL** uygulamalarını açar.
2. **Domain & Çoklu Grid Boyutu (`domain/`):** Her modül `1×1`, `2×2` veya `3×3` izometrik kare kaplayabilir (`span`). Sağ tık bağlam menüsü (`IsoContextMenu`) ile modüller büyütülüp küçültülebilir veya boş alana sağ tıklayarak tüm harita grid alanı dinamik olarak genişletilip daraltılabilir.
3. **Sıfır-Bağımlılık WebGL Motoru (`engine/`):** WebGL2/WebGL1 (+ Canvas2D fallback), 2:1 izometrik projeksiyon, hem yerleşik `IsoSpriteKey` hem özel `spriteSrc` URL desteği (`IsoTextureLoader`), çoklu kare derinlik sıralaması, akan bağlantı hatları ve masaüstü + mobil swipe/pinch-to-zoom.
4. **OSGL Pencere & Widget Entegrasyonu (`adapters/` & `IsoGLDemo.tsx`):** `adaptFacilitiesToOSApps` üzerinden doğrudan **OSGL `FloatingWindows`**, **`useWindowManager`**, **`MobileActiveSheet`** ve canlı **`DesktopWidgets`** (Saat, KPI, Sistem vb.) kullanılır.
5. **Kalite (Varsayılan — Liquid Glass v4) ve Performans Modu Mimarisi (`IsoLoginGate`, `IsoBuildDock`, `IsoTopHud`, `IsoSettingsPopover`, `isogl.glass.css`):**
   - **Kalite Modu (varsayılan):** `LiquidGlassProvider` + `GlassSurfaceProvider surface="hybrid"` aktif açılır ve tüm etkileşimli kontroller resmi `liquid-glass` bileşenleriyle render edilir:
     - Giriş ekranı: `GlassInput` (e-posta & parola), `GlassCheckbox` (Oturumu açık tut), `GlassButton` (Giriş Yap / Passkey), `GlassButtonGroup` (tema & mod geçişi).
     - Alt Dock: `GlassTabBar` (`surface="hybrid" lens="frosted"` sürüklenebilir inşa kataloğu), `GlassTabs` (kayan lensli `Seç / Taşı / Bağla / İnşa` araçları), `GlassButtonGroup` (yakınlaştır/uzaklaştır) ve `GlassButton` (küçültülen pencere hapları).
     - Üst HUD & Ayarlar: `GlassTabs` (domain şablonu, etiket modu, tema, grafik modu), `GlassSwitch` (OSGL Widget'ları) ve `GlassButtonGroup` (aksiyonlar & ızgara boyutu).
   - **Performans Modu:** Üst HUD, giriş ekranı veya Görünüm Ayarları üzerinden tek tıkla geçilir (veya `prefers-reduced-motion` aktifse otomatik seçilir); tüm kontroller sıfır WebGL2 maliyetli hafif CSS/native varyantlarına döner.
5. **Kalite (Varsayılan — Liquid Glass v4) ve Performans Modu Mimarisi (`IsoLoginGate`, `IsoBuildDock`, `IsoTopHud`, `IsoSettingsPopover`, `isogl.glass.css`):**
   - **Kalite Modu (varsayılan):** `LiquidGlassProvider` + `GlassSurfaceProvider surface="hybrid"` aktif açılır ve tüm etkileşimli kontroller resmi `liquid-glass` bileşenleriyle render edilir:
     - Giriş ekranı: `GlassInput` (e-posta & parola), `GlassCheckbox` (Oturumu açık tut), `GlassButton` (Giriş Yap / Passkey), `GlassButtonGroup` (tema & mod geçişi).
     - Alt Dock: `GlassTabBar` (`surface="hybrid" lens="frosted"` sürüklenebilir inşa kataloğu), `GlassTabs` (kayan lensli `Seç / Taşı / Bağla / İnşa` araçları), `GlassButtonGroup` (yakınlaştır/uzaklaştır) ve `GlassButton` (küçültülen pencere hapları).
     - Üst HUD & Ayarlar: `GlassTabs` (domain şablonu, etiket modu, tema, grafik modu), `GlassSwitch` (OSGL Widget'ları) ve `GlassButtonGroup` (aksiyonlar & ızgara boyutu).
   - **Performans Modu:** Üst HUD, giriş ekranı veya Görünüm Ayarları üzerinden tek tıkla geçilir (veya `prefers-reduced-motion` aktifse otomatik seçilir); tüm kontroller sıfır WebGL2 maliyetli hafif CSS/native varyantlarına döner.
5. **İzometrik 3B Giriş Sayfası (`IsoLoginGate.tsx` & `isogl.login.css`):** Merkez 3B izometrik uygulama logosu, e-posta/parola doğrulama, Passkey hızlı giriş ve Light/Dark tema desteği sunar.

## Kullanım / Usage (Props-First & DDD)

```tsx
import { IsoGLDemo } from 'truncgil-uxigl/demos';

// 1) Varsayılan uxiGL İzometrik İşletim Sistemi (merkezde varsayılan uxiGL 3B logosu)
<IsoGLDemo />

// 2) Kendi uygulamanızın 3B izometrik logosuyla özelleştirme
<IsoGLDemo
  brandLogo={{
    name: 'Acme OS',
    subtitle: 'Acme Kurumsal İzometrik Operasyon Merkezi',
    src: '/assets/acme-iso-logo.png',
  }}
/>

// 3) Özel Domain Blueprint + Özel Logo + Özel Modül İçeriği
<IsoGLDemo
  blueprint={myCustomBlueprint}
  brandLogo={{ name: 'FabrikaOS', src: '/assets/fabrika-iso.png' }}
  skipLogin
  renderModuleContent={(facility, activeModule) => (
    <MyDomainModuleView facility={facility} module={activeModule} />
  )}
/>
```

## Props (`IsoGLDemoProps`)

| Prop | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `brandLogo` | `IsoBrandLogoConfig` | `uxiGL` (`/demos/isogl/sprites/iso-uxigl-logo.png`) | Merkez 3B izometrik uygulama logosu, adı ve alt başlığı |
| `blueprint` | `IsoBlueprint` | — | Özel domain şablonu (verilmezse yerleşik şablonlar kullanılır) |
| `initialBlueprintId` | `string` | `'uxigl-os'` | Başlangıç şablonu (`'uxigl-os'` \| `'industrial-erp'` \| `'campus-erp'`) |
| `skipLogin` | `boolean` | `false` | Giriş ekranını atlayıp haritayı doğrudan açar |
| `defaultLabelVisibility` | `'hover' \| 'always' \| 'hidden'` | `'hover'` | Harita üzerindeki modül etiketlerinin görünürlük modu |
| `renderModuleContent` | `(facility, mod) => ReactNode` | — | Pencere gövdesini özel domain bileşeniyle doldurur |

### `IsoBrandLogoConfig`

| Alan | Tip | Varsayılan | Açıklama |
| :--- | :--- | :--- | :--- |
| `name` | `string` | `'uxiGL'` | Merkez düğüm, giriş ekranı ve HUD marka adı |
| `subtitle` | `string` | `activeBlueprint.title` | İzometrik giriş ekranı alt başlığı |
| `src` | `string` | `'/demos/isogl/sprites/iso-uxigl-logo.png'` | Özel 3B izometrik şeffaf PNG URL'si |
| `spriteKey` | `IsoSpriteKey` | `'iso-uxigl-logo'` | Yerleşik izometrik sprite anahtarı |
