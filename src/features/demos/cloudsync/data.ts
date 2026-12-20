import type {
  CloudSyncFeatureItem,
  CloudSyncFooterColumn,
  CloudSyncNavItem,
  CloudSyncPartnerLogo,
  CloudSyncWhyItem,
} from './types';

export const CLOUDSYNC_NAV_ITEMS: CloudSyncNavItem[] = [
  { id: 'products', label: 'Products', href: '#cs-features', hasChevron: true },
  { id: 'solutions', label: 'Solutions', href: '#cs-why', hasChevron: true },
  { id: 'pricing', label: 'Pricing', href: '#cs-cta' },
  { id: 'resources', label: 'Resources', href: '#cs-footer', hasChevron: true },
];

export const CLOUDSYNC_PARTNERS: CloudSyncPartnerLogo[] = [
  { id: 'google', name: 'Google' },
  { id: 'microsoft', name: 'Microsoft' },
  { id: 'stripe', name: 'stripe' },
  { id: 'notion', name: 'Notion' },
  { id: 'dropbox', name: 'Dropbox' },
  { id: 'spotify', name: 'Spotify' },
];

export const CLOUDSYNC_TRUST_AVATARS: { src: string; alt: string }[] = [
  { src: '/demos/dwellio/avatar-sarah.jpg', alt: 'Product lead' },
  { src: '/demos/dwellio/avatar-michael.jpg', alt: 'Engineering manager' },
  { src: '/demos/dwellio/avatar-amina.jpg', alt: 'Design director' },
];

export const CLOUDSYNC_WHY_ITEMS: CloudSyncWhyItem[] = [
  {
    id: 'secure',
    icon: 'shield',
    tone: 'blue',
    title: 'Secure & Reliable',
    description: 'Your data is protected with enterprise-grade security.',
  },
  {
    id: 'collab',
    icon: 'users',
    tone: 'indigo',
    title: 'Easy Collaboration',
    description: 'Work together in real-time from anywhere.',
  },
  {
    id: 'cross-platform',
    icon: 'devices',
    tone: 'teal',
    title: 'Cross-Platform',
    description: 'Access your files on any device, anytime.',
  },
  {
    id: 'scales',
    icon: 'scale',
    tone: 'amber',
    title: 'Scales With You',
    description: 'From 1 user to 10,000+, we grow with your team.',
  },
];

export const CLOUDSYNC_FEATURES: CloudSyncFeatureItem[] = [
  {
    id: 'smart-sync',
    icon: 'sync',
    title: 'Smart File Sync',
    description: 'Keep your files updated across all your devices automatically.',
    details:
      'Block-level delta sync streams only modified bytes in milliseconds, keeping macOS, Windows, iOS, and web workspaces effortlessly aligned without hogging local disk space.',
    illustrationSrc: '/demos/cloudsync/feature-sync.jpg',
    illustrationAlt: 'Smart File Sync across desktop, tablet, and mobile devices',
  },
  {
    id: 'team-collab',
    icon: 'collab',
    title: 'Team Collaboration',
    description: 'Share, comment, and work together in real time.',
    details:
      'Leave pinned review comments, assign approval tasks, and co-edit live documents with presence indicators and instant Slack or email notifications.',
    illustrationSrc: '/demos/cloudsync/feature-collab.jpg',
    illustrationAlt: 'Team members collaborating on shared cloud files in real time',
  },
  {
    id: 'advanced-security',
    icon: 'security',
    title: 'Advanced Security',
    description: 'End-to-end encryption and multi-factor authentication.',
    details:
      'AES-256 encryption at rest, TLS 1.3 in transit, hardware security keys, SAML SSO, and granular audit logs built for SOC 2 Type II and ISO 27001 compliance.',
    illustrationSrc: '/demos/cloudsync/feature-security.jpg',
    illustrationAlt: 'Encrypted cloud storage shield with multi-factor protection',
  },
  {
    id: 'version-history',
    icon: 'history',
    title: 'Version History',
    description: 'Go back in time with file version tracking.',
    details:
      'Restore individual files or entire project folders up to 365 days back with one-click snapshot previews and accidental-deletion recovery.',
  },
  {
    id: 'file-sharing',
    icon: 'share',
    title: 'File Sharing',
    description: 'Share files and folders with custom permissions.',
    details:
      'Generate expiring links with password locks, watermarked view-only previews, and domain-restricted access controls for external clients.',
  },
  {
    id: 'storage-management',
    icon: 'storage',
    title: 'Storage Management',
    description: 'Get more space when you need it, with flexible plans.',
    details:
      'Monitor team quotas in real time, archive cold project folders automatically, and expand pooled cloud capacity seamlessly as your organization scales.',
  },
];

export const CLOUDSYNC_FOOTER_COLUMNS: CloudSyncFooterColumn[] = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '#cs-features' },
      { label: 'Pricing', href: '#cs-cta' },
      { label: 'Integrations', href: '#cs-why' },
      { label: 'Changelog', href: '#cs-features' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#cs-why' },
      { label: 'Careers', href: '#cs-cta' },
      { label: 'Blog', href: '#cs-features' },
      { label: 'Contact', href: '#cs-footer' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Help Center', href: '#cs-footer' },
      { label: 'Documentation', href: '#cs-features' },
      { label: 'Community', href: '#cs-why' },
      { label: 'Status', href: '#cs-footer' },
    ],
  },
];
