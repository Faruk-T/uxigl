import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useTheme } from '../../providers/ThemeProvider';
import { useToast } from '../../providers/ToastProvider';
import './contentpro/contentpro.layout.css';
import './contentpro/contentpro.cards.css';
import { CONTENTPRO_TEMPLATES, INITIAL_CONTENT_POSTS } from './contentpro/data';
import { ContentProSidebar } from './contentpro/ContentProSidebar';
import { ContentProHeader } from './contentpro/ContentProHeader';
import { ContentProPostGrid } from './contentpro/ContentProPostGrid';
import { ContentProTemplateModal } from './contentpro/ContentProTemplateModal';
import type {
  ContentPostItem,
  ContentPostStatus,
  ContentProNavId,
  ContentProTabId,
  TemplateCategory,
} from './contentpro/types';

export interface ContentProGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
}

export const ContentProGLDemo: React.FC<ContentProGLDemoProps> = ({ onNavigate }) => {
  const { resolvedMode, toggleMode } = useTheme();
  const { notify } = useToast();

  const forcedTheme =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('theme')
      : null;
  const isDark =
    forcedTheme === 'dark'
      ? true
      : forcedTheme === 'light'
      ? false
      : resolvedMode === 'dark';

  const [activeNav, setActiveNav] = useState<ContentProNavId>('content');
  const [activeTab, setActiveTab] = useState<ContentProTabId>('posts');
  const [posts, setPosts] = useState<ContentPostItem[]>(INITIAL_CONTENT_POSTS);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [postQuery, setPostQuery] = useState('');
  const [templateQuery, setTemplateQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ContentPostStatus>('All');
  const [sortOrder, setSortOrder] = useState<'latest' | 'az'>('latest');
  const [modalOpen, setModalOpen] = useState(true);
  const [templateCategory, setTemplateCategory] = useState<TemplateCategory>('All');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('tpl-newsletter');
  const [mobileOpen, setMobileOpen] = useState(false);

  const visiblePosts = useMemo(() => {
    const q = postQuery.trim().toLowerCase();
    const filtered = posts.filter((post) => {
      if (activeTab === 'scheduled' && post.status !== 'Scheduled') return false;
      if (activeTab === 'drafts' && post.status !== 'Draft') return false;
      if (statusFilter !== 'All' && post.status !== statusFilter) return false;
      if (q && !post.title.toLowerCase().includes(q)) return false;
      return true;
    });
    return sortOrder === 'az'
      ? [...filtered].sort((a, b) => a.title.localeCompare(b.title))
      : filtered;
  }, [activeTab, postQuery, posts, sortOrder, statusFilter]);

  const visibleTemplates = useMemo(() => {
    const q = templateQuery.trim().toLowerCase();
    return CONTENTPRO_TEMPLATES.filter((tpl) => {
      const catOk = templateCategory === 'All' || tpl.category === templateCategory;
      const qOk = !q || tpl.name.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [templateCategory, templateQuery]);

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleUseTemplate = () => {
    const tpl =
      CONTENTPRO_TEMPLATES.find((t) => t.id === selectedTemplateId) ??
      CONTENTPRO_TEMPLATES[0];
    const newPost: ContentPostItem = {
      id: `p-${Date.now()}`,
      title: `${tpl.name} Draft`,
      updatedAgo: 'Updated: just now',
      status: 'Draft',
      tone: 'sky',
      accentBar: '#5B4CE6',
      hasImageHero: true,
    };
    setPosts((prev) => [newPost, ...prev]);
    setModalOpen(false);
    notify({
      title: `Template Applied: ${tpl.name}`,
      description: `"${newPost.title}" added to your content workspace.`,
      tone: 'success',
    });
  };

  return (
    <div
      className={`cpro-root${isDark ? ' cpro-root--dark' : ''}`}
      data-testid="contentpro-demo"
    >
      <div className="cpro-shell">
        <ContentProSidebar
          activeNav={activeNav}
          mobileOpen={mobileOpen}
          onSelectNav={setActiveNav}
          onCloseMobile={() => setMobileOpen(false)}
          onBrandClick={() => onNavigate?.('landing', 'home')}
          onUpgrade={() =>
            notify({
              title: 'ContentPro Pro Plan',
              description: 'Unlimited templates, team seats, and scheduled sends.',
              tone: 'info',
            })
          }
          onProfileClick={() =>
            notify({
              title: 'David Okafor · Admin',
              description: 'Workspace Owner · ContentPro Studio',
              tone: 'info',
            })
          }
        />

        <main className="cpro-main">
          <ContentProHeader
            isDark={isDark}
            templateQuery={templateQuery}
            activeTab={activeTab}
            totalPostCount={posts.length + 14}
            onTemplateQueryChange={setTemplateQuery}
            onToggleMode={toggleMode}
            onOpenNotifications={() =>
              notify({
                title: '2 Content Notifications',
                description: 'Holiday Club Update scheduled for 3:00 PM.',
                tone: 'info',
              })
            }
            onOpenMobileMenu={() => setMobileOpen(true)}
            onUpload={() =>
              notify({
                title: 'Upload Assets',
                description: 'Drag & drop HTML, Markdown, or media files to import.',
                tone: 'info',
              })
            }
            onNewPost={() => setModalOpen(true)}
            onSelectTab={setActiveTab}
          />

          <div className="cpro-content-body">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>Posts</div>
                <div style={{ fontSize: 12, color: 'var(--cp-muted)' }}>
                  {posts.length + 14} items are ready to use.
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <label className="cpro-search">
                  <Search size={14} aria-hidden="true" />
                  <input
                    type="search"
                    value={postQuery}
                    onChange={(e) => setPostQuery(e.target.value)}
                    placeholder="Search posts..."
                    aria-label="Search posts"
                  />
                </label>

                <select
                  className="cpro-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'All' | ContentPostStatus)}
                  aria-label="Filter by status"
                >
                  <option value="All">All</option>
                  <option value="Published">Published</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Draft">Draft</option>
                </select>

                <select
                  className="cpro-select"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value as 'latest' | 'az')}
                  aria-label="Sort posts"
                >
                  <option value="latest">Latest first</option>
                  <option value="az">Title A–Z</option>
                </select>
              </div>
            </div>

            <ContentProPostGrid
              posts={visiblePosts}
              isDark={isDark}
              selectedIds={selectedIds}
              onToggleSelect={handleToggleSelect}
              onInspectPost={(post) =>
                notify({
                  title: post.title,
                  description: `${post.status} · ${post.updatedAgo}`,
                  tone: 'info',
                })
              }
            />

            {modalOpen && (
              <ContentProTemplateModal
                isDark={isDark}
                templates={visibleTemplates}
                selectedTemplateId={selectedTemplateId}
                activeCategory={templateCategory}
                onSelectCategory={setTemplateCategory}
                onSelectTemplate={setSelectedTemplateId}
                onClose={() => setModalOpen(false)}
                onUseTemplate={handleUseTemplate}
              />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
