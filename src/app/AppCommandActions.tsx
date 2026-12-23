import React from 'react';
import {
  Sun,
  Moon,
  Palette,
  Layers,
  LayoutDashboard,
  BookOpen,
  Rocket,
  Layout,
} from 'lucide-react';
import type { CommandActionItem } from '../components/composites';
import { GoogleIcon } from '../components/primitives';
import type { SeedPaletteDefinition, SeedPaletteId } from '../core/contracts/ThemeContract';
import { COMPONENT_CATALOG } from '../features/catalog/componentCatalog';
import { DEMO_REGISTRY } from '../features/demos/demoRegistry';

export interface BuildCommandActionsOptions {
  resolvedMode: 'light' | 'dark';
  availablePalettes: readonly SeedPaletteDefinition[];
  toggleMode: () => void;
  setSeedPalette: (paletteId: SeedPaletteId) => void;
  notify: (payload: { title: string; description: string; tone: 'info' | 'primary' }) => void;
  onSelectSidebar: (itemId: string, subItemId?: string) => void;
  onSelectComponent: (compId: string) => void;
}

export function buildAppCommandActions({
  resolvedMode,
  availablePalettes,
  toggleMode,
  setSeedPalette,
  notify,
  onSelectSidebar,
  onSelectComponent,
}: BuildCommandActionsOptions): CommandActionItem[] {
  const componentActions: CommandActionItem[] = COMPONENT_CATALOG.map((entry) => ({
    id: `comp-${entry.id}`,
    title: `${entry.name} — ${entry.turkishTitle}`,
    subtitle: entry.summary,
    category: 'Bileşen Dokümantasyonu',
    icon: <Layers size={16} />,
    onSelect: () => onSelectComponent(entry.id),
  }));

  const demoActions: CommandActionItem[] = DEMO_REGISTRY.map((demo) => ({
    id: `view-${demo.sectionId}`,
    title: demo.commandTitle,
    subtitle: demo.commandSubtitle,
    category: 'Hazır Uygulama Şablonları',
    icon: <LayoutDashboard size={16} />,
    shortcut: demo.commandShortcut,
    onSelect: () => onSelectSidebar(demo.sectionId, demo.subItemId),
  }));

  const coreViewActions: CommandActionItem[] = [
    {
      id: 'view-get-started',
      title: 'Get Started — Kurulum & Hızlı Başlangıç Rehberi',
      subtitle: 'Adım adım kurulum, ThemeProvider ve ilk bileşen örneği',
      category: 'Başlangıç',
      icon: <Rocket size={16} />,
      shortcut: 'G S',
      onSelect: () => onSelectSidebar('docs-guide', 'getting-started'),
    },
    {
      id: 'view-theming',
      title: 'Tema, Dark/Light Mode & Renk Paletleri Rehberi',
      subtitle: 'useTheme() kancası ve canlı CSS değişken laboratuvarı',
      category: 'Başlangıç',
      icon: <BookOpen size={16} />,
      shortcut: 'G T',
      onSelect: () => onSelectSidebar('docs-guide', 'theming-tokens'),
    },
    {
      id: 'view-dash-overview',
      title: 'Komuta Merkezi — Genel Bakış (Dashboard)',
      subtitle: 'KPI kartları, gelir grafiği, canlı akış ve CRM tablosu',
      category: 'Dashboard',
      icon: <LayoutDashboard size={16} />,
      shortcut: 'G D',
      onSelect: () => onSelectSidebar('dashboard', 'overview'),
    },
    {
      id: 'view-analytics-telemetry',
      title: 'Analytics & Financial Telemetry — SheetGL Multi-Scenario KPI Dashboard',
      subtitle: 'KPI StatCards, Finance & ERP, Cloud Telemetry, HR Payroll ve Supply Chain canlı veri tablosu',
      category: 'Dashboard',
      icon: <GoogleIcon name="monitoring" size={16} />,
      shortcut: 'G A',
      onSelect: () => onSelectSidebar('dashboard', 'analytics-telemetry'),
    },
    {
      id: 'view-sidebar-showcase',
      title: 'Sidebar Çeşitleri — 5 Farklı Gezinme Modu',
      subtitle: 'Dikey, Standart Açık, Kapalı Ray, Çift Kolonlu ve Çekmece',
      category: 'Bileşenler',
      icon: <Layout size={16} />,
      shortcut: 'S B',
      onSelect: () => onSelectComponent('sidebar'),
    },
    {
      id: 'view-docs-page-templates',
      title: 'Sayfa Şablonları Rehberi — 7 Hazır Kurumsal Sayfa Demosu',
      subtitle: 'Login, Register/2FA, Pricing, Profile, e-Fatura, Kanban ve 404/Status dokümantasyonu',
      category: 'Başlangıç',
      icon: <GoogleIcon name="web" size={16} />,
      shortcut: 'G P',
      onSelect: () => onSelectSidebar('docs-guide', 'page-templates'),
    },
    {
      id: 'view-page-login',
      title: 'Login & Auth — Kurumsal Giriş Sayfası Tasarımları',
      subtitle: 'Split-screen SSO, Passkey ve merkezi yüzen cam giriş ekranları',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="lock" size={16} />,
      shortcut: 'P L',
      onSelect: () => onSelectSidebar('page-login'),
    },
    {
      id: 'view-page-register',
      title: 'Register & 2FA — Kayıt, Onboarding ve OTP Doğrulama',
      subtitle: '3 adımlı kurumsal kayıt, parola güvenlik ölçeri ve 6 haneli 2FA kodu',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="verified_user" size={16} />,
      shortcut: 'P R',
      onSelect: () => onSelectSidebar('page-register'),
    },
    {
      id: 'view-page-pricing',
      title: 'Pricing — SaaS Fiyatlandırma ve Lisans Paketleri',
      subtitle: 'Aylık/Yıllık indirimli paket kartları ve canlı koltuk hesaplayıcısı',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="sell" size={16} />,
      shortcut: 'P P',
      onSelect: () => onSelectSidebar('page-pricing'),
    },
    {
      id: 'view-page-profile',
      title: 'Profile — Kullanıcı Profili ve Geliştirici Portfolyosu',
      subtitle: 'Kapak alanı, uzmanlık etiketleri, bağlı cihazlar ve aktivite akışı',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="person" size={16} />,
      shortcut: 'P F',
      onSelect: () => onSelectSidebar('page-profile'),
    },
    {
      id: 'view-page-invoice',
      title: 'Invoice — B2B e-Fatura ve Hızlı Kart Ödeme (Checkout)',
      subtitle: 'Baskıya uygun e-Fatura tablosu ve canlı kredi kartı önizlemesi',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="receipt_long" size={16} />,
      onSelect: () => onSelectSidebar('page-invoice'),
    },
    {
      id: 'view-page-kanban',
      title: 'Kanban — Sprint ve Proje Yönetim Panosu',
      subtitle: 'Backlog, In Progress, Code Review ve Completed görev panosu',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="view_kanban" size={16} />,
      onSelect: () => onSelectSidebar('page-kanban'),
    },
    {
      id: 'view-page-status',
      title: 'Status & 404 — Hata Sayfaları ve Canlı SLA Uptime Monitörü',
      subtitle: '404 Bulunamadı, 500 Bakım modu ve 90 günlük servis durumu',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="monitoring" size={16} />,
      onSelect: () => onSelectSidebar('page-status'),
    },
    {
      id: 'view-page-settings',
      title: 'Enterprise Settings — Kurumsal Ayarlar ve Tercihler Şablonu',
      subtitle: 'Appearance (Tema/Renk/Geometri), Account ve Notifications sekmeleri',
      category: 'Hazır Sayfa Şablonları',
      icon: <GoogleIcon name="tune" size={16} />,
      onSelect: () => onSelectSidebar('page-settings'),
    },
  ];

  const themeActions: CommandActionItem[] = [
    {
      id: 'theme-toggle',
      title: `Tema Modunu Değiştir (${
        resolvedMode === 'dark' ? 'Aydınlık Moda Geç' : 'Karanlık Moda Geç'
      })`,
      subtitle: 'Dark / Light Mode anlık geçişi',
      category: 'Tema',
      icon: resolvedMode === 'dark' ? <Sun size={16} /> : <Moon size={16} />,
      shortcut: '⌘J',
      onSelect: () => {
        toggleMode();
        notify({
          title: 'Tema Modu Güncellendi',
          description: `Yeni mod: ${
            resolvedMode === 'dark' ? 'Light (Aydınlık)' : 'Dark (Karanlık)'
          }`,
          tone: 'info',
        });
      },
    },
    ...availablePalettes.map((p) => ({
      id: `palette-${p.id}`,
      title: `Renk Paleti: ${p.name}`,
      subtitle: `${p.inspiration} — ${p.description}`,
      category: 'Tohum Renk (Seed)',
      icon: <Palette size={16} />,
      onSelect: () => {
        setSeedPalette(p.id);
        notify({
          title: `${p.name} Etkinleştirildi`,
          description: p.description,
          tone: 'primary',
        });
      },
    })),
  ];

  return [...coreViewActions, ...demoActions, ...themeActions, ...componentActions];
}
