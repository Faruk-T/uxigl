# IsoGL — Domain-Driven WebGL İzometrik Masaüstü & Komut Merkezi

**IsoGL**, klasik 2D pencere/ikon masaüstünün yerine **SimCity / Red Alert** hissiyatında çalışan, **Domain-Driven Design (DDD)** ve **SOLID** prensipleriyle tasarlanmış WebGL tabanlı izometrik uygulama kabuğudur.

## Mimari Katmanlar

1. **Domain Katmanı (`src/features/demos/isogl/domain/`):** Saf TypeScript kontratları (`IsoBlueprint`, `IsoFacility`, `IsoProcessLink`), iş kuralları (`isoWorldRules.ts`) ve Open/Closed `blueprintRegistry.ts`. React veya WebGL bağımlılığı yoktur.
2. **Hazır Blueprint'ler (`src/features/demos/isogl/blueprints/`):**
   - `industrial-erp`: Endüstriyel Şantiye & Kaynak/Borulama QC-QA ERP
   - `campus-erp`: Eğitim Kampüsü ERP (Okul, Muhasebe, Kütüphane & LMS, BT, Güvenlik)
3. **WebGL Motoru (`src/features/demos/isogl/engine/`):** Sıfır ekstra 3D bağımlılıkla çalışan WebGL2/WebGL1 renderer (+ Canvas2D fallback), 2:1 izometrik projeksiyon, painter's algorithm derinlik sıralaması, akan borulama/veri hatları ve birleşik mouse + mobil swipe/pinch-to-zoom kontrolcüsü.
4. **OSGL Pencere Entegrasyonu & HUD (`src/features/demos/isogl/adapters/` & `components/`):** Her bina `adaptFacilitiesToOSApps` üzerinden doğrudan **OSGL `FloatingWindows` + `useWindowManager` + `MobileActiveSheet`** motoruna bağlanır (8 yönlü boyutlandırma, manyetik hizalama & kenar yapıştırma, TrafficLights, küçült/büyüt/tam ekran ve mobil sayfa görünümü).

## Kullanım / Usage (Props-First & DDD)

```tsx
import { IsoGLDemo } from 'truncgil-uxigl/demos';

// 1) Hazır Blueprint'lerle (Şantiye ERP / Kampüs ERP geçişli)
<IsoGLDemo initialBlueprintId="industrial-erp" />

// 2) Kendi Domain Blueprint'inizle doğrudan kurulum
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
| `blueprint` | `IsoBlueprint` | — | Özel sektör/kurum domain şablonu (verilmezse yerleşik şablonlar kullanılır) |
| `initialBlueprintId` | `string` | `'industrial-erp'` | Başlangıçta açılacak yerleşik şablon (`'industrial-erp'` \| `'campus-erp'`) |
| `skipLogin` | `boolean` | `false` | Taktiksel giriş ekranını atlayıp haritayı doğrudan açar |
| `renderModuleContent` | `(facility, mod) => ReactNode` | — | Oyun penceresinin iç gövdesini özel domain bileşeniyle doldurur |
