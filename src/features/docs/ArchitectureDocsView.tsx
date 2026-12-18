import React, { useMemo, useState } from 'react';
import { Card, SegmentedControl } from '../../components/composites';
import { Badge } from '../../components/primitives';
import type { PageTemplateId } from '../showcase/PageTemplatesShowcaseView';
import { DocsChapterFooter } from './components/DocsChapterFooter';
import { DocsSidebarNav } from './components/DocsSidebarNav';
import { buildDocsChapters } from './data/docsChapters';
import { DocsI18nProvider, useDocsI18n, type DocsLocale } from './i18n';
import { useDocsSeo } from './seo';
import {
  ComponentDocCard,
  DATA_FEEDBACK_WEBGL_GUIDES,
  FORM_CONTROL_GUIDES,
  SURFACE_NAVIGATION_GUIDES,
} from './docsComponentGuides';
import { CliShortcutsSection } from './sections/CliShortcutsSection';
import { GettingStartedSection } from './sections/GettingStartedSection';
import { LayoutShellSection } from './sections/LayoutShellSection';
import { OSGLWorkspaceSection } from './sections/OSGLWorkspaceSection';
import { PageTemplatesSection } from './sections/PageTemplatesSection';
import { ThemingDesignTypesSection } from './sections/ThemingDesignTypesSection';
import { ThemingTokensFontsSection } from './sections/ThemingTokensFontsSection';
import type {
  ArchitectureDocsViewProps,
  DocSubNavItem,
  DocsTopicId,
} from './types';

export type { ArchitectureDocsViewProps, DocsTopicId } from './types';

const PORTAL_LAYOUT_STYLE: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'minmax(260px, 295px) minmax(0, 1fr)',
  gap: 20,
  alignItems: 'start',
};

const CHAPTER_ACTION_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
};

const DEFAULT_EXPANDED_CHAPTERS: Record<string, boolean> = {
  'getting-started': true,
  'form-controls': true,
  'surfaces-navigation': true,
  'data-feedback-webgl': true,
  'page-templates': true,
  'theming-tokens': true,
  'osgl-workspace': true,
};

interface DocsTopicContentProps {
  currentTopic: DocsTopicId;
  isTR: boolean;
  docsPageTemplate: PageTemplateId;
  onTemplateChange: (template: PageTemplateId) => void;
  onSelectComponent?: (componentId: string) => void;
  onOpenCommandPalette?: () => void;
}

const GUIDE_LIST_BY_TOPIC = {
  'form-controls': FORM_CONTROL_GUIDES,
  'surfaces-navigation': SURFACE_NAVIGATION_GUIDES,
  'data-feedback-webgl': DATA_FEEDBACK_WEBGL_GUIDES,
} as const;

const DocsTopicContent: React.FC<DocsTopicContentProps> = ({
  currentTopic,
  isTR,
  docsPageTemplate,
  onTemplateChange,
  onSelectComponent,
  onOpenCommandPalette,
}) => {
  if (currentTopic in GUIDE_LIST_BY_TOPIC) {
    const guides =
      GUIDE_LIST_BY_TOPIC[currentTopic as keyof typeof GUIDE_LIST_BY_TOPIC];
    return (
      <div className="uxu-stack-md">
        {guides.map((guide) => (
          <ComponentDocCard
            key={guide.id}
            guide={guide}
            isTR={isTR}
            onOpenPlayground={onSelectComponent}
          />
        ))}
      </div>
    );
  }

  switch (currentTopic) {
    case 'getting-started':
      return <GettingStartedSection isTR={isTR} />;
    case 'layout-shell':
      return <LayoutShellSection isTR={isTR} />;
    case 'page-templates':
      return (
        <PageTemplatesSection
          isTR={isTR}
          activeTemplate={docsPageTemplate}
          onTemplateChange={onTemplateChange}
        />
      );
    case 'theming-tokens':
      return (
        <div className="uxu-stack-md">
          <ThemingDesignTypesSection isTR={isTR} />
          <ThemingTokensFontsSection isTR={isTR} />
        </div>
      );
    case 'cli-shortcuts':
      return (
        <CliShortcutsSection
          isTR={isTR}
          onOpenCommandPalette={onOpenCommandPalette}
        />
      );
    case 'osgl-workspace':
      return <OSGLWorkspaceSection isTR={isTR} />;
  }
};

const ArchitectureDocsViewContent: React.FC<ArchitectureDocsViewProps> = ({
  activeTopic,
  onTopicChange,
  onSelectComponent,
  onOpenCommandPalette,
}) => {
  const { locale, isTR, setLocale, t } = useDocsI18n();
  const [internalTopic, setInternalTopic] = useState<DocsTopicId>('getting-started');
  const currentTopic: DocsTopicId = activeTopic ?? internalTopic;
  useDocsSeo(currentTopic, locale);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubId, setActiveSubId] = useState('');
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(DEFAULT_EXPANDED_CHAPTERS);
  const [docsPageTemplate, setDocsPageTemplate] = useState<PageTemplateId>('page-login');
  const chapters = useMemo(() => buildDocsChapters(setDocsPageTemplate), []);

  const visibleChapters = useMemo(() => {
    if (!searchQuery.trim()) return chapters;
    const q = searchQuery.toLowerCase();
    return chapters.filter(
      (ch) =>
        ch.titleTr.toLowerCase().includes(q) ||
        ch.titleEn.toLowerCase().includes(q) ||
        ch.subtitleTr.toLowerCase().includes(q) ||
        ch.subtitleEn.toLowerCase().includes(q) ||
        ch.subItems.some(
          (sub) =>
            sub.labelTr.toLowerCase().includes(q) ||
            sub.labelEn.toLowerCase().includes(q)
        )
    );
  }, [chapters, searchQuery]);

  const activeChapter =
    chapters.find((c) => c.id === currentTopic) ?? chapters[0];
  const currentIdx = chapters.findIndex((c) => c.id === activeChapter.id);
  const prevChapter = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const nextChapter =
    currentIdx < chapters.length - 1 ? chapters[currentIdx + 1] : null;

  const handleTopicSelect = (topic: DocsTopicId) => {
    setInternalTopic(topic);
    setActiveSubId('');
    setExpandedChapters((prev) => ({ ...prev, [topic]: true }));
    onTopicChange?.(topic);
  };

  const handleSubItemClick = (chapterId: DocsTopicId, sub: DocSubNavItem) => {
    if (currentTopic !== chapterId) {
      handleTopicSelect(chapterId);
    }
    setActiveSubId(sub.id);
    setExpandedChapters((prev) => ({ ...prev, [chapterId]: true }));
    sub.onSelect?.();
    window.setTimeout(() => {
      const el =
        document.getElementById(sub.id) ??
        (chapterId === 'page-templates'
          ? document.getElementById('doc-tpl-stage')
          : null);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const langOptions = useMemo(
    () => [
      { value: 'tr' as const, label: t('lang.trLabel') },
      { value: 'en' as const, label: t('lang.enLabel') },
    ],
    [t]
  );

  return (
    <div className="uxu-docs-view">
      <div style={PORTAL_LAYOUT_STYLE} className="uxu-docs-portal-layout">
        <DocsSidebarNav
          visibleChapters={visibleChapters}
          currentTopic={currentTopic}
          activeSubId={activeSubId}
          expandedChapters={expandedChapters}
          searchQuery={searchQuery}
          isTR={isTR}
          onSearchChange={setSearchQuery}
          onTopicSelect={handleTopicSelect}
          onToggleExpand={(id) =>
            setExpandedChapters((prev) => ({ ...prev, [id]: !prev[id] }))
          }
          onSubItemClick={handleSubItemClick}
        />

        <div className="uxu-stack-md" style={{ minWidth: 0 }}>
          <Card
            variant="tonal"
            padding="md"
            eyebrow={isTR ? activeChapter.badgeTr : activeChapter.badgeEn}
            title={isTR ? activeChapter.titleTr : activeChapter.titleEn}
            subtitle={isTR ? activeChapter.subtitleTr : activeChapter.subtitleEn}
            headerIcon={activeChapter.icon}
            headerAction={
              <div style={CHAPTER_ACTION_ROW_STYLE}>
                <SegmentedControl<DocsLocale>
                  size="sm"
                  aria-label={t('lang.switcherAriaLabel')}
                  value={locale}
                  onChange={setLocale}
                  options={langOptions}
                />
                <Badge tone="primary" size="sm">
                  {activeChapter.step} / {chapters.length}
                </Badge>
              </div>
            }
          >
            {null}
          </Card>

          <DocsTopicContent
            currentTopic={currentTopic}
            isTR={isTR}
            docsPageTemplate={docsPageTemplate}
            onTemplateChange={setDocsPageTemplate}
            onSelectComponent={onSelectComponent}
            onOpenCommandPalette={onOpenCommandPalette}
          />

          <DocsChapterFooter
            prevChapter={prevChapter}
            nextChapter={nextChapter}
            isTR={isTR}
            onTopicSelect={handleTopicSelect}
            onSelectComponent={onSelectComponent}
          />
        </div>
      </div>
    </div>
  );
};

export const ArchitectureDocsView: React.FC<ArchitectureDocsViewProps> = (props) => (
  <DocsI18nProvider>
    <ArchitectureDocsViewContent {...props} />
  </DocsI18nProvider>
);
