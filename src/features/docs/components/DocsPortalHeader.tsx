import React from 'react';
import { BookOpen } from 'lucide-react';
import { Badge } from '../../../components/primitives';
import { Card, SegmentedControl } from '../../../components/composites';
import { RouteService } from '../../../core/services/RouteService';
import { useDocsI18n, type DocsLocale } from '../i18n';
import type { DocChapterMeta, DocsTopicId } from '../types';

export interface DocsPortalHeaderProps {
  chapters: DocChapterMeta[];
  currentTopic: DocsTopicId;
  lang?: DocsLocale;
  onLangChange?: (lang: DocsLocale) => void;
  onTopicSelect: (topic: DocsTopicId) => void;
}

const ACTION_ROW_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
};

const CHAPTER_NAV_STYLE: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: 6,
};

const BASE_CHAPTER_LINK_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  padding: '7px 12px',
  borderRadius: 'var(--uxu-radius-md)',
  fontSize: '0.78rem',
  textDecoration: 'none',
  transition: 'all 140ms ease',
};

const ACTIVE_CHAPTER_LINK_STYLE: React.CSSProperties = {
  ...BASE_CHAPTER_LINK_STYLE,
  border: '1.5px solid var(--uxu-primary)',
  background: 'var(--uxu-primary-container)',
  color: 'var(--uxu-primary)',
  fontWeight: 700,
};

const IDLE_CHAPTER_LINK_STYLE: React.CSSProperties = {
  ...BASE_CHAPTER_LINK_STYLE,
  border: '1px solid var(--uxu-border-subtle)',
  background: 'var(--uxu-surface-tonal)',
  color: 'var(--uxu-text-primary)',
  fontWeight: 600,
};

export const DocsPortalHeader: React.FC<DocsPortalHeaderProps> = ({
  chapters,
  currentTopic,
  lang,
  onLangChange,
  onTopicSelect,
}) => {
  const { locale, setLocale, t } = useDocsI18n();
  const activeLocale = lang ?? locale;
  const handleLangChange = onLangChange ?? setLocale;
  const isTR = activeLocale === 'tr';

  return (
    <Card
      variant="glass"
      padding="md"
      eyebrow={t('portal.eyebrow')}
      title={t('portal.title')}
      subtitle={t('portal.subtitle')}
      headerIcon={<BookOpen size={20} aria-hidden="true" />}
      headerAction={
        <div style={ACTION_ROW_STYLE}>
          <SegmentedControl<DocsLocale>
            size="sm"
            aria-label={t('lang.switcherAriaLabel')}
            value={activeLocale}
            onChange={handleLangChange}
            options={[
              { value: 'tr', label: t('lang.trLabel') },
              { value: 'en', label: t('lang.enLabel') },
            ]}
          />
          <Badge tone="primary" variant="tonal" pulse size="sm">
            v{__UXIGL_VERSION__}
          </Badge>
        </div>
      }
    >
      <nav aria-label={t('nav.chaptersAriaLabel')} style={CHAPTER_NAV_STYLE}>
        {chapters.map((ch) => {
          const active = ch.id === currentTopic;
          const label = isTR ? ch.titleTr.split(' (')[0] : ch.titleEn.split(' (')[0];
          return (
            <a
              key={ch.id}
              href={`/docs/${ch.id}?lang=${activeLocale}`}
              aria-current={active ? 'page' : undefined}
              onClick={(e) => {
                if (RouteService.isModifiedClick(e)) return;
                e.preventDefault();
                onTopicSelect(ch.id);
              }}
              style={active ? ACTIVE_CHAPTER_LINK_STYLE : IDLE_CHAPTER_LINK_STYLE}
            >
              {ch.icon}
              <span>{label}</span>
            </a>
          );
        })}
      </nav>
    </Card>
  );
};
