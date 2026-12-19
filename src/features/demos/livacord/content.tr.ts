import type { LandingContent } from './types';
import {
  EMBEDDED_SNIPPET,
  QUICK_START_COMMAND,
  SHARED_TECH_STACK,
  STANDALONE_SNIPPET,
} from './content.shared';

export const CONTENT_TR: LandingContent = {
  locale: 'tr',
  seo: {
    title: 'Livacord — LiveKit Tabanlı Gömülebilir ve Bağımsız İletişim Platformu',
    description:
      'Mevcut web projelerine ikinci kullanıcı tablosu kurmadan RBAC uyumlu entegre olabilen, self-hosted LiveKit WebRTC SFU tabanlı sesli/görüntülü iletişim platformu.',
  },
  ui: {
    navQuickStart: 'Hızlı Başla',
    themeToLight: 'Aydınlık Tema',
    themeToDark: 'Karanlık Tema',
    heroTitleLead: 'Ekibinizle',
    heroTitleHighlight: 'anlık bağlanın.',
    heroSubtitle:
      'Mevcut React projelerinize ikinci bir kullanıcı tablosu kurmadan RBAC uyumlu entegre olabilen, ya da kendi sunucunuzda bağımsız çalışan modern sesli/görüntülü iletişim platformu.',
    heroPrimaryCta: 'Çalışma Modlarını İncele',
    heroSecondaryCta: 'Ekran Tasarımlarını Gör',
    featuresHeading: {
      badge: 'MVP Fonksiyonel Kapsam · FR-01 — FR-11',
      title: 'Üretim kalitesinde gerçek zamanlı',
      highlight: 'iletişim yetenekleri',
      subtitle:
        'LiveKit SFU altyapısı, RBAC güvenliği ve truncgil-uxigl tasarım kitiyle ekipler için uçtan uca modern ses, görüntü ve işbirliği deneyimi.',
    },
    modesHeading: {
      badge: 'Çift Çalışma Modu · FR-10',
      title: 'İster gömülü SDK, ister',
      highlight: 'bağımsız uygulama',
      subtitle:
        'Aynı çekirdek mimari; mevcut React portalınıza doğrudan gömülebilir veya kendi alan adınızda bağımsız bir iletişim platformu olarak çalışabilir.',
    },
    galleryHeading: {
      badge: 'Arayüz Tasarımları · Nano Banana Mockups',
      title: 'Her senaryo için',
      highlight: 'tutarlı ürün deneyimi',
      subtitle:
        'Livacord marka kimliğiyle tasarlanan giriş, ekran paylaşımı sahnesi, 2×3 grid/moderasyon, gömülü portal ve RBAC 403 ekranlarını inceleyin.',
    },
    galleryFullscreen: 'Tam Ekran',
    archHeading: {
      badge: 'SOLID & Clean Architecture · Katman Ayrımı',
      title: 'Dıştan içe bağımlılık yönüyle',
      highlight: 'sürdürülebilir mimari',
      subtitle:
        'Presentation → Application → Domain ← Infrastructure katman ayrımı ve port/adapter soyutlaması sayesinde yüksek test edilebilirlik ve sıfır god-file.',
    },
    faqHeading: {
      badge: 'Sıkça Sorulan Sorular · Teknik & Mimari',
      title: 'Livacord hakkında',
      highlight: 'merak edilenler',
      subtitle:
        'Self-hosted LiveKit SFU kurulumu, RBAC/JWT yetkilendirme, gömülü React entegrasyonu ve açık kaynak mimari hakkında doğrudan yanıtlar.',
    },
    copyLabel: 'Kopyala',
    copiedLabel: 'Kopyalandı',
    copyCommandLabel: 'Komutu Kopyala',
    copyToastTitle: 'Panoya kopyalandı',
    ctaBadge: 'Açık Kaynak & Self-Hosted · Truncgil Stajyer Portalı',
    ctaTitleLead: 'Kendi sunucunuzda',
    ctaTitleHighlight: 'Livacord',
    ctaTitleTail: 'deneyimini başlatın.',
    ctaSubtitle:
      'Gereksinim kılavuzunu inceleyin, Docker Compose ile LiveKit SFU altyapısını dakikalar içinde ayağa kaldırın veya kendi React uygulamanıza gömün.',
    ctaGithub: 'GitHub Deposuna Git',
    ctaPrd: 'PRD Dokümanını Oku',
    footerTagline: '· LiveKit WebRTC SFU Tabanlı İletişim Platformu',
    footerPortal: 'Truncgil Teknoloji',
    footerRepo: 'GitHub Deposu',
  },
  navLinks: [
    { label: 'Özellikler', href: '#features' },
    { label: 'Çalışma Modları', href: '#modes' },
    { label: 'Ekranlar', href: '#mockups' },
    { label: 'Mimari', href: '#architecture' },
    { label: 'SSS', href: '#faq' },
  ],
  heroMetrics: [
    { label: 'SFU Gecikme', value: '< 20 ms', tone: 'cyan' },
    { label: 'Native React', value: '100% SDK', tone: 'magenta' },
    { label: 'RBAC & JWT', value: 'HTTP 403', tone: 'purple' },
    { label: 'Tek Komut', value: 'Docker', tone: 'emerald' },
  ],
  features: [
    {
      id: 'sfu',
      code: 'FR-01',
      title: 'Self-Hosted LiveKit WebRTC SFU',
      description:
        'livekit/livekit-server ve Redis konteynerleriyle wss:// TLS destekli, simulcast tabanlı düşük gecikmeli ses, görüntü ve ekran paylaşımı.',
      icon: 'radio',
      tone: 'cyan',
    },
    {
      id: 'rbac-jwt',
      code: 'FR-02 · FR-03',
      title: 'Kullanıcı Tablosuz JWT & RBAC',
      description:
        'Mevcut backend oturumunuzla kısa ömürlü VideoGrant token üretimi. Gizli odalara yetkisiz erişimler istisnasız HTTP 403 ile reddedilir.',
      icon: 'shield',
      tone: 'purple',
    },
    {
      id: 'native-react',
      code: 'FR-05 · FR-10',
      title: 'Native React SDK & truncgil-uxigl',
      description:
        'Standart tasarım kitimiz truncgil-uxigl ve @livekit/components-react ile mevcut React projelerine ikinci login olmadan doğrudan gömülün.',
      icon: 'layers',
      tone: 'blue',
    },
    {
      id: 'presence',
      code: 'FR-04',
      title: 'Odaya Girmeden Katılımcı Önizlemesi',
      description:
        'RoomServiceClient.listParticipants ve Redis önbelleği ile sol kanal listesinde her odada kimin aktif olduğunu odaya girmeden canlı görün.',
      icon: 'users',
      tone: 'emerald',
    },
    {
      id: 'screenshare',
      code: 'FR-06 · FR-08',
      title: 'ScreenShare Spotlight & Oda Sohbeti',
      description:
        'Track.Source.ScreenShare başladığında paylaşımı ana sahneye odaklayan görünüm, sabitlenmiş çalışma notları ve DataChannel yazışma.',
      icon: 'monitor',
      tone: 'magenta',
    },
    {
      id: 'p2p-mod',
      code: 'FR-09 · FR-11',
      title: '1-1 P2P Görüşme & roomAdmin Moderasyon',
      description:
        'Tek tıkla iki kişi arasında gizli oda açın; roomAdmin yetkisiyle katılımcı susturma, çıkarma ve oda kilitleme işlemlerini güvenle yönetin.',
      icon: 'phoneCall',
      tone: 'cyan',
    },
  ],
  deploymentModes: [
    {
      id: 'embedded',
      tabLabel: '⚡ Gömülü Mod (Embedded React)',
      badge: 'Gömülü Mod · Native React SDK',
      title: 'Mevcut React Projenize 5 Dakikada Gömün',
      subtitle:
        'Mikrofon ve ekran paylaşımı izin sorunlarına, çift kullanıcı yönetimine son. Ev sahibi uygulamanın Auth & RBAC katmanını doğrudan enjekte edin.',
      highlights: [
        'Tek oturumla doğrudan React bileşeni entegrasyonu',
        'Host uygulamanın aydınlık/karanlık temasına tam uyum',
        'AuthAdapter ile mevcut JWT/Sanctum oturumunu devralır',
        'Oda geçişlerinde onDisconnected ile tam medya temizliği',
      ],
      imageSrc: '/demos/livacord/mockup/04-embedded-host-mode.jpg',
      imageAlt: 'Livacord Gömülü Mod — Truncgil Stajyer Portalı Entegrasyonu',
      codeTitle: 'HostApp.tsx — Native React Entegrasyonu',
      codeSnippet: EMBEDDED_SNIPPET,
    },
    {
      id: 'standalone',
      tabLabel: '🚀 Bağımsız Mod (Standalone)',
      badge: 'Bağımsız Mod · Self-Hosted Discord Alternatifi',
      title: 'Kendi Alan Adınızda Tam Yetkili Ekip Alanı',
      subtitle:
        'Veri egemenliğinizi koruyarak tek komutla Docker üzerinde ayağa kaldırın; ekipleriniz kurumsal SSO veya davet linkiyle doğrudan bağlansın.',
      highlights: [
        'Kurumsal SSO (Truncgil SSO, GitHub) ve davet linki desteği',
        'Public & Gizli RBAC odaları ve canlı katılımcı önizlemesi',
        '1080p60 simulcast ekran paylaşımı ve 1-1 P2P çağrılar',
        'Tek sunucu Docker Compose + Redis + TLS (wss://)',
      ],
      imageSrc: '/demos/livacord/mockup/02-workspace-screenshare-stage.jpg',
      imageAlt: 'Livacord Bağımsız Mod — Ekran Paylaşımı Sahnesi',
      codeTitle: 'docker-compose.yml — Self-Hosted Başlatma',
      codeSnippet: STANDALONE_SNIPPET,
    },
  ],
  mockupSlides: [
    {
      id: 'stage',
      number: '02',
      title: 'Ana Çalışma Alanı — Ekran Paylaşımı Sahnesi',
      requirements: 'FR-04 · FR-05 · FR-06 · FR-08',
      description:
        '4 bölgeli Discord deneyimi: canlı katılımcı önizlemeli sol kanal menüsü, 1080p60 ScreenShare Spotlight, konuşan çerçeveli katılımcı şeridi ve sohbet çekmecesi.',
      imageSrc: '/demos/livacord/mockup/02-workspace-screenshare-stage.jpg',
      tone: 'cyan',
    },
    {
      id: 'embedded',
      number: '04',
      title: 'Gömülü Mod — Native Host Portal Entegrasyonu',
      requirements: 'FR-02 · FR-10',
      description:
        'Truncgil Stajyer Portalı aydınlık arayüzüne doğrudan native React bileşeni olarak yerleşen, host oturumunu ve RBAC rollerini paylaşan çalışma alanı.',
      imageSrc: '/demos/livacord/mockup/04-embedded-host-mode.jpg',
      tone: 'blue',
    },
    {
      id: 'grid',
      number: '03',
      title: 'Sesli/Görüntülü Grid, 1-1 P2P & Moderasyon',
      requirements: 'FR-05 · FR-09 · FR-11',
      description:
        '2×3 kamera/avatar ızgarası, roomAdmin moderasyon menüsü (susturma, çıkarma, kilitleme) ve anlık mikrofon seviye göstergeli cihaz ayarları paneli.',
      imageSrc: '/demos/livacord/mockup/03-voice-grid-p2p-moderation.jpg',
      tone: 'purple',
    },
    {
      id: 'login',
      number: '01',
      title: 'Standalone Giriş & Karşılama Ekranı',
      requirements: 'FR-10',
      description:
        'Livacord 3B robot maskotu, kurumsal SSO butonları ve davet linki ile hızlı katılım sunan bağımsız uygulama giriş deneyimi.',
      imageSrc: '/demos/livacord/mockup/01-login-standalone.jpg',
      tone: 'magenta',
    },
    {
      id: 'rbac',
      number: '05',
      title: 'RBAC Oda Oluşturma Modalı & HTTP 403 Ekranı',
      requirements: 'FR-03 · FR-11',
      description:
        'Public/Gizli görünürlük ve rol seçicisi sunan oda oluşturma modalı ile yetkisiz erişimlerde JWT üretmeyen HTTP 403 Forbidden koruma ekranı.',
      imageSrc: '/demos/livacord/mockup/05-rbac-modals-and-403.jpg',
      tone: 'purple',
    },
  ],
  architectureLayers: [
    {
      id: 'presentation',
      name: 'Presentation',
      direction: 'Dış Katman → Application',
      summary: 'İnce orchestrator sayfalar, modüler React bileşenleri ve custom hook katmanı.',
      modules: ['LandingPage', 'HeroSection', 'DualModeSection', 'useTheme / useLocale'],
      tone: 'cyan',
    },
    {
      id: 'application',
      name: 'Application',
      direction: 'Orkestrasyon → Domain',
      summary: 'Tek sorumluluklu UseCase sınıfları; yalnızca Domain port arayüzlerine bağımlıdır.',
      modules: ['GetLandingContentUseCase', 'ToggleThemeUseCase', 'SwitchLocaleUseCase'],
      tone: 'blue',
    },
    {
      id: 'domain',
      name: 'Domain',
      direction: 'Çekirdek (Sıfır Bağımlılık)',
      summary: 'Framework ve SDK bağımsız varlıklar (entities) ve tersine çevrilmiş port sözleşmeleri.',
      modules: ['LandingContent', 'LandingContentRepository', 'ThemeStoragePort', 'LocaleStoragePort'],
      tone: 'purple',
    },
    {
      id: 'infrastructure',
      name: 'Infrastructure',
      direction: 'Adaptörler → Domain',
      summary: 'Somut veri depoları, tarayıcı API adaptörleri ve bağımlılık enjeksiyon konteyneri.',
      modules: ['LocalizedLandingContentRepository', 'BrowserThemeStorage', 'BrowserLocaleStorage'],
      tone: 'magenta',
    },
  ],
  techStack: SHARED_TECH_STACK,
  faqItems: [
    {
      id: 'what-is-livacord',
      question: 'Livacord nedir ve Discord veya Slack’ten farkı nedir?',
      answer:
        'Livacord, açık kaynaklı LiveKit WebRTC SFU altyapısı üzerine kurulu, kendi sunucunuzda (Docker Compose) barındırılabilen Discord alternatifi bir iletişim platformudur. Harici SaaS araçlarından farklı olarak mevcut React uygulamanıza ikinci bir kullanıcı tablosu olmadan doğrudan gömülebilir ve tam veri egemenliği sağlar.',
    },
    {
      id: 'how-rbac-works',
      question: 'Mevcut kullanıcı ve RBAC rol sistemimizle nasıl entegre olur?',
      answer:
        'Livacord kendi içinde ayrı bir kullanıcı tablosu zorunlu kılmaz. Backend API’niz mevcut oturumu doğrular, kullanıcının rolüne göre gizli/public oda yetkisini kontrol eder ve yalnızca yetkiliyse kısa ömürlü LiveKit JWT Access Token (VideoGrant) üretir. Yetkisiz gizli oda talepleri HTTP 403 Forbidden ile reddedilir.',
    },
    {
      id: 'self-hosted-requirements',
      question: 'Self-hosted kurulum için hangi altyapı ve portlar gerekir?',
      answer:
        'Tek bir sunucuda Docker Compose ile livekit-server, Redis, Backend ve Frontend ayağa kalkar. Sinyalleşme için HTTPS/wss:// (443 → 7880), yedek ICE için TCP 7881 ve düşük gecikmeli WebRTC medya akışı için UDP 7882 veya 50000–60000 portları kullanılır.',
    },
    {
      id: 'dual-mode',
      question: 'Hem bağımsız uygulama hem gömülü React bileşeni olarak çalışabilir mi?',
      answer:
        'Evet. Aynı çekirdek mimari hem Standalone modda kendi URL ve SSO giriş ekranıyla, hem de Embedded modda <WorkspaceProvider> ve <LiveKitWorkspace> bileşenleriyle mevcut React uygulamalarının içine doğrudan entegre edilerek çalışır.',
    },
  ],
  quickStartCommand: QUICK_START_COMMAND,
};
