import type {
  LandingFaqItem,
  LandingFeatureItem,
  LandingHeroConfig,
  LandingMetricItem,
  LandingNavLink,
  LandingPricingTier,
} from './LandingGLTemplate.types';

export const DEFAULT_LANDING_NAV_LINKS: LandingNavLink[] = [
  { label: 'Özellikler', href: '#features' },
  { label: 'Planlar', href: '#pricing' },
  { label: 'SSS', href: '#faq' },
];

export const DEFAULT_LANDING_HERO: LandingHeroConfig = {
  eyebrow: 'uxiGL Modular Landing Engine',
  title: 'Yüksek Performanslı Ürünler İçin Modern Landing Sayfası',
  subtitle:
    'Liquid Glass yüzeyi, otomatik Dark/Light uyumu ve sıfır gereksiz bağımlılıkla saniyeler içinde üretime hazır açılış sayfası.',
  primaryCtaLabel: 'Hemen Başla',
  secondaryCtaLabel: 'Dokümantasyon',
};

export const DEFAULT_LANDING_METRICS: LandingMetricItem[] = [
  { value: '99.98%', label: 'Çalışma Süresi SLA' },
  { value: '< 50ms', label: 'İlk Etkileşim Yanıtı' },
  { value: '0 KB', label: 'Kullanılmayan Modül Yükü' },
  { value: 'WCAG AA', label: 'Kontrast & Erişilebilirlik' },
];

export const DEFAULT_LANDING_FEATURES: LandingFeatureItem[] = [
  {
    id: 'modular',
    title: 'Modüler Alt Paket Mimarisi',
    description:
      'Yalnızca ihtiyacınız olan bileşenleri ve profilleri dahil edin; SheetGL veya FileManGL gibi ağır motorları gerekmedikçe indirmeyin.',
    badge: 'Tree-Shakeable',
  },
  {
    id: 'theming',
    title: 'Dinamik Tema & Token Motoru',
    description:
      '6 renk paleti, canlı köşe yarıçapı (0px–32px) ve Light/Dark mod geçişi CSS custom properties üzerinden anında uygulanır.',
    badge: 'Light / Dark',
  },
  {
    id: 'responsive',
    title: 'Kusursuz Responsive Yerleşim',
    description:
      'Masaüstü, tablet ve mobil ekranlarda yatay taşma olmadan, tam erişilebilir klavye navigasyonu ile çalışır.',
    badge: 'Mobile-First',
  },
];

export const DEFAULT_LANDING_PRICING: LandingPricingTier[] = [
  {
    id: 'starter',
    name: 'Başlangıç',
    price: '₺0',
    period: '/ ay',
    description: 'Kişisel projeler ve hızlı prototipler için.',
    features: ['Temel uxiGL bileşenleri', 'LandingGLTemplate', 'Light & Dark tema'],
    ctaLabel: 'Ücretsiz Başla',
  },
  {
    id: 'pro',
    name: 'Profesyonel',
    price: '₺790',
    period: '/ ay',
    description: 'Büyüyen ekipler ve üretim SaaS ürünleri için.',
    features: [
      'Tüm sayfa şablonları',
      'Liquid Glass & Theme Studio',
      'SheetGL & FileManGL adaptörleri',
    ],
    highlighted: true,
    ctaLabel: 'Pro Planı Seç',
  },
  {
    id: 'enterprise',
    name: 'Kurumsal',
    price: 'Özel',
    description: 'Büyük ölçekli kurumlar ve özel SLA ihtiyaçları için.',
    features: ['OSGL Masaüstü Motoru', 'Özel marka token seti', 'Öncelikli mühendislik desteği'],
    ctaLabel: 'İletişime Geç',
  },
];

export const DEFAULT_LANDING_FAQ: LandingFaqItem[] = [
  {
    id: 'faq-install',
    question: 'Sadece Landing Page için tüm demoları indirmem gerekiyor mu?',
    answer:
      'Hayır. `npx truncgil-uxigl install --profile=landing` komutu yalnızca hafif çekirdek ve landing modülünü yapılandırır; SheetGL, FileManGL ve ağır vitrin demolarını bundle içine almaz.',
  },
  {
    id: 'faq-theme',
    question: 'Kendi marka renklerimi ve fontlarımı uygulayabilir miyim?',
    answer:
      'Evet. ThemeProvider üzerinden özel marka paleti, köşe yuvarlaklığı ve font ailesi tanımlayabilirsiniz.',
  },
  {
    id: 'faq-extend',
    question: 'İleride OSGL, SheetGL veya FileManGL ekleyebilir miyim?',
    answer:
      'İstediğiniz zaman `npx truncgil-uxigl add sheet fileman` veya `truncgil-uxigl/osgl` subpath importu ile kademeli olarak ekleyebilirsiniz.',
  },
];
