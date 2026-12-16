import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Sliders,
  BookOpen,
  Play,
  Copy,
  Check,
  Sun,
  Moon,
  Table2,
  HardDrive,
} from 'lucide-react';
import { UXILogo } from '../../components/brand/UXILogo';
import { GithubIcon } from '../../components/brand/GithubIcon';
import {
  Badge,
  Button,
  Switch,
  Slider,
  Progress,
  Avatar,
  AvatarGroup,
  Chip,
  GoogleIcon,
} from '../../components/primitives';
import {
  Card,
  SegmentedControl,
  DataTable,
  SheetGLGridAdapter,
  FileManGLExplorerAdapter,
} from '../../components/composites';
import {
  PageTemplatesShowcaseView,
  type PageTemplateId,
} from '../showcase/PageTemplatesShowcaseView';
import { useTheme } from '../../providers/ThemeProvider';
import { RouteService } from '../../core/services/RouteService';
import type {
  FontFamilyPreset,
  GoogleIconStyle,
  RadiusScale,
  SeedPaletteId,
} from '../../core/contracts/ThemeContract';

export interface UXILandingPageProps {
  onNavigate: (sectionId: string, subItemId?: string) => void;
  onOpenCommandPalette: () => void;
}

type LandingPreviewTab = 'components' | 'pages' | 'sheetgl' | 'filemangl';

export const UXILandingPage: React.FC<UXILandingPageProps> = ({
  onNavigate,
  onOpenCommandPalette,
}) => {
  const {
    resolvedMode,
    preferences,
    availablePalettes,
    availableFontPresets,
    toggleMode,
    setSeedPalette,
    setRadiusScale,
    setCustomRadiusPx,
    setFontFamilyPreset,
    setIconStyle,
    setIconFilled,
  } = useTheme();

  const isDark = resolvedMode === 'dark';
  const [lang, setLang] = useState<'tr' | 'en'>('tr');
  const isTR = lang === 'tr';

  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 860 : false
  );
  const [isCompactNav, setIsCompactNav] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1160 : false
  );
  const [isNarrowMobile, setIsNarrowMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 480 : false
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [previewTab, setPreviewTab] = useState<LandingPreviewTab>('components');
  const [landingPageDemoId, setLandingPageDemoId] =
    useState<PageTemplateId>('page-login');
  const [installTab, setInstallTab] = useState<
    'npm' | 'npx' | 'pnpm' | 'yarn' | 'bun'
  >('npm');
  const [copiedCmdKey, setCopiedCmdKey] = useState<string | null>(null);
  const [showQuickUsage, setShowQuickUsage] = useState<boolean>(false);

  const copyCommand = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedCmdKey(key);
    setTimeout(() => {
      setCopiedCmdKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const installCommands = {
    npm: {
      label: 'npm',
      cmd: 'npm install truncgil-uxigl',
      hint: isTR
        ? 'Tek komutla uxiGL + SheetGL + FileManGL kurulumu'
        : 'Single-command install: uxiGL + SheetGL + FileManGL',
    },
    npx: {
      label: 'npx init',
      cmd: 'npx truncgil-uxigl init',
      hint: isTR
        ? 'Hazır <UXIWorkspace /> bileşenini ve tema sağlayıcısını oluşturur'
        : 'Scaffolds ready-to-use <UXIWorkspace /> & theme provider',
    },
    pnpm: {
      label: 'pnpm',
      cmd: 'pnpm add truncgil-uxigl',
      hint: 'PNPM Workspace',
    },
    yarn: {
      label: 'yarn',
      cmd: 'yarn add truncgil-uxigl',
      hint: 'Yarn Package Manager',
    },
    bun: {
      label: 'bun',
      cmd: 'bun add truncgil-uxigl',
      hint: 'Bun Runtime',
    },
  } as const;

  const uxiUsageSnippet = `import { ThemeProvider, ToastProvider, Button, Card, SheetGLGridAdapter, FileManGLExplorerAdapter } from 'truncgil-uxigl';
import 'truncgil-uxigl/styles';

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" defaultRadius={12}>
      <ToastProvider>
        <Card variant="glass" title="uxiGL Enterprise Dashboard">
          <SheetGLGridAdapter scenario="saas_finance" />
        </Card>
      </ToastProvider>
    </ThemeProvider>
  );
}`;

  // Interactive demo states inside the Landing Page preview box
  const [demoSwitch, setDemoSwitch] = useState(true);
  const [demoProgress, setDemoProgress] = useState(78);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      const mobile = w < 860;
      const compactNav = w < 1160;
      setIsMobile(mobile);
      setIsCompactNav(compactNav);
      setIsNarrowMobile(w < 480);
      if (!compactNav) setMobileMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const currentRadiusPx =
    typeof preferences.customRadiusPx === 'number'
      ? preferences.customRadiusPx
      : preferences.radiusScale === 'sharp'
        ? 4
        : preferences.radiusScale === 'pill'
          ? 22
          : 12;

  const colors = {
    bg: isDark ? '#06080F' : '#F8FAFC',
    navBg: isDark ? 'rgba(6, 8, 15, 0.82)' : 'rgba(248, 250, 252, 0.88)',
    card: isDark ? 'rgba(15, 21, 35, 0.78)' : '#FFFFFF',
    cardBorder: isDark
      ? 'rgba(56, 189, 248, 0.22)'
      : 'rgba(15, 23, 42, 0.1)',
    border: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(15, 23, 42, 0.08)',
    text: isDark ? '#F8FAFC' : '#0F172A',
    muted: isDark ? '#94A3B8' : '#475569',
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = isTR
    ? [
      {
        icon: '✨',
        title: 'Liquid Glass & Katmanlı Yüzey Malzemeleri',
        desc: 'Gezinme ve kontrol katmanında yüzen Liquid Glass (Regular & Clear), içerik katmanında ise 4 kademeli Standart Yüzey Malzemeleri (UltraThin, Thin, Regular, Thick) ve Vibrancy hiyerarşisi.',
      },
      {
        icon: '🎨',
        title: 'Dinamik Tonlama (Dynamic Tonal) & 0–32px Border Radius',
        desc: '6 hazır tohum renk paleti (Sapphire Blue, Royal Iris, Emerald Mint, Solar Coral, Amber Gold, Titanium Mono) ve 0px ile 32px arasında anlık ayarlanabilir köşe geometrisi.',
      },
      {
        icon: '📊',
        title: 'SheetGL WebGL Tablo + Native DataTable',
        desc: '100.000+ satır için 4 kurumsal senaryolu (Finans, Telemetri, İK, Stok) SheetGL kanvas tablosu ve sıfır GPU yüküyle çalışan 4 varyantlı semantik HTML <DataTable />.',
      },
      {
        icon: '🗂️',
        title: 'FileManGL WebGL2 Sanal Dosya Sistemi (VFS)',
        desc: 'Sekmeli Windows 11 gezgin deneyimi, 3D uzamsal sahne (webgl_spatial), disk ısı haritası (webgl_diskmap) ve 5 katmanlı NTFS ACL + POSIX (0755) izin motoru.',
      },
      {
        icon: '🔗',
        title: 'Gerçek URL Route & localStorage Kalıcılığı',
        desc: 'Her sayfa, alt menü ve bileşen kendi URL adresine (/dashboard/*, /components/*, /docs/*) sahiptir. Tema, font ölçeği ve border-radius tercihleri F5 sonrasında korunur.',
      },
      {
        icon: '⚡',
        title: 'Sıfır Kaynak Tüketimli Eko-Mimari & SOLID',
        desc: 'Opsiyonel düşük çözünürlüklü WebGL ambiyansı, tek-aktif-motor (Single-Active-Engine) politikası ve Bağımlılıkların Tersine Çevrilmesi (DIP) prensipleriyle %0 boşta CPU/GPU yükü.',
      },
    ]
    : [
      {
        icon: '✨',
        title: 'Liquid Glass & Standard Materials',
        desc: 'Floating Liquid Glass (Regular & Clear) for navigation and transient controls, paired with 4-tier Standard Materials and Vibrancy for the content layer.',
      },
      {
        icon: '🎨',
        title: 'Dynamic Tonal Engine & 0–32px Border Radius',
        desc: '6 seed color palettes with automatic dark/light tonal adaptation and a live 0px–32px border-radius engine persisted in localStorage.',
      },
      {
        icon: '📊',
        title: 'SheetGL WebGL Grid + Native DataTable',
        desc: 'Includes 4 enterprise SheetGL presets (Finance, Telemetry, HR, Inventory) plus a lightweight 4-variant semantic HTML <DataTable />.',
      },
      {
        icon: '🗂️',
        title: 'FileManGL WebGL2 Virtual File System (VFS)',
        desc: 'Tabbed Windows 11 explorer UX, 3D spatial view, interactive disk treemap, and 5-layer NTFS ACL + POSIX (0755) permission engine.',
      },
      {
        icon: '🔗',
        title: 'Clean URL Routing & Persistent State',
        desc: 'Every page, sub-menu, and component has a dedicated URL route (/dashboard/*, /components/*, /docs/*) with HTML5 History API support.',
      },
      {
        icon: '⚡',
        title: 'Zero Idle Resource Architecture & SOLID',
        desc: 'Single-active-engine lifecycle and strict backdrop-filter discipline keep idle CPU & GPU usage near 0%.',
      },
    ];

  const faqs = isTR
    ? [
      {
        q: 'Neden proje adı uxiGL olarak seçildi?',
        a: 'uxiGL; User Experience (UX), User Interface (UI) ve donanım hızlandırmalı GL (SheetGL & FileManGL) ekosisteminin tek bir çatı altında birleşimini simgeler.',
      },
      {
        q: 'uxiGL içinde hem SheetGL hem de FileManGL hazır geliyor mu?',
        a: 'Evet! SheetGL (WebGL veri tablosu + 4 kurumsal senaryo) ve FileManGL (WebGL2 sanal dosya yöneticisi) uxiGL mimarisine tam entegredir. Ayrıca hafif tablolar için sıfır GPU yüküyle çalışan native <DataTable /> bileşeni de mevcuttur.',
      },
      {
        q: 'Border Radius, Font Ölçeği ve Tema seçimleri sayfa yenilenince (F5) korunuyor mu?',
        a: 'Evet. Tüm görünüm tercihleri (Dark/Light mod, 6 tohum renk paleti, 0px–32px Border Radius, %80–%125 yazı boyutu ve aktif URL route) localStorage üzerinde anında saklanır.',
      },
    ]
    : [
      {
        q: 'Why is the project named uxiGL?',
        a: 'uxiGL represents the convergence of User Experience (UX), User Interface (UI), and our GL engine family (SheetGL & FileManGL) into a unified design system.',
      },
      {
        q: 'Are SheetGL and FileManGL built directly into uxiGL?',
        a: 'Yes! Both SheetGL (Canvas/WebGL DataGrid) and FileManGL (WebGL2 Virtual File System) are natively integrated alongside uxiGL’s lightweight semantic <DataTable />.',
      },
      {
        q: 'Do Border Radius, Font Scale, and Theme preferences persist across F5 reloads?',
        a: 'Yes. All theme tokens (Dark/Light mode, 6 seed palettes, 0px–32px Border Radius, 80%–125% font scale) and URL routes persist automatically.',
      },
    ];

  return (
    <div
      style={{
        minHeight: '100vh',
        width: '100%',
        overflowX: 'hidden',
        backgroundColor: colors.bg,
        backgroundImage: isDark
          ? `radial-gradient(ellipse 90% 55% at 50% -8%, rgba(47, 245, 142, 0.14) 0%, rgba(0, 200, 255, 0.16) 35%, rgba(139, 92, 246, 0.14) 60%, rgba(6, 8, 15, 0) 85%), linear-gradient(rgba(255, 255, 255, 0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.022) 1px, transparent 1px)`
          : `radial-gradient(ellipse 85% 50% at 50% -5%, rgba(14, 165, 233, 0.12) 0%, rgba(139, 92, 246, 0.10) 40%, rgba(248, 250, 252, 0) 85%), linear-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px)`,
        backgroundSize: '100% 100%, 44px 44px, 44px 44px',
        color: colors.text,
        transition: 'background-color 0.3s ease, color 0.3s ease',
      }}
    >
      {/* ====================================================================
          SHEETGL & FILEMANGL STYLE STICKY GLASSMORPHISM HEADER (1280px • 68px)
      ==================================================================== */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 500,
          width: '100%',
          backgroundColor: colors.navBg,
          backdropFilter: 'blur(16px) saturate(160%)',
          WebkitBackdropFilter: 'blur(16px) saturate(160%)',
          borderBottom: `1px solid ${colors.border}`,
          userSelect: 'none',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1280,
            marginInline: 'auto',
            padding: isMobile ? '0 14px' : '0 24px',
            height: isMobile ? 60 : 68,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
          }}
        >
          {/* LEFT: BRAND LOGO (SheetGL & FileManGL Exact Proportions) */}
          <a
            href="/"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: isMobile ? 8 : 10,
              cursor: 'pointer',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <UXILogo size={isMobile ? 28 : 34} glow={true} preserveRatio />
            <div style={{ display: 'flex', alignItems: 'baseline', gap: isMobile ? 5 : 8 }}>
              <span
                style={{
                  fontSize: isMobile ? 20 : 23,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: colors.text,
                  fontFamily:
                    "-apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', 'Inter', sans-serif",
                }}
              >
                uxi
                <span
                  style={{
                    color: isDark ? '#94A3B8' : '#64748B',
                    fontWeight: 600,
                  }}
                >
                  GL
                </span>
              </span>
              {!isNarrowMobile && (
                <span
                  style={{
                    fontSize: isMobile ? 10.5 : 11.5,
                    fontWeight: 500,
                    fontFamily: "'JetBrains Mono', monospace",
                    color: isDark ? '#64748B' : '#94A3B8',
                    letterSpacing: '-0.02em',
                  }}
                >
                  v{__UXIGL_VERSION__}
                </span>
              )}
            </div>
          </a>

          {/* CENTER: NAV LINKS (Desktop — All with Real Route URLs) */}
          {!isCompactNav && (
            <nav
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
              }}
            >
              <a
                href="#preview"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('preview');
                }}
                style={{
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {isTR ? 'Canlı Önizleme' : 'Live Preview'}
              </a>

              <a
                href="#features"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('features');
                }}
                style={{
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {isTR ? 'Özellikler' : 'Features'}
              </a>

              <a
                href="/dashboard/overview"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('dashboard', 'overview');
                }}
                style={{
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Dashboard
              </a>

              <a
                href="/components/inputs/button"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('components-inputs', 'button');
                }}
                style={{
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {isTR ? 'Bileşenler' : 'Components'}
              </a>

              <a
                href="/docs/getting-started"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('docs-guide', 'getting-started');
                }}
                style={{
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {isTR ? 'Dokümantasyon' : 'Docs'}
              </a>

              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('faq');
                }}
                style={{
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {isTR ? 'SSS' : 'FAQ'}
              </a>

              <a
                href="https://github.com/umitunc/uxigl"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: isDark ? '#D1D5DB' : '#334155',
                  fontSize: 13.5,
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
            </nav>
          )}

          {/* RIGHT: SEARCH (⌘K), LANG, THEME TOGGLE, PILL CTA BUTTON */}
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 6 : 10, flexShrink: 0 }}>
            {!isMobile && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                title="Spotlight Komut Paleti (⌘K)"
                style={{
                  padding: '6px 10px',
                  borderRadius: 9,
                  border: `1px solid ${colors.border}`,
                  backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.04)',
                  color: colors.text,
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                ⌘K
              </button>
            )}

            <button
              type="button"
              onClick={() => setLang((l) => (l === 'tr' ? 'en' : 'tr'))}
              title={isTR ? 'Switch to English' : 'Türkçeye Geç'}
              style={{
                padding: '6px 10px',
                borderRadius: 9,
                border: `1px solid ${colors.border}`,
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(15, 23, 42, 0.04)',
                color: colors.text,
                fontSize: 12,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={toggleMode}
              title={isTR ? 'Temayı Değiştir (Dark / Light)' : 'Toggle Theme'}
              style={{
                width: isMobile ? 34 : 38,
                height: isMobile ? 34 : 38,
                borderRadius: 10,
                border: `1px solid ${colors.border}`,
                backgroundColor: isDark ? '#0D1322' : '#F1F5F9',
                color: isDark ? '#FBBF24' : '#4F46E5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {!isMobile && (
              <a
                href="https://github.com/umitunc/uxigl"
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Deposu (umitunc/uxigl)"
                aria-label="GitHub Repository"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  border: `1px solid ${colors.border}`,
                  backgroundColor: isDark ? '#0D1322' : '#F1F5F9',
                  color: colors.text,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                }}
              >
                <GithubIcon size={16} />
              </a>
            )}

            <a
              href="/dashboard/overview"
              onClick={(e) => {
                if (RouteService.isModifiedClick(e)) return;
                e.preventDefault();
                onNavigate('dashboard', 'overview');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: isMobile ? 5 : 8,
                padding: isMobile ? '7px 13px' : '10px 20px',
                borderRadius: 999,
                background:
                  'linear-gradient(135deg, #10B981 0%, #0284C7 52%, #6366F1 100%)',
                color: '#FFFFFF',
                fontWeight: 700,
                fontSize: isMobile ? 12.5 : 13.5,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 18px rgba(2, 132, 199, 0.42)',
              }}
            >
              <span>
                {isMobile
                  ? isTR
                    ? 'Stüdyo'
                    : 'Studio'
                  : isTR
                    ? 'Uygulamaya Git'
                    : 'Launch uxiGL'}
              </span>
              <span style={{ fontSize: isMobile ? 13 : 15 }}>→</span>
            </a>

            {isCompactNav && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Menü"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 9,
                  border: `1px solid ${colors.border}`,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                  color: colors.text,
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: 'pointer',
                }}
              >
                {mobileMenuOpen ? '✕' : '☰'}
              </button>
            )}
          </div>
        </div>

        {/* MOBILE / COMPACT COLLAPSIBLE MENU */}
        {isCompactNav && mobileMenuOpen && (
          <div
            style={{
              padding: '12px 16px 16px',
              borderTop: `1px solid ${colors.border}`,
              backgroundColor: isDark ? 'rgba(6, 8, 15, 0.96)' : 'rgba(255, 255, 255, 0.98)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <a
              href="/dashboard/overview"
              onClick={(e) => {
                if (RouteService.isModifiedClick(e)) return;
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('dashboard', 'overview');
              }}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                color: colors.text,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              🚀 Komuta Merkezi (/dashboard/overview)
            </a>
            <a
              href="/components/inputs/button"
              onClick={(e) => {
                if (RouteService.isModifiedClick(e)) return;
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('components-inputs', 'button');
              }}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                color: colors.text,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              🎛️ Bileşen Laboratuvarı (/components/inputs/button)
            </a>
            <a
              href="/docs/getting-started"
              onClick={(e) => {
                if (RouteService.isModifiedClick(e)) return;
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('docs-guide', 'getting-started');
              }}
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                color: colors.text,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              📚 Dokümantasyon (/docs/getting-started)
            </a>
            <a
              href="https://github.com/umitunc/uxigl"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
                color: colors.text,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <GithubIcon size={16} />
              <span>GitHub (umitunc/uxigl)</span>
            </a>
          </div>
        )}
      </header>

      {/* ====================================================================
          HERO SECTION (SHEETGL & FILEMANGL CENTERED EMBLEM + GRADIENT TITLE)
      ==================================================================== */}
      <section
        style={{
          width: '100%',
          maxWidth: 1260,
          marginInline: 'auto',
          padding: isMobile ? '28px 14px 24px' : '46px 24px 36px',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* LARGE FRAMELESS 3D HERO EMBLEM */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: isMobile ? 18 : 26,
            position: 'relative',
          }}
        >
          {/* Subtle ambient backlight aura for 3D emblem */}
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: isMobile ? 160 : 230,
              height: isMobile ? 160 : 230,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(0, 200, 255, 0.22) 0%, rgba(255, 107, 26, 0.16) 42%, transparent 72%)',
              filter: 'blur(36px)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
          <UXILogo
            width={isMobile ? 168 : 220}
            height={isMobile ? 168 : 220}
            glow={true}
            style={{
              position: 'relative',
              zIndex: 1,
              transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.35s ease',
            }}
          />
        </div>

        {/* HERO TITLE */}
        <h1
          style={{
            fontSize: 'clamp(30px, 5.4vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.12,
            margin: '0 auto 18px',
            maxWidth: 1060,
            letterSpacing: '-0.035em',
            color: colors.text,
          }}
        >
          {isTR ? (
            <>
              Yeni Nesil{' '}
              <span
                style={{
                  background:
                    'linear-gradient(110deg, #2FF58E 0%, #00C8FF 42%, #818CF8 75%, #C084FC 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Liquid Glass × Dinamik Tonlama
              </span>{' '}
              Tasarım Sistemi
            </>
          ) : (
            <>
              The Next-Gen{' '}
              <span
                style={{
                  background:
                    'linear-gradient(110deg, #2FF58E 0%, #00C8FF 42%, #818CF8 75%, #C084FC 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Liquid Glass × Dynamic Tonal
              </span>{' '}
              Design System
            </>
          )}
        </h1>

        {/* HERO SUBTITLE */}
        <p
          style={{
            fontSize: isMobile ? 15 : 17.5,
            color: colors.muted,
            maxWidth: 840,
            margin: '0 auto 30px',
            lineHeight: 1.68,
          }}
        >
          {isTR
            ? 'UX, UI ve WebGL dünyasını tek bir mimaride birleştiren uxiGL; Liquid Glass & Standart Yüzey Malzemeleri, dinamik tohum renk paletleri, 0–32px canlı Border Radius motoru, SheetGL WebGL DataGrid ve FileManGL WebGL2 dosya yöneticisiyle eksiksiz bir kurumsal ekosistem sunar.'
            : 'Uniting UX, UI, and WebGL in a single architecture: Liquid Glass & Standard Materials, dynamic tonal palettes, a live 0–32px Border Radius engine, SheetGL WebGL DataGrid, and FileManGL WebGL2 Virtual File System.'}
        </p>

        {/* PRIMARY CTA BUTTONS (All with Real Route Hrefs) */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 34,
          }}
        >
          <a
            href="/dashboard/overview"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('dashboard', 'overview');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '13px 26px',
              borderRadius: 999,
              background:
                'linear-gradient(135deg, #10B981 0%, #0284C7 55%, #6366F1 100%)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: 14.5,
              textDecoration: 'none',
              boxShadow: '0 8px 24px rgba(2, 132, 199, 0.38)',
            }}
          >
            <Play size={15} fill="#FFFFFF" />
            <span>
              {isTR ? 'Komuta Merkezini Başlat (/dashboard)' : 'Launch Dashboard (/dashboard)'}
            </span>
          </a>

          <a
            href="/components/inputs/button"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('components-inputs', 'button');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '13px 22px',
              borderRadius: 999,
              border: `1px solid ${colors.border}`,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
              color: colors.text,
              fontWeight: 700,
              fontSize: 14.5,
              textDecoration: 'none',
            }}
          >
            <Sliders size={15} />
            <span>
              {isTR ? 'Bileşen Laboratuvarı (/components)' : 'Component Playground (/components)'}
            </span>
          </a>

          <a
            href="/docs/getting-started"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('docs-guide', 'getting-started');
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '13px 22px',
              borderRadius: 999,
              border: `1px solid ${colors.border}`,
              backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
              color: colors.text,
              fontWeight: 700,
              fontSize: 14.5,
              textDecoration: 'none',
            }}
          >
            <BookOpen size={15} />
            <span>{isTR ? 'Dokümantasyon (/docs)' : 'Documentation (/docs)'}</span>
          </a>
        </div>

        {/* ==================================================================
            INTERACTIVE NPM / NPX / PNPM / BUN CLI & REACT USAGE BAR
        ================================================================== */}
        <div
          style={{
            maxWidth: 820,
            margin: '0 auto 34px',
            borderRadius: 16,
            border: `1px solid ${colors.cardBorder}`,
            backgroundColor: isDark ? 'rgba(9, 14, 26, 0.92)' : '#FFFFFF',
            boxShadow: isDark
              ? '0 18px 42px -12px rgba(0, 0, 0, 0.65)'
              : '0 12px 32px -10px rgba(15, 23, 42, 0.08)',
            overflow: 'hidden',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
              padding: '8px 14px',
              borderBottom: `1px solid ${colors.border}`,
              backgroundColor: isDark ? 'rgba(6, 10, 18, 0.9)' : '#F1F5F9',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
              {(
                Object.keys(installCommands) as Array<keyof typeof installCommands>
              ).map((key) => {
                const item = installCommands[key];
                const active = installTab === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setInstallTab(key)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: 8,
                      border: active
                        ? '1px solid rgba(56, 189, 248, 0.45)'
                        : '1px solid transparent',
                      backgroundColor: active
                        ? isDark
                          ? 'rgba(2, 132, 199, 0.22)'
                          : 'rgba(2, 132, 199, 0.12)'
                        : 'transparent',
                      color: active
                        ? isDark
                          ? '#7DD3FC'
                          : '#0369A1'
                        : colors.muted,
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 11.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowQuickUsage((p) => !p)}
              style={{
                padding: '4px 10px',
                borderRadius: 8,
                border: `1px solid ${colors.border}`,
                backgroundColor: showQuickUsage
                  ? 'rgba(16, 185, 129, 0.18)'
                  : isDark
                    ? 'rgba(255, 255, 255, 0.04)'
                    : '#FFFFFF',
                color: showQuickUsage ? '#10B981' : colors.text,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {showQuickUsage
                ? isTR
                  ? 'Örnek Kodu Gizle'
                  : 'Hide Code'
                : isTR
                  ? 'Örnek Kullanım (TSX)'
                  : 'Code Usage (TSX)'}
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              padding: '12px 16px',
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 13,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, overflowX: 'auto' }}>
              <span style={{ color: '#10B981', fontWeight: 800 }}>$</span>
              <code style={{ color: colors.text, fontWeight: 700, whiteSpace: 'nowrap' }}>
                {installCommands[installTab].cmd}
              </code>
              {!isMobile && (
                <span style={{ fontSize: 11.5, color: colors.muted, fontFamily: 'Inter, sans-serif' }}>
                  — {installCommands[installTab].hint}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                copyCommand(`hero-${installTab}`, installCommands[installTab].cmd)
              }
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 8,
                border: `1px solid ${colors.border}`,
                backgroundColor: isDark ? 'rgba(255, 255, 255, 0.06)' : '#F8FAFC',
                color: colors.text,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11.5,
                fontWeight: 700,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {copiedCmdKey === `hero-${installTab}` ? (
                <>
                  <Check size={13} color="#10B981" />
                  <span style={{ color: '#10B981' }}>
                    {isTR ? 'Kopyalandı' : 'Copied'}
                  </span>
                </>
              ) : (
                <>
                  <Copy size={13} color="#38BDF8" />
                  <span>{isTR ? 'Kopyala' : 'Copy'}</span>
                </>
              )}
            </button>
          </div>

          {showQuickUsage && (
            <div
              style={{
                padding: '12px 16px',
                borderTop: `1px solid ${colors.border}`,
                backgroundColor: isDark ? '#050811' : '#F8FAFC',
              }}
            >
              <pre
                style={{
                  margin: 0,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  lineHeight: 1.6,
                  color: isDark ? '#A5F3FC' : '#0F172A',
                  overflowX: 'auto',
                }}
              >
                <code>{uxiUsageSnippet}</code>
              </pre>
            </div>
          )}
        </div>

        {/* 4-PILLAR QUICK-JUMP STRIP (FileManGL & SheetGL Style) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : 'repeat(4, minmax(0, 1fr))',
            gap: 12,
            maxWidth: 1180,
            margin: '0 auto 40px',
          }}
        >
          {[
            {
              icon: <Sparkles size={16} color="#2FF58E" />,
              title: 'Liquid Glass Yüzeyler',
              tag: '8pt Grid',
              href: '/components/surfaces/card',
              sec: 'components-surfaces',
              sub: 'card',
            },
            {
              icon: <Sliders size={16} color="#00C8FF" />,
              title: 'Dinamik Ton & Radius',
              tag: '0–32px',
              href: '/docs/theming-tokens',
              sec: 'docs-guide',
              sub: 'theming-tokens',
            },
            {
              icon: <Table2 size={16} color="#818CF8" />,
              title: 'SheetGL & Tablo',
              tag: 'DataGrid',
              href: '/dashboard/crm-orders',
              sec: 'dashboard',
              sub: 'crm-orders',
            },
            {
              icon: <HardDrive size={16} color="#C084FC" />,
              title: 'FileManGL VFS',
              tag: 'ACL + 0755',
              href: '/dashboard/file-manager',
              sec: 'dashboard',
              sub: 'file-manager',
            },
          ].map((pillar) => (
            <a
              key={pillar.href}
              href={pillar.href}
              onClick={(e) => {
                if (RouteService.isModifiedClick(e)) return;
                e.preventDefault();
                onNavigate(pillar.sec, pillar.sub);
              }}
              style={{
                padding: '14px 16px',
                borderRadius: 16,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
                textDecoration: 'none',
                color: colors.text,
                whiteSpace: 'nowrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                {pillar.icon}
                <strong style={{ fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {pillar.title}
                </strong>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontFamily: "'JetBrains Mono', monospace",
                  padding: '2px 8px',
                  borderRadius: 999,
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.06)'
                    : 'rgba(15,23,42,0.06)',
                  color: colors.muted,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {pillar.tag}
              </span>
            </a>
          ))}
        </div>

        {/* ====================================================================
            ALTERNATIVE UXIGL DEMOS SHOWCASE (#demos)
        ==================================================================== */}
        <div
          id="demos"
          style={{
            maxWidth: 1220,
            margin: isMobile ? '28px auto 34px' : '42px auto 48px',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 18,
              padding: '0 4px',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#38BDF8',
                  marginBottom: 6,
                }}
              >
                {isTR ? 'İKİ FARKLI ARAYÜZ YAKLAŞIMI' : 'TWO DISTINCT UI PARADIGMS'}
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: isMobile ? 22 : 28,
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  color: colors.text,
                }}
              >
                {isTR ? 'uxiGL Canlı Demo Koleksiyonu' : 'uxiGL Live Demo Collection'}
              </h2>
            </div>
            <div style={{ fontSize: 13.5, color: colors.muted }}>
              {isTR
                ? 'Aynı uxiGL çekirdeği ile üretilmiş yoğun kurumsal ve ferah clean UI demoları'
                : 'Dense enterprise cockpit & spacious clean UI demos built with the same uxiGL core'}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))',
              gap: 20,
            }}
          >
            {/* DEMO 1: ENTERPRISE COCKPIT (EXISTING) */}
            <div
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/dashboard/overview"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('dashboard', 'overview');
                }}
                style={{
                  display: 'block',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: '#0F172A',
                }}
              >
                <img
                  src={
                    isDark
                      ? '/demos/enterprise-cockpit-dark.jpg'
                      : '/demos/enterprise-cockpit-light.jpg'
                  }
                  alt="EnterpriseGL — uxiGL Demo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top left',
                    display: 'block',
                  }}
                />
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    EnterpriseGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="info">
                    {isTR ? 'Veri Yoğun' : 'Data Dense'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'KPI metrik kartları, etkileşimli grafikler, SheetGL WebGL tablo ve FileManGL VFS dosya yöneticisini tek ekranda birleştiren kapsamlı kurumsal yönetim paneli.'
                    : 'Comprehensive enterprise command center combining KPI cards, interactive charts, SheetGL WebGL DataGrid, and FileManGL VFS.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/dashboard/overview</code>
                  <Button
                    variant="outlined"
                    size="sm"
                    onClick={() => onNavigate('dashboard', 'overview')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 2: FLOW WORKSPACE (NEW CLEAN UI) */}
            <div
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/flow-workspace"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-flow', 'flow-workspace');
                }}
                style={{
                  display: 'block',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: '#0B0F17',
                }}
              >
                <img
                  src={
                    isDark
                      ? '/demos/flow-workspace-dark.jpg'
                      : '/demos/flow-workspace-light.jpg'
                  }
                  alt="FlowGL — uxiGL Clean UI Demo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top left',
                    display: 'block',
                  }}
                />
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    FlowGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="success">
                    {isTR ? 'Clean & Ferah UI' : 'Clean & Spacious UI'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'Daha az obje, daha büyük kartlar ve yüksek boşluk oranıyla tasarlanmış 3 kolonlu master-detail vendor onboarding ve doğrulama arayüzü.'
                    : '3-column master-detail vendor onboarding & verification UI designed with fewer objects, larger cards, and generous whitespace.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/flow-workspace</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-flow', 'flow-workspace')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 3: CARGOGL (LOGISTICS & FLEET SUITE) */}
            <div
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/cargogl"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-cargo', 'cargogl');
                }}
                style={{
                  display: 'block',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: isDark ? '#0B0F17' : '#F8FAFC',
                }}
              >
                <img
                  src={
                    isDark
                      ? '/demos/cargogl-dark.jpg'
                      : '/demos/cargogl-light.jpg'
                  }
                  alt="CargoGL — uxiGL Smart Logistics Demo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top left',
                    display: 'block',
                  }}
                />
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    CargoGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="primary">
                    {isTR ? 'Lojistik & Filo' : 'Logistics & Fleet'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'Sparkline KPI kartları, canlı sevkiyat zaman çizelgesi, rota grafikleri ve Tema Stüdyosu uyumlu akıllı lojistik yönetim paneli.'
                    : 'Smart logistics command center featuring sparkline KPIs, live shipment timeline, route progress charts, and Theme Studio sync.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/cargogl</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-cargo', 'cargogl')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 4: SYNTHGL (AI WORKFLOW & AGENT ORCHESTRATION) */}
            <div
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/synthgl"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-synth', 'synthgl');
                }}
                style={{
                  display: 'block',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: isDark ? '#0B0F17' : '#F8FAFC',
                }}
              >
                <img
                  src={
                    isDark
                      ? '/demos/synthgl-dark.jpg'
                      : '/demos/synthgl-light.jpg'
                  }
                  alt="SynthGL — uxiGL AI Workflow Demo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'top left',
                    display: 'block',
                  }}
                />
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    SynthGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="info">
                    {isTR ? 'AI İş Akışı' : 'AI Orchestration'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'Ajan orkestrasyonu, gruplanmış performans grafikleri, canlı bildirim akışı ve Tema Stüdyosu uyumlu yapay zeka stüdyosu.'
                    : 'AI workflow orchestration studio featuring grouped performance charts, live notification feed, agent roster, and Theme Studio sync.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/synthgl</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-synth', 'synthgl')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 5: OSGL (OS-STYLE FLOATING WINDOWS & DESKTOP/MOBILE LAUNCHER) */}
            <div
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/osgl"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-macos', 'osgl');
                }}
                style={{
                  display: 'block',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: isDark ? '#0B0F17' : '#F8FAFC',
                }}
              >
                <img
                  src={
                    isDark
                      ? '/demos/osgl-dark.jpg'
                      : '/demos/osgl-light.jpg'
                  }
                  alt="OSGL — uxiGL OS Workspace Demo"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                  }}
                />
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    OSGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="success">
                    {isTR ? 'OS & Yüzen Pencere' : 'OS & Floating UI'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'WebGL Aurora duvar kağıtları, sağ tık menüsü, çoklu simge seçimi, yeniden boyutlandırılıp düzenlenebilen yüzen pencereler ve Tema Ayarları.'
                    : 'OS-style desktop & mobile launcher with WebGL Aurora wallpapers, right-click menu, multi-select, resizable/arrangeable floating windows, and OS Theme Studio.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/osgl</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-macos', 'osgl')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 6: TESSERAGL (PROJECT & YOUR WORK WORKSPACE) */}
            <div
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/tessera"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-tessera', 'tessera');
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: isDark ? '#0F131B' : '#FFFFFF',
                  textDecoration: 'none',
                  color: isDark ? '#F3F4F6' : '#111827',
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                {/* Miniature 4-Column Tessera Live Preview */}
                <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
                  {/* Rail */}
                  <div
                    style={{
                      width: 24,
                      backgroundColor: isDark ? '#0B0E14' : '#F7F8FA',
                      borderRight: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#ECEEF2'}`,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      padding: '8px 0',
                      gap: 6,
                    }}
                  >
                    <div style={{ width: 14, height: 14, borderRadius: 4, background: '#2563EB' }} />
                    <div style={{ width: 12, height: 12, borderRadius: 3, background: 'rgba(37,99,235,0.14)' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#CBD5E1' }} />
                  </div>
                  {/* Main Area */}
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    {/* Top Bar */}
                    <div
                      style={{
                        height: 24,
                        padding: '0 10px',
                        borderBottom: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#ECEEF2'}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: 8.5,
                      }}
                    >
                      <span style={{ color: isDark ? '#94A3B8' : '#6B7280' }}>
                        Tessera / <strong style={{ color: isDark ? '#F8FAFC' : '#111827' }}>Dashboard</strong>
                      </span>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: 4,
                          backgroundColor: isDark ? '#171D29' : '#F6F7F8',
                          color: isDark ? '#94A3B8' : '#6B7280',
                          fontSize: 7.5,
                        }}
                      >
                        Search tasks, docs, people ⌘K
                      </span>
                      <span
                        style={{
                          padding: '2px 6px',
                          borderRadius: 4,
                          backgroundColor: isDark ? '#F8FAFC' : '#18181B',
                          color: isDark ? '#0F172A' : '#FFFFFF',
                          fontSize: 7.5,
                          fontWeight: 600,
                        }}
                      >
                        + Invite
                      </span>
                    </div>
                    {/* Body Columns */}
                    <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '84px minmax(0, 1fr) 104px', minHeight: 0 }}>
                      {/* Projects Sidebar */}
                      <div
                        style={{
                          padding: 8,
                          borderRight: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#ECEEF2'}`,
                          fontSize: 7.5,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 4,
                        }}
                      >
                        <div style={{ fontWeight: 600, fontSize: 8.5 }}>Projects</div>
                        <div style={{ padding: '3px 5px', borderRadius: 4, border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : '#E2E4E9'}`, textAlign: 'center', fontWeight: 500 }}>
                          + New work item
                        </div>
                        <div style={{ padding: '3px 5px', borderRadius: 4, backgroundColor: isDark ? '#1E2636' : '#F1F3F5', fontWeight: 600 }}>
                          Your work · 12
                        </div>
                        <div style={{ color: isDark ? '#94A3B8' : '#6B7280', paddingLeft: 4 }}>Tessera Core</div>
                        <div style={{ color: isDark ? '#64748B' : '#9CA3AF', paddingLeft: 10 }}>• Overview</div>
                        <div style={{ color: isDark ? '#64748B' : '#9CA3AF', paddingLeft: 10 }}>• Work items</div>
                      </div>
                      {/* Center Dashboard */}
                      <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 8.5, fontWeight: 600 }}>
                          <span>Your work</span>
                          <span style={{ fontSize: 7.5, color: '#EF4444', border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : '#E2E4E9'}`, padding: '1px 5px', borderRadius: 99 }}>● Live</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                          {[
                            { label: 'Created', val: '15', sub: '+3 this week' },
                            { label: 'Assigned', val: '12', sub: '2 due today' },
                            { label: 'Subscribed', val: '20', sub: '+5 new' },
                          ].map((k) => (
                            <div
                              key={k.label}
                              style={{
                                padding: '6px 7px',
                                borderRadius: 6,
                                border: `1px solid ${isDark ? 'rgba(255,255,255,0.09)' : '#E6E8EC'}`,
                              }}
                            >
                              <div style={{ fontSize: 7, color: isDark ? '#94A3B8' : '#6B7280' }}>{k.label}</div>
                              <div style={{ fontSize: 13, fontWeight: 600, margin: '2px 0' }}>{k.val}</div>
                              <div style={{ fontSize: 6.8, color: '#16A34A', fontWeight: 600 }}>{k.sub}</div>
                            </div>
                          ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, flex: 1 }}>
                          <div style={{ padding: 7, borderRadius: 6, border: `1px solid ${isDark ? 'rgba(255,255,255,0.09)' : '#E6E8EC'}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div>
                              <div style={{ fontSize: 7.5, fontWeight: 600 }}>Cycle capacity</div>
                              <div style={{ fontSize: 12, fontWeight: 600, marginTop: 3 }}>240h</div>
                            </div>
                            <div style={{ display: 'flex', gap: 2, height: 5 }}>
                              <div style={{ width: '50%', background: '#2563EB', borderRadius: 99 }} />
                              <div style={{ width: '30%', background: '#F97316', borderRadius: 99 }} />
                              <div style={{ width: '20%', background: isDark ? '#334155' : '#E5E7EB', borderRadius: 99 }} />
                            </div>
                          </div>
                          <div style={{ padding: 7, borderRadius: 6, border: `1px solid ${isDark ? 'rgba(255,255,255,0.09)' : '#E6E8EC'}`, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontSize: 7.5, fontWeight: 600 }}>Team performance</div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, alignItems: 'end', height: 42 }}>
                              <div style={{ height: '24%', background: '#1A9844', borderRadius: 3 }} />
                              <div style={{ height: '65%', background: '#F59E0B', borderRadius: 3 }} />
                              <div style={{ height: '87%', background: '#2E67FF', borderRadius: 3 }} />
                              <div style={{ height: '34%', background: isDark ? '#334155' : '#E5E7EB', borderRadius: 3 }} />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Right Profile Panel */}
                      <div
                        style={{
                          padding: 8,
                          borderLeft: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#ECEEF2'}`,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div>
                          <div style={{ height: 24, borderRadius: 6, background: 'linear-gradient(120deg, #FDD6C8, #C7DFFF, #F5CCF8)' }} />
                          <div style={{ fontSize: 8.5, fontWeight: 600, marginTop: 6 }}>Yasir Ahmad Noori</div>
                          <div style={{ fontSize: 7, color: '#16A34A' }}>@yasirnoori · Online</div>
                          <div style={{ marginTop: 6, padding: 5, borderRadius: 5, backgroundColor: isDark ? '#171D29' : '#F6F7F8', fontSize: 7 }}>
                            Sprint 14 · 71%
                            <div style={{ height: 3, marginTop: 3, borderRadius: 99, background: 'linear-gradient(90deg, #F87171, #D946EF, #3B82F6)', width: '71%' }} />
                          </div>
                        </div>
                        <div style={{ padding: 6, borderRadius: 6, backgroundColor: isDark ? '#151B26' : '#F5F7FF', border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : '#E6E8EC'}`, fontSize: 7 }}>
                          <div style={{ fontWeight: 600 }}>Your week, summarized</div>
                          <div style={{ marginTop: 4, display: 'inline-block', padding: '2px 5px', borderRadius: 4, background: isDark ? '#F8FAFC' : '#18181B', color: isDark ? '#0F172A' : '#FFFFFF', fontSize: 6.5 }}>
                            ✦ Generate recap
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    TesseraGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="primary">
                    {isTR ? 'Proje & Sprint' : 'Project & Sprint'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? '4 kolonlu Tessera çalışma alanı: ikon rayı, proje ağacı, sprint kapasitesi, hedef çizgili takım performans grafiği ve üye profili yan paneli.'
                    : '4-column Tessera workspace featuring icon rail, collapsible project tree, cycle capacity, team performance chart, and member profile sidebar.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/tessera</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-tessera', 'tessera')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 7: PROJECTPROGL (PROJECT, CLIENTS & TURKIYE MAP WORKSPACE) */}
            <div
              data-testid="landing-demo-projectpro"
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/projectpro"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-projectpro', 'projectpro');
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: isDark ? '#0D1018' : '#F4F4FB',
                  textDecoration: 'none',
                  color: isDark ? '#F3F4F6' : '#0F172A',
                  padding: 10,
                  gap: 8,
                }}
              >
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '64px minmax(0, 1fr)', gap: 8, minHeight: 0 }}>
                  {/* Mini Sidebar */}
                  <div
                    style={{
                      borderRadius: 10,
                      backgroundColor: isDark ? '#151926' : '#FFFFFF',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
                      padding: 6,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                      <span style={{ width: 12, height: 12, borderRadius: 4, background: 'var(--uxu-primary, #6c4cf5)' }} />
                      <span style={{ fontSize: 7.5, fontWeight: 800 }}>ProjectPro</span>
                    </div>
                    {['Dashboard', 'Projects', 'Clients', 'Tasks', 'Meetings'].map((item, idx) => (
                      <div
                        key={item}
                        style={{
                          fontSize: 6.8,
                          padding: '3px 5px',
                          borderRadius: 5,
                          fontWeight: idx === 0 ? 700 : 500,
                          background: idx === 0 ? 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 16%, transparent)' : 'transparent',
                          color: idx === 0 ? 'var(--uxu-primary, #6c4cf5)' : isDark ? '#94A3B8' : '#64748B',
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                  {/* Mini Main */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                    {/* Top pill tabs + KPIs */}
                    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                      {['Dashboard', 'Projects', 'Clients', 'Tasks'].map((t, idx) => (
                        <span
                          key={t}
                          style={{
                            fontSize: 6.5,
                            padding: '2px 7px',
                            borderRadius: 99,
                            fontWeight: idx === 0 ? 700 : 500,
                            background: idx === 0 ? 'color-mix(in srgb, var(--uxu-primary, #6c4cf5) 15%, transparent)' : isDark ? '#151926' : '#FFFFFF',
                            color: idx === 0 ? 'var(--uxu-primary, #6c4cf5)' : isDark ? '#94A3B8' : '#64748B',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                      {[
                        { l: 'Total Projects', v: '1,368', d: '↑12%' },
                        { l: 'Total Clients', v: '593', d: '↓5%' },
                        { l: 'Total Tasks', v: '960', d: '↑12%' },
                      ].map((k) => (
                        <div
                          key={k.l}
                          style={{
                            borderRadius: 9,
                            padding: '5px 7px',
                            backgroundColor: isDark ? '#151926' : '#FFFFFF',
                            border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
                          }}
                        >
                          <div style={{ fontSize: 6.5, color: isDark ? '#94A3B8' : '#64748B' }}>{k.l}</div>
                          <div style={{ fontSize: 10.5, fontWeight: 800 }}>
                            {k.v} <span style={{ fontSize: 6.5, color: k.d.startsWith('↓') ? '#E11D48' : '#16A34A' }}>{k.d}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Middle Row: Overview + Dark Card + TR Country Card */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.1fr', gap: 6, flex: 1 }}>
                      <div
                        style={{
                          borderRadius: 10,
                          padding: 7,
                          backgroundColor: isDark ? '#151926' : '#FFFFFF',
                          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ fontSize: 7, fontWeight: 700 }}>Project Overview</div>
                        <div style={{ fontSize: 12, fontWeight: 800 }}>368 <span style={{ fontSize: 6.5, color: '#16A34A' }}>74%</span></div>
                        <div style={{ height: 4, borderRadius: 99, background: isDark ? '#252B3B' : '#E2E8F0', overflow: 'hidden' }}>
                          <div style={{ width: '74%', height: '100%', background: 'var(--uxu-primary, #6c4cf5)' }} />
                        </div>
                      </div>
                      <div
                        style={{
                          borderRadius: 10,
                          padding: 7,
                          background: 'linear-gradient(160deg, color-mix(in srgb, var(--uxu-primary, #6c4cf5) 42%, #0b0820), color-mix(in srgb, var(--uxu-primary, #6c4cf5) 20%, #0b0820))',
                          color: '#FFFFFF',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ fontSize: 6.8, opacity: 0.8 }}>Manage Projects</div>
                        <div style={{ fontSize: 13, fontWeight: 800 }}>127</div>
                        <div style={{ fontSize: 6.5, textAlign: 'center', padding: '3px 4px', borderRadius: 99, background: 'var(--uxu-primary, #6c4cf5)', fontWeight: 700 }}>
                          + Create New
                        </div>
                      </div>
                      <div
                        style={{
                          borderRadius: 10,
                          padding: 7,
                          backgroundColor: isDark ? '#151926' : '#FFFFFF',
                          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ fontSize: 6.8, fontWeight: 700 }}>Most Clients by Country</div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 6px', borderRadius: 7, backgroundColor: isDark ? '#1E2538' : '#F1F5F9' }}>
                          <svg width="16" height="11" viewBox="0 0 1200 800" aria-hidden="true" style={{ borderRadius: 2, flexShrink: 0 }}>
                            <rect width="1200" height="800" fill="#E30A17" />
                            <circle cx="425" cy="400" r="200" fill="#fff" />
                            <circle cx="475" cy="400" r="160" fill="#E30A17" />
                            <polygon points="483.30,400.00 552.40,377.55 552.40,304.89 595.10,363.67 664.20,341.22 621.50,400.00 664.20,458.78 595.10,436.33 552.40,495.11 552.40,422.45" fill="#fff" />
                          </svg>
                          <span style={{ fontSize: 9, fontWeight: 800 }}>48</span>
                          <span style={{ fontSize: 6.8, opacity: 0.75 }}>Türkiye</span>
                          <span style={{ marginLeft: 'auto', fontSize: 7, fontWeight: 800, color: '#16A34A' }}>54%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    ProjectProGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="primary">
                    {isTR ? 'Proje & Toplantı' : 'Projects & Meetings'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'Proje ve toplantı yönetim panosu: tema rengine duyarlı koyu özet kartları, sparkline KPI metrikleri, aylık anlaşma grafiği ve Türkiye bayraklı müşteri dağılım haritası.'
                    : 'Project & meeting workspace with theme-reactive dark summary cards, sparkline KPIs, monthly deals chart, and Türkiye-flagged client distribution map.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/projectpro</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-projectpro', 'projectpro')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>

            {/* DEMO 8: ADLUMEGL (SALES & MARKETING STUDIO) */}
            <div
              data-testid="landing-demo-adlume"
              style={{
                borderRadius: currentRadiusPx + 4,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: isDark
                  ? '0 20px 50px rgba(0, 0, 0, 0.5)'
                  : '0 16px 40px rgba(15, 23, 42, 0.08)',
              }}
            >
              <a
                href="/demos/adlume"
                onClick={(e) => {
                  if (RouteService.isModifiedClick(e)) return;
                  e.preventDefault();
                  onNavigate('demo-adlume', 'adlume');
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  overflow: 'hidden',
                  borderBottom: `1px solid ${colors.cardBorder}`,
                  backgroundColor: isDark ? '#0D1018' : '#EEEEF3',
                  textDecoration: 'none',
                  color: isDark ? '#F3F4F6' : '#0F172A',
                  padding: 10,
                  gap: 7,
                }}
              >
                {/* Top Pill Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 7 }}>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {['Overview', 'Activity', 'Support'].map((t, i) => (
                      <span
                        key={t}
                        style={{
                          padding: '2px 7px',
                          borderRadius: 99,
                          backgroundColor: isDark ? '#151926' : '#FFFFFF',
                          fontWeight: i === 0 ? 800 : 500,
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span style={{ fontWeight: 800, fontSize: 8.5 }}>Adlume</span>
                  <span style={{ padding: '2px 7px', borderRadius: 99, background: '#0F0F12', color: '#FFFFFF', fontWeight: 600 }}>Invite Friend</span>
                </div>
                {/* 2-Column Body */}
                <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 8, minHeight: 0 }}>
                  {/* Left Sales & Marketing Card */}
                  <div
                    style={{
                      borderRadius: 12,
                      padding: 7,
                      backgroundColor: isDark ? '#151926' : '#FFFFFF',
                      border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
                      display: 'grid',
                      gridTemplateColumns: '18px minmax(0, 1fr)',
                      gap: 7,
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 8,
                        background: 'color-mix(in srgb, var(--uxu-primary, #5b2d8e) 62%, #0b0614)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        padding: '5px 0',
                        gap: 4,
                      }}
                    >
                      <span style={{ width: 9, height: 9, borderRadius: 3, background: '#FFFFFF' }} />
                      <span style={{ width: 7, height: 7, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
                      <span style={{ width: 7, height: 7, borderRadius: 2, background: 'rgba(255,255,255,0.4)' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <div style={{ fontSize: 7.5, fontWeight: 800 }}>Sales &amp; Marketing</div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 3 }}>
                        {[7, 8, 9, 10, 11].map((d) => (
                          <span
                            key={d}
                            style={{
                              textAlign: 'center',
                              fontSize: 6.5,
                              padding: '3px 0',
                              borderRadius: 5,
                              fontWeight: 700,
                              background: d === 11 ? 'var(--uxu-primary, #5b2d8e)' : isDark ? '#1E2538' : '#F8FAFC',
                              color: d === 11 ? '#FFFFFF' : 'inherit',
                            }}
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                      <div style={{ marginTop: 'auto', borderRadius: 8, padding: 6, backgroundColor: isDark ? '#1E2538' : '#F8FAFC', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <div style={{ fontSize: 6.5, opacity: 0.7 }}>Target Sales</div>
                          <div style={{ fontSize: 10, fontWeight: 800 }}>$13,705</div>
                        </div>
                        <span style={{ fontSize: 6.5, fontWeight: 700, color: '#10B981' }}>+32%</span>
                      </div>
                    </div>
                  </div>
                  {/* Right Metrics + Market Share */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                      <div
                        style={{
                          borderRadius: 11,
                          padding: 7,
                          background: 'color-mix(in srgb, var(--uxu-primary, #5b2d8e) 62%, #0b0614)',
                          color: '#FFFFFF',
                        }}
                      >
                        <div style={{ fontSize: 6.5, opacity: 0.8 }}>Stock Product</div>
                        <div style={{ fontSize: 11.5, fontWeight: 800, margin: '2px 0 4px' }}>113.963</div>
                        <div style={{ height: 5, borderRadius: 99, background: 'rgba(255,255,255,0.2)', overflow: 'hidden' }}>
                          <div style={{ width: '68%', height: '100%', background: 'var(--uxu-warning, #f59e0b)' }} />
                        </div>
                      </div>
                      <div
                        style={{
                          borderRadius: 11,
                          padding: 7,
                          background: 'var(--uxu-warning, #f59e0b)',
                          color: '#2A1500',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <div style={{ fontSize: 6.5, fontWeight: 700 }}>Sales Rating</div>
                        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2.5, height: 22 }}>
                          {[40, 65, 50, 85, 95, 60].map((h, i) => (
                            <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: 99, background: 'color-mix(in srgb, var(--uxu-primary, #5b2d8e) 70%, #0b0614)' }} />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        flex: 1,
                        borderRadius: 11,
                        padding: 7,
                        backgroundColor: isDark ? '#151926' : '#FFFFFF',
                        border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.07)'}`,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 7, fontWeight: 700 }}>
                        <span>Market Share</span>
                        <span style={{ color: '#10B981' }}>+18.4% YoY</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 5, height: 34 }}>
                        {[55, 42, 68, 95, 40, 74].map((h, i) => (
                          <span
                            key={i}
                            style={{
                              flex: 1,
                              height: `${h}%`,
                              borderRadius: 4,
                              background: i === 3 ? 'var(--uxu-primary, #5b2d8e)' : isDark ? '#252B3B' : '#E2E8F0',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </a>
              <div style={{ padding: isMobile ? 16 : 22, display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: colors.text }}>
                    AdlumeGL
                  </h3>
                  <Badge size="sm" variant="tonal" tone="primary">
                    {isTR ? 'Satış & Pazarlama' : 'Sales & Marketing'}
                  </Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, color: colors.muted, lineHeight: 1.6, flex: 1 }}>
                  {isTR
                    ? 'Satış ve pazarlama stüdyosu: koyu dikey ikon rayı, haftalık etkinlik takvimi, Target Sales yarım daire göstergesi, Market Share çeyreklik grafiği ve platform tablosu.'
                    : 'Sales & marketing studio with dark vertical icon rail, weekly schedule, Target Sales arc gauge, Market Share quarterly chart, and platform breakdown table.'}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 6 }}>
                  <code style={{ fontSize: 12, color: colors.muted }}>/demos/adlume</code>
                  <Button
                    variant="filled"
                    size="sm"
                    onClick={() => onNavigate('demo-adlume', 'adlume')}
                  >
                    {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ====================================================================
            LIVE INTERACTIVE EMBEDDED WORKSPACE PREVIEW (#preview)
        ==================================================================== */}
        <div
          id="preview"
          style={{
            maxWidth: 1220,
            margin: '0 auto',
            textAlign: 'left',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 12,
              padding: '0 4px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '50%',
                  backgroundColor: '#10B981',
                  boxShadow: '0 0 8px #10B981',
                }}
              />
              <strong style={{ fontSize: 13.5 }}>
                {isTR
                  ? 'Canlı İnteraktif uxiGL Sahnesi (Hemen Aşağıda Test Edin)'
                  : 'Live Interactive uxiGL Stage (Test Below)'}
              </strong>
            </div>

            <SegmentedControl<LandingPreviewTab>
              size="sm"
              value={previewTab}
              onChange={setPreviewTab}
              options={[
                { value: 'components', label: isTR ? 'uxiGL Bileşen & Tema Sahnesi' : 'uxiGL Components & Theme' },
                { value: 'pages', label: isTR ? 'Hazır Sayfa Şablonları (7 Demo)' : 'Page Templates (7 Demos)' },
                { value: 'sheetgl', label: isTR ? 'SheetGL Tablo' : 'SheetGL Grid' },
                { value: 'filemangl', label: 'FileManGL Dosya' },
              ]}
            />
          </div>

          <div
            style={{
              borderRadius: currentRadiusPx + 4,
              padding: isMobile ? 14 : 22,
              backgroundColor: colors.card,
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: isDark
                ? '0 28px 70px rgba(0, 0, 0, 0.72), 0 0 35px rgba(56, 189, 248, 0.12)'
                : '0 24px 60px rgba(15, 23, 42, 0.08)',
            }}
          >
            {previewTab === 'components' && (
              <div className="uxu-stage-grid-2">
                <Card
                  variant="glass"
                  eyebrow="LIQUID GLASS × DİNAMİK TONLAMA"
                  title="Canlı Tema, Renk Paleti & Border Radius"
                  subtitle="Değişiklikler tüm uxiGL bileşenlerine ve localStorage’a anında uygulanır"
                >
                  <div className="uxu-stack-md">
                    <div className="uxu-stage-row">
                      {availablePalettes.map((p) => (
                        <Chip
                          key={p.id}
                          size="sm"
                          tone="primary"
                          selected={preferences.seedPalette === p.id}
                          onClick={() => setSeedPalette(p.id as SeedPaletteId)}
                        >
                          {p.name}
                        </Chip>
                      ))}
                    </div>

                    <SegmentedControl<RadiusScale>
                      label={`Border Radius (Köşe Yuvarlaklığı: ${currentRadiusPx}px)`}
                      value={preferences.radiusScale}
                      onChange={setRadiusScale}
                      size="sm"
                      fullWidth
                      options={[
                        { value: 'sharp', label: 'Keskin' },
                        { value: 'squircle', label: 'Squircle' },
                        { value: 'pill', label: 'Kapsül' },
                      ]}
                    />

                    <Slider
                      label="Hassas Border Radius (0px – 32px)"
                      value={currentRadiusPx}
                      min={0}
                      max={32}
                      step={1}
                      size="sm"
                      valueSuffix="px"
                      onChange={setCustomRadiusPx}
                    />

                    <Switch
                      label="Geçici Liquid Glass Kontrolleri"
                      description="Kaydırıcı ve anahtarlar etkileşim anında sıvı cam kapsülüne dönüşür"
                      value={demoSwitch}
                      onChange={setDemoSwitch}
                    />

                    <div>
                      <div className="uxu-field__label" style={{ marginBottom: 6 }}>
                        Tipografi &amp; Yazı Tipi Ailesi
                      </div>
                      <div className="uxu-stage-row">
                        {availableFontPresets.map((fp) => (
                          <Chip
                            key={fp.id}
                            size="sm"
                            tone="info"
                            selected={
                              (preferences.fontFamilyPreset ?? 'inter-jakarta') ===
                              fp.id
                            }
                            onClick={() =>
                              setFontFamilyPreset(fp.id as FontFamilyPreset)
                            }
                          >
                            {fp.name}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card
                  variant="tonal"
                  eyebrow="VARIABLE FONT ICONS & UXIGL PRIMITIVES"
                  title="Değişken Vektör Font İkonları & Bileşenler"
                  subtitle="Değişken eksenli ikonlar (Rounded / Outlined / Sharp • FILL / wght), ilerleme halkaları ve tablo"
                >
                  <div className="uxu-stack-md">
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 10,
                        flexWrap: 'wrap',
                      }}
                    >
                      <SegmentedControl<GoogleIconStyle>
                        size="sm"
                        value={preferences.iconStyle ?? 'rounded'}
                        onChange={setIconStyle}
                        options={[
                          { value: 'rounded', label: 'Rounded' },
                          { value: 'outlined', label: 'Outlined' },
                          { value: 'sharp', label: 'Sharp' },
                        ]}
                      />
                      <Chip
                        size="sm"
                        tone="primary"
                        selected={Boolean(preferences.iconFilled)}
                        onClick={() => setIconFilled(!preferences.iconFilled)}
                      >
                        FILL: {preferences.iconFilled ? '1 (Dolgulu)' : '0 (Kontur)'}
                      </Chip>
                      <div className="uxu-stage-row" style={{ gap: 8 }}>
                        <GoogleIcon name="auto_awesome" tone="primary" size={22} />
                        <GoogleIcon name="dashboard" tone="info" size={22} />
                        <GoogleIcon name="table_chart" tone="success" size={22} />
                        <GoogleIcon name="folder_open" tone="warning" size={22} />
                        <GoogleIcon name="bolt" tone="danger" size={22} />
                      </div>
                    </div>

                    <div className="uxu-stage-row">
                      <Progress
                        variant="circular"
                        value={demoProgress}
                        tone="primary"
                        size="md"
                      />
                      <Progress
                        variant="circular"
                        value={92}
                        tone="success"
                        size="md"
                      />
                      <AvatarGroup max={4} size="md">
                        <Avatar name="Ümit Uz" status="online" tone="primary" />
                        <Avatar name="Deniz Kaya" status="online" tone="success" />
                        <Avatar name="Selin Yılmaz" status="busy" tone="warning" />
                        <Avatar name="Mert Can" tone="info" />
                      </AvatarGroup>
                    </div>

                    <Slider
                      label="Canlı İlerleme Testi (%)"
                      value={demoProgress}
                      min={0}
                      max={100}
                      step={1}
                      size="sm"
                      valueSuffix="%"
                      onChange={setDemoProgress}
                    />

                    <DataTable
                      rowKey="id"
                      variant="striped"
                      size="sm"
                      data={[
                        {
                          id: '1',
                          pkg: 'truncgil-uxigl',
                          arch: 'Liquid Glass × Dinamik Tonal UI',
                          tag: `v${__UXIGL_VERSION__}`,
                        },
                        {
                          id: '2',
                          pkg: 'sheetgl',
                          arch: 'WebGL / Canvas DataGrid',
                          tag: '4 Senaryo',
                        },
                        {
                          id: '3',
                          pkg: 'filemangl',
                          arch: 'WebGL2 VFS Explorer',
                          tag: 'ACL + 0755',
                        },
                      ]}
                      columns={[
                        { key: 'pkg', header: 'Modül', sortable: true },
                        { key: 'arch', header: 'Mimari' },
                        { key: 'tag', header: 'Etiket', align: 'right' },
                      ]}
                    />
                  </div>
                </Card>
              </div>
            )}

            {previewTab === 'pages' && (
              <PageTemplatesShowcaseView
                activePageId={landingPageDemoId}
                onPageChange={setLandingPageDemoId}
                onNavigateHome={() => onNavigate('dashboard', 'overview')}
                showHeader
              />
            )}

            {previewTab === 'sheetgl' && (
              <SheetGLGridAdapter initialRowCount={150} height={460} />
            )}

            {previewTab === 'filemangl' && (
              <FileManGLExplorerAdapter height={500} />
            )}
          </div>
        </div>
      </section>

      {/* ====================================================================
          6-CARD ENTERPRISE FEATURE PILLARS GRID (#features)
      ==================================================================== */}
      <section
        id="features"
        style={{
          maxWidth: 1260,
          margin: '0 auto',
          padding: isMobile ? '28px 14px 44px' : '40px 24px 64px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: isMobile ? 24 : 32,
            fontWeight: 800,
            marginBottom: isMobile ? 22 : 34,
            letterSpacing: '-0.02em',
          }}
        >
          {isTR
            ? 'Kurumsal Mimari ve Öne Çıkan Yetenekler'
            : 'Enterprise Architecture & Key Capabilities'}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: isMobile ? 14 : 20,
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                padding: 24,
                borderRadius: currentRadiusPx + 2,
                backgroundColor: colors.card,
                border: `1px solid ${colors.cardBorder}`,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  marginBottom: 14,
                  backgroundColor: isDark
                    ? 'rgba(56, 189, 248, 0.14)'
                    : 'rgba(2, 132, 199, 0.10)',
                  border: `1px solid ${colors.cardBorder}`,
                }}
              >
                {f.icon}
              </div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 16.5,
                  marginBottom: 8,
                  color: colors.text,
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  color: colors.muted,
                  lineHeight: 1.65,
                }}
              >
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          FAQ SECTION (#faq — SheetGL Style)
      ==================================================================== */}
      <section
        id="faq"
        style={{
          maxWidth: 880,
          margin: '0 auto',
          padding: '16px 24px 68px',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            fontSize: 28,
            fontWeight: 800,
            marginBottom: 28,
            letterSpacing: '-0.02em',
          }}
        >
          {isTR ? 'Sıkça Sorulan Sorular' : 'Frequently Asked Questions'}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              style={{
                padding: '20px 24px',
                borderRadius: currentRadiusPx + 2,
                backgroundColor: colors.card,
                border: `1px solid ${colors.border}`,
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 15.5,
                  marginBottom: 8,
                  color: colors.text,
                }}
              >
                {faq.q}
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: colors.muted,
                  lineHeight: 1.6,
                }}
              >
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ====================================================================
          FOOTER (SheetGL & FileManGL Style with Route Links)
      ==================================================================== */}
      <footer
        style={{
          borderTop: `1px solid ${colors.border}`,
          padding: '32px 24px',
          textAlign: 'center',
          fontSize: 13,
          color: colors.muted,
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 12,
          }}
        >
          <UXILogo size={20} preserveRatio />
          <span style={{ fontWeight: 800, color: colors.text, letterSpacing: '-0.02em' }}>
            uxi
            <span
              style={{
                color: isDark ? '#94A3B8' : '#64748B',
                fontWeight: 600,
              }}
            >
              GL
            </span>
          </span>
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 500,
              fontFamily: "'JetBrains Mono', monospace",
              color: isDark ? '#64748B' : '#94A3B8',
            }}
          >
            v{__UXIGL_VERSION__}
          </span>
        </div>

        <nav
          aria-label="Footer Route Links"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px 18px',
            marginBottom: 10,
            fontSize: 12.5,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          <a
            href="/"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{ color: colors.muted, textDecoration: 'none' }}
          >
            / (Landing)
          </a>
          <a
            href="/dashboard/overview"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('dashboard', 'overview');
            }}
            style={{ color: colors.muted, textDecoration: 'none' }}
          >
            /dashboard/overview
          </a>
          <a
            href="/dashboard/crm-orders"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('dashboard', 'crm-orders');
            }}
            style={{ color: colors.muted, textDecoration: 'none' }}
          >
            /dashboard/crm-orders (SheetGL)
          </a>
          <a
            href="/dashboard/file-manager"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('dashboard', 'file-manager');
            }}
            style={{ color: colors.muted, textDecoration: 'none' }}
          >
            /dashboard/file-manager (FileManGL)
          </a>
          <a
            href="/components/inputs/button"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('components-inputs', 'button');
            }}
            style={{ color: colors.muted, textDecoration: 'none' }}
          >
            /components/inputs/button
          </a>
          <a
            href="/docs/getting-started"
            onClick={(e) => {
              if (RouteService.isModifiedClick(e)) return;
              e.preventDefault();
              onNavigate('docs-guide', 'getting-started');
            }}
            style={{ color: colors.muted, textDecoration: 'none' }}
          >
            /docs/getting-started
          </a>
        </nav>

        {/* Quick Copyable NPM & NPX Usage Pills in Footer */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            marginBottom: 14,
          }}
        >
          {[
            { id: 'ft-uxigl', cmd: 'npm i truncgil-uxigl' },
            { id: 'ft-npx-uxi', cmd: 'npx truncgil-uxigl init' },
            { id: 'ft-sheetgl', cmd: 'npm i sheetgl' },
            { id: 'ft-filemangl', cmd: 'npm i filemangl' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => copyCommand(item.id, item.cmd)}
              title={isTR ? 'Panoya kopyala' : 'Copy to clipboard'}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                padding: '5px 11px',
                borderRadius: 8,
                border: `1px solid ${colors.border}`,
                backgroundColor: isDark ? 'rgba(15, 23, 42, 0.75)' : '#FFFFFF',
                color: colors.text,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <span style={{ color: '#10B981', fontWeight: 800 }}>$</span>
              <span>{item.cmd}</span>
              {copiedCmdKey === item.id ? (
                <Check size={12} color="#10B981" />
              ) : (
                <Copy size={12} color={colors.muted} />
              )}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            paddingTop: 12,
            borderTop: `1px solid ${colors.border}`,
            maxWidth: 960,
            margin: '0 auto',
          }}
        >
          <span>MIT License • © {new Date().getFullYear()} uxiGL Design System</span>
          <span>•</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span>Crafted with ❤️ by</span>
            <a
              href="https://www.truncgil.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                padding: '3px 10px',
                borderRadius: 999,
                background:
                  'linear-gradient(135deg, rgba(245, 158, 11, 0.16), rgba(249, 115, 22, 0.16), rgba(244, 63, 94, 0.16))',
                border: '1px solid rgba(249, 115, 22, 0.4)',
                color: isDark ? '#FDBA74' : '#EA580C',
                fontWeight: 800,
                textDecoration: 'none',
              }}
            >
              🍊 Trunçgil Teknoloji
            </a>
          </span>
        </div>
      </footer>
    </div>
  );
};
