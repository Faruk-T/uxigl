# OSGL Desktop Workspace Engine Guide (TR / EN)

> **Live Interactive Portal:** `/docs/osgl-workspace`  
> **Primary Exports:** `OSGLApp`, `OSWorkspaceShell`, `OSAuroraCanvas` from `truncgil-uxigl` (`src/features/osgl/`)

---

## 📚 Modular OSGL Documentation

`OSGL` dokümantasyonu odaklanmış ve kolay takip edilebilir 3 modüler rehbere ayrılmıştır:

1. [**Quick Start (`docs/osgl/QUICKSTART.md`)**](./osgl/QUICKSTART.md)  
   Genel bakış, tek satır `<OSGLApp />` kurulumu ve ileri seviye parametrik `<OSWorkspaceShell />` entegrasyonu.
2. [**API & Contracts Reference (`docs/osgl/API_REFERENCE.md`)**](./osgl/API_REFERENCE.md)  
   `OSWorkspaceShellProps` API tablosu ve `OSWorkspaceApp` sözleşmesi.
3. [**Features, Widgets & WebGL Wallpapers (`docs/osgl/FEATURES_AND_WALLPAPERS.md`)**](./osgl/FEATURES_AND_WALLPAPERS.md)  
   WASM Pencere Yöneticisi, Masaüstü Izgarası & Klasörler, Akıllı Dock, 20px Widget Sistemi, 7 WebGL Duvar Kağıdı, OS Tema Stüdyosu, Spotlight (`⌘K`), Kalıcılık ve bağımsız `OSAuroraCanvas`.

---

## 🔄 Kalite Modu Tek Hakikat Kaynağı (`OSWorkspaceShell` ↔ `ThemeProvider`)

- **TR:** `OSWorkspaceShell` ve `OSGLDemo` içindeki `qualityMode` (`'quality' | 'performance'`) durumu kök `ThemeProvider` içindeki `preferences.webglEnabled` ile çift yönlü senkronize çalışır. Başlangıçta kök `ThemeProvider` tercihini ezmez; OS Tema Stüdyosu → *Performans* sekmesindeki canlı önizleme, *Değişiklikleri Kaydet*, *Vazgeç*, kaydetmeden pencereyi kapatma (otomatik geri alma) ve *Varsayılanlara Dön* akışlarının tamamı kök `ThemeProvider` üzerinden yayılarak kabuk dışındaki kardeş `Modal`/`Drawer` portalları ve Klasik kabuk geçişleriyle tam tutarlılık sağlar.
- **EN:** `qualityMode` inside `OSWorkspaceShell` and `OSGLDemo` is bidirectionally synchronized with root `ThemeProvider` (`preferences.webglEnabled`), eliminating split-brain `<LiquidGlassProvider>` divergence across sibling `Modal`/`Drawer` portals, classic shell switches, live preview, save, discard, unmount rollback, and factory reset flows.
