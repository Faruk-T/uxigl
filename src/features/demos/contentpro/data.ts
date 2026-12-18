import type {
  ContentPostItem,
  ContentProTabId,
  ContentTemplatePreset,
  TemplateCategory,
} from './types';

export const CONTENTPRO_TABS: {
  id: ContentProTabId;
  label: string;
  count?: number;
}[] = [
  { id: 'posts', label: 'Posts', count: 24 },
  { id: 'templates', label: 'Templates' },
  { id: 'drafts', label: 'Drafts' },
  { id: 'scheduled', label: 'Scheduled' },
  { id: 'analytics', label: 'Analytics' },
  { id: 'trash', label: 'Trash' },
];

export const TEMPLATE_CATEGORIES: TemplateCategory[] = [
  'All',
  'Business',
  'Marketing',
  'Social Media',
  'Events',
];

export const CONTENTPRO_TEMPLATES: ContentTemplatePreset[] = [
  {
    id: 'tpl-newsletter',
    name: 'Newsletter',
    category: 'Business',
    tone: 'sky',
    kind: 'newsletter',
  },
  {
    id: 'tpl-launch',
    name: 'Product Launch',
    category: 'Marketing',
    tone: 'coral',
    kind: 'launch',
  },
  {
    id: 'tpl-sale',
    name: 'Sale',
    category: 'Marketing',
    tone: 'rose',
    kind: 'sale',
  },
  {
    id: 'tpl-retro',
    name: 'Retro Look',
    category: 'Social Media',
    tone: 'mint',
    kind: 'retro',
  },
  {
    id: 'tpl-welcome',
    name: 'Welcome',
    category: 'Events',
    tone: 'amber',
    kind: 'welcome',
  },
  {
    id: 'tpl-plain',
    name: 'Plain Text',
    category: 'Business',
    tone: 'neutral',
    kind: 'plain',
  },
];

export const INITIAL_CONTENT_POSTS: ContentPostItem[] = [
  {
    id: 'p-1',
    title: 'Founder Letter',
    updatedAgo: 'Updated: 2h ago',
    status: 'Published',
    tone: 'slate',
    accentBar: '#1E293B',
    darkCta: true,
  },
  {
    id: 'p-2',
    title: 'Holiday Club Update',
    updatedAgo: 'Updated: 3h ago',
    status: 'Scheduled',
    tone: 'mint',
    accentBar: '#22C55E',
    hasImageHero: true,
  },
  {
    id: 'p-3',
    title: 'Product Drop #12',
    updatedAgo: 'Updated: 5h ago',
    status: 'Published',
    tone: 'blush',
    accentBar: '#F43F5E',
    hasImageHero: true,
  },
  {
    id: 'p-4',
    title: 'Spring Lookbook',
    updatedAgo: 'Updated: 9h ago',
    status: 'Scheduled',
    tone: 'aqua',
    accentBar: '#14B8A6',
  },
  {
    id: 'p-5',
    title: 'Cast Iron care 101',
    updatedAgo: 'Updated: 1d ago',
    status: 'Scheduled',
    tone: 'butter',
    accentBar: '#F59E0B',
    hasImageHero: true,
  },
  {
    id: 'p-6',
    title: 'Weekly notes #48',
    updatedAgo: 'Updated: 1d ago',
    status: 'Published',
    tone: 'sky',
    accentBar: '#3B82F6',
    hasImageHero: true,
  },
  {
    id: 'p-7',
    title: 'Holiday Gift Guide',
    updatedAgo: 'Updated: 2d ago',
    status: 'Published',
    tone: 'peach',
    accentBar: '#FB923C',
    hasImageHero: true,
  },
  {
    id: 'p-8',
    title: 'Winter restock',
    updatedAgo: 'Updated: 2d ago',
    status: 'Published',
    tone: 'mist',
    accentBar: '#64748B',
  },
  {
    id: 'p-9',
    title: 'Q4 Creator Recap',
    updatedAgo: 'Updated: 3d ago',
    status: 'Published',
    tone: 'ice',
    accentBar: '#6366F1',
    darkCta: true,
  },
  {
    id: 'p-10',
    title: 'Black Friday hero',
    updatedAgo: 'Updated: 3d ago',
    status: 'Published',
    tone: 'rose',
    accentBar: '#EC4899',
    hasImageHero: true,
  },
];
