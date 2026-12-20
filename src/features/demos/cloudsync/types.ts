export type CloudSyncThemeMode = 'light' | 'dark';

export interface CloudSyncNavItem {
  id: string;
  label: string;
  href: string;
  hasChevron?: boolean;
}

export interface CloudSyncPartnerLogo {
  id: string;
  name: string;
}

export type CloudSyncWhyIcon = 'shield' | 'users' | 'devices' | 'scale';

export interface CloudSyncWhyItem {
  id: string;
  icon: CloudSyncWhyIcon;
  tone: 'blue' | 'indigo' | 'teal' | 'amber';
  title: string;
  description: string;
}

export type CloudSyncFeatureIcon =
  | 'sync'
  | 'collab'
  | 'security'
  | 'history'
  | 'share'
  | 'storage';

export interface CloudSyncFeatureItem {
  id: string;
  icon: CloudSyncFeatureIcon;
  title: string;
  description: string;
  details: string;
  illustrationSrc?: string;
  illustrationAlt?: string;
}

export interface CloudSyncFooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export type CloudSyncModalKind =
  | { type: 'trial' }
  | { type: 'video' }
  | { type: 'feature'; feature: CloudSyncFeatureItem };
