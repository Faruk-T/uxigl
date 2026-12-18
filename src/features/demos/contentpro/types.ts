export type ContentProNavId =
  | 'overview'
  | 'content'
  | 'templates'
  | 'analytics'
  | 'campaigns'
  | 'audience'
  | 'settings'
  | 'help'
  | 'docs'
  | 'whats-new';

export type ContentProTabId =
  | 'posts'
  | 'templates'
  | 'drafts'
  | 'scheduled'
  | 'analytics'
  | 'trash';

export type ContentPostStatus = 'Published' | 'Scheduled' | 'Draft';

export type TemplateCategory =
  | 'All'
  | 'Business'
  | 'Marketing'
  | 'Social Media'
  | 'Events';

export type ThumbnailTone =
  | 'slate'
  | 'mint'
  | 'blush'
  | 'aqua'
  | 'butter'
  | 'sky'
  | 'peach'
  | 'mist'
  | 'ice'
  | 'rose';

export interface ContentPostItem {
  id: string;
  title: string;
  updatedAgo: string;
  status: ContentPostStatus;
  tone: ThumbnailTone;
  accentBar: string;
  hasImageHero?: boolean;
  darkCta?: boolean;
}

export interface ContentTemplatePreset {
  id: string;
  name: string;
  category: Exclude<TemplateCategory, 'All'>;
  tone: 'sky' | 'coral' | 'rose' | 'mint' | 'amber' | 'neutral';
  kind: 'newsletter' | 'launch' | 'sale' | 'retro' | 'welcome' | 'plain';
}
