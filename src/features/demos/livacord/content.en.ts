import type { LandingContent } from './types';
import {
  EMBEDDED_SNIPPET,
  QUICK_START_COMMAND,
  SHARED_TECH_STACK,
  STANDALONE_SNIPPET,
} from './content.shared';

export const CONTENT_EN: LandingContent = {
  locale: 'en',
  seo: {
    title: 'Livacord — Self-Hosted LiveKit Embeddable & Standalone Communication Platform',
    description:
      'Open-source, self-hosted LiveKit WebRTC SFU voice, video, screen-sharing, and chat platform that embeds natively into React apps with RBAC & JWT or runs standalone.',
  },
  ui: {
    navQuickStart: 'Quick Start',
    themeToLight: 'Light Theme',
    themeToDark: 'Dark Theme',
    heroTitleLead: 'Connect with your team',
    heroTitleHighlight: 'instantly.',
    heroSubtitle:
      'A modern voice, video, screen-sharing, and chat platform built on LiveKit WebRTC SFU. Embed natively into your existing React app with RBAC and zero duplicate user tables, or run it standalone on your own server.',
    heroPrimaryCta: 'Explore Deployment Modes',
    heroSecondaryCta: 'View UI Mockups',
    featuresHeading: {
      badge: 'MVP Functional Scope · FR-01 — FR-11',
      title: 'Production-grade real-time',
      highlight: 'communication capabilities',
      subtitle:
        'End-to-end voice, video, screen sharing, and collaboration powered by LiveKit SFU, RBAC security, and the truncgil-uxigl design system.',
    },
    modesHeading: {
      badge: 'Dual Deployment Mode · FR-10',
      title: 'Use as an embedded SDK or',
      highlight: 'standalone workspace',
      subtitle:
        'One core architecture: embed directly inside your existing React portal or deploy as an independent self-hosted Discord alternative on your own domain.',
    },
    galleryHeading: {
      badge: 'Interface Designs · Nano Banana Mockups',
      title: 'Cohesive product UX for',
      highlight: 'every scenario',
      subtitle:
        'Inspect the Livacord login, ScreenShare spotlight stage, 2×3 voice/video grid with moderation, embedded portal view, and HTTP 403 RBAC screens.',
    },
    galleryFullscreen: 'Full Screen',
    archHeading: {
      badge: 'SOLID & Clean Architecture · Layer Separation',
      title: 'Maintainable architecture with',
      highlight: 'inward dependencies',
      subtitle:
        'Presentation → Application → Domain ← Infrastructure separation with strict port/adapter inversion ensures high testability and zero god-files.',
    },
    faqHeading: {
      badge: 'Frequently Asked Questions · Technical & Architecture',
      title: 'Everything you need to know about',
      highlight: 'Livacord',
      subtitle:
        'Direct, citation-ready answers covering self-hosted LiveKit SFU deployment, RBAC/JWT authorization, native React embedding, and open-source architecture.',
    },
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
    copyCommandLabel: 'Copy Command',
    copyToastTitle: 'Copied to clipboard',
    ctaBadge: 'Open Source & Self-Hosted · Truncgil Intern Portal',
    ctaTitleLead: 'Launch',
    ctaTitleHighlight: 'Livacord',
    ctaTitleTail: 'on your own infrastructure.',
    ctaSubtitle:
      'Read the technical PRD, spin up the Docker Compose LiveKit SFU stack in minutes, or embed Livacord directly into your React workspace.',
    ctaGithub: 'Open GitHub Repository',
    ctaPrd: 'Read Technical PRD',
    footerTagline: '· LiveKit WebRTC SFU Communication Platform',
    footerPortal: 'Truncgil Technology',
    footerRepo: 'GitHub Repository',
  },
  navLinks: [
    { label: 'Features', href: '#features' },
    { label: 'Modes', href: '#modes' },
    { label: 'Screens', href: '#mockups' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'FAQ', href: '#faq' },
  ],
  heroMetrics: [
    { label: 'SFU Latency', value: '< 20 ms', tone: 'cyan' },
    { label: 'Native React', value: '100% SDK', tone: 'magenta' },
    { label: 'RBAC & JWT', value: 'HTTP 403', tone: 'purple' },
    { label: 'One Command', value: 'Docker', tone: 'emerald' },
  ],
  features: [
    {
      id: 'sfu',
      code: 'FR-01',
      title: 'Self-Hosted LiveKit WebRTC SFU',
      description:
        'Dockerized livekit/livekit-server and Redis stack delivering wss:// TLS signaling and simulcast low-latency audio, video, and screen sharing.',
      icon: 'radio',
      tone: 'cyan',
    },
    {
      id: 'rbac-jwt',
      code: 'FR-02 · FR-03',
      title: 'Zero-User-Table JWT & RBAC',
      description:
        'Mint short-lived VideoGrant tokens from your existing backend session. Unauthorized private room requests are strictly rejected with HTTP 403.',
      icon: 'shield',
      tone: 'purple',
    },
    {
      id: 'native-react',
      code: 'FR-05 · FR-10',
      title: 'Native React SDK & truncgil-uxigl',
      description:
        'Built with truncgil-uxigl and @livekit/components-react so you can embed directly into existing React apps with no second login.',
      icon: 'layers',
      tone: 'blue',
    },
    {
      id: 'presence',
      code: 'FR-04',
      title: 'Live Participant Previews',
      description:
        'Powered by RoomServiceClient.listParticipants and Redis caching so users see who is active in each channel before joining.',
      icon: 'users',
      tone: 'emerald',
    },
    {
      id: 'screenshare',
      code: 'FR-06 · FR-08',
      title: 'ScreenShare Spotlight & Room Chat',
      description:
        'Automatically spotlights Track.Source.ScreenShare on the main stage alongside pinned working notes and real-time DataChannel chat.',
      icon: 'monitor',
      tone: 'magenta',
    },
    {
      id: 'p2p-mod',
      code: 'FR-09 · FR-11',
      title: '1-1 P2P Calls & roomAdmin Moderation',
      description:
        'Start private 1-on-1 calls in a single click and manage rooms securely with roomAdmin mute, kick, and room-lock controls.',
      icon: 'phoneCall',
      tone: 'cyan',
    },
  ],
  deploymentModes: [
    {
      id: 'embedded',
      tabLabel: '⚡ Embedded Mode (React SDK)',
      badge: 'Embedded Mode · Native React SDK',
      title: 'Embed into Your React App in 5 Minutes',
      subtitle:
        'Eliminate media permission friction and duplicate user management. Inject your host application’s Auth & RBAC provider directly into Livacord.',
      highlights: [
        'Single-session native React component integration',
        'Matches host light and dark themes automatically',
        'Inherits existing JWT/Sanctum auth via AuthAdapter',
        'Clean track disposal via onDisconnected on room switches',
      ],
      imageSrc: '/demos/livacord/mockup/04-embedded-host-mode.jpg',
      imageAlt: 'Livacord Embedded Mode — Truncgil Intern Portal Integration',
      codeTitle: 'HostApp.tsx — Native React Integration',
      codeSnippet: EMBEDDED_SNIPPET,
    },
    {
      id: 'standalone',
      tabLabel: '🚀 Standalone Mode (Self-Hosted)',
      badge: 'Standalone Mode · Self-Hosted Discord Alternative',
      title: 'Full-Featured Team Workspace on Your Domain',
      subtitle:
        'Keep 100% data sovereignty by launching with a single Docker Compose command; teams sign in with corporate SSO or instant invite links.',
      highlights: [
        'Corporate SSO (Truncgil SSO, GitHub) and invite links',
        'Public & Private RBAC rooms with live participant previews',
        '1080p60 simulcast screen sharing and 1-1 P2P calls',
        'Single-server Docker Compose + Redis + TLS (wss://)',
      ],
      imageSrc: '/demos/livacord/mockup/02-workspace-screenshare-stage.jpg',
      imageAlt: 'Livacord Standalone Mode — ScreenShare Stage',
      codeTitle: 'docker-compose.yml — Self-Hosted Launch',
      codeSnippet: STANDALONE_SNIPPET,
    },
  ],
  mockupSlides: [
    {
      id: 'stage',
      number: '02',
      title: 'Main Workspace — ScreenShare Spotlight Stage',
      requirements: 'FR-04 · FR-05 · FR-06 · FR-08',
      description:
        '4-zone Discord-inspired layout with live participant previews, 1080p60 ScreenShare spotlight, active-speaker video strip, and collapsible chat drawer.',
      imageSrc: '/demos/livacord/mockup/02-workspace-screenshare-stage.jpg',
      tone: 'cyan',
    },
    {
      id: 'embedded',
      number: '04',
      title: 'Embedded Mode — Native Host Portal Integration',
      requirements: 'FR-02 · FR-10',
      description:
        'Seamlessly embedded inside the light-themed Truncgil Intern Portal as a native React workspace sharing the host session and RBAC roles.',
      imageSrc: '/demos/livacord/mockup/04-embedded-host-mode.jpg',
      tone: 'blue',
    },
    {
      id: 'grid',
      number: '03',
      title: 'Voice/Video Grid, 1-1 P2P & Moderation',
      requirements: 'FR-05 · FR-09 · FR-11',
      description:
        '2×3 participant grid with glowing speaker rings, roomAdmin moderation menu (mute, kick, lock), and live microphone meter device settings.',
      imageSrc: '/demos/livacord/mockup/03-voice-grid-p2p-moderation.jpg',
      tone: 'purple',
    },
    {
      id: 'login',
      number: '01',
      title: 'Standalone Login & Welcome Screen',
      requirements: 'FR-10',
      description:
        'Dedicated standalone onboarding featuring the 3D Livacord mascot, corporate SSO buttons, and one-click invite link access.',
      imageSrc: '/demos/livacord/mockup/01-login-standalone.jpg',
      tone: 'magenta',
    },
    {
      id: 'rbac',
      number: '05',
      title: 'RBAC Room Creation Modal & HTTP 403 Screen',
      requirements: 'FR-03 · FR-11',
      description:
        'Room creation modal with Public/Private RBAC role chips alongside the HTTP 403 Forbidden guard screen when unauthorized users request private tokens.',
      imageSrc: '/demos/livacord/mockup/05-rbac-modals-and-403.jpg',
      tone: 'purple',
    },
  ],
  architectureLayers: [
    {
      id: 'presentation',
      name: 'Presentation',
      direction: 'Outer Layer → Application',
      summary: 'Thin orchestrator pages, modular React components, and custom presentation hooks.',
      modules: ['LandingPage', 'HeroSection', 'DualModeSection', 'useTheme / useLocale'],
      tone: 'cyan',
    },
    {
      id: 'application',
      name: 'Application',
      direction: 'Orchestration → Domain',
      summary: 'Single-responsibility UseCase classes depending strictly on Domain ports.',
      modules: ['GetLandingContentUseCase', 'ToggleThemeUseCase', 'SwitchLocaleUseCase'],
      tone: 'blue',
    },
    {
      id: 'domain',
      name: 'Domain',
      direction: 'Core (Zero Dependencies)',
      summary: 'Framework-independent entities and inverted port contracts.',
      modules: ['LandingContent', 'LandingContentRepository', 'ThemeStoragePort', 'LocaleStoragePort'],
      tone: 'purple',
    },
    {
      id: 'infrastructure',
      name: 'Infrastructure',
      direction: 'Adapters → Domain',
      summary: 'Concrete repositories, browser adapters, and dependency injection container.',
      modules: ['LocalizedLandingContentRepository', 'BrowserThemeStorage', 'BrowserLocaleStorage'],
      tone: 'magenta',
    },
  ],
  techStack: SHARED_TECH_STACK,
  faqItems: [
    {
      id: 'what-is-livacord',
      question: 'What is Livacord and how does it differ from Discord or Slack?',
      answer:
        'Livacord is an open-source, self-hosted Discord alternative built on the LiveKit WebRTC SFU. Unlike third-party SaaS chat apps, Livacord runs on your own Docker infrastructure for complete data sovereignty and embeds natively into existing React applications without creating a second user database.',
    },
    {
      id: 'how-rbac-works',
      question: 'How does Livacord integrate with our existing authentication and RBAC roles?',
      answer:
        'Livacord requires zero duplicate user tables. Your existing backend validates the active session, enforces public/private room RBAC policies, and mints short-lived LiveKit JWT Access Tokens (VideoGrant). Unauthorized private room token requests are rejected with HTTP 403 Forbidden.',
    },
    {
      id: 'self-hosted-requirements',
      question: 'What infrastructure and network ports are needed to self-host Livacord?',
      answer:
        'A single Docker Compose host runs livekit-server, Redis, Backend API, and Frontend. Signaling uses HTTPS/wss:// (443 → 7880), TCP 7881 provides ICE fallback, and UDP 7882 or 50000–60000 carries low-latency WebRTC media.',
    },
    {
      id: 'dual-mode',
      question: 'Can Livacord run both as a standalone app and an embedded React component?',
      answer:
        'Yes. The same core codebase runs in Standalone mode with corporate SSO/login and in Embedded mode via <WorkspaceProvider> and <LiveKitWorkspace> inside any host React application.',
    },
  ],
  quickStartCommand: QUICK_START_COMMAND,
};
