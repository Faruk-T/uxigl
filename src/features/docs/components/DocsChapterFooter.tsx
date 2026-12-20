import React from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import { Button } from '../../../components/primitives';
import { Card } from '../../../components/composites';
import { RouteService } from '../../../core/services/RouteService';
import { buildDocsChapters } from '../data/docsChapters';
import type { DocChapterMeta, DocsTopicId } from '../types';

export interface DocsChapterFooterProps {
  prevChapter: DocChapterMeta | null;
  nextChapter: DocChapterMeta | null;
  isTR: boolean;
  onTopicSelect: (topic: DocsTopicId) => void;
  onSelectComponent?: (componentId: string) => void;
}

export const DocsChapterFooter: React.FC<DocsChapterFooterProps> = ({
  prevChapter,
  nextChapter,
  isTR,
  onTopicSelect,
  onSelectComponent,
}) => {
  return (
    <>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 12,
          paddingTop: 16,
          borderTop: '1px solid var(--uxu-border-subtle)',
        }}
      >
        {prevChapter ? (
          <Button
            variant="tonal"
            onClick={() => onTopicSelect(prevChapter.id)}
          >
            ← {isTR ? prevChapter.titleTr : prevChapter.titleEn}
          </Button>
        ) : (
          <div />
        )}

        {nextChapter && (
          <Button
            variant="filled"
            onClick={() => onTopicSelect(nextChapter.id)}
          >
            {isTR ? nextChapter.titleTr : nextChapter.titleEn} →
          </Button>
        )}
      </div>

      <div id="doc-sec-all-catalog">
        <Card
          variant="glass"
          padding="md"
          eyebrow={
            isTR
              ? 'BİLEŞEN KATALOĞU & PLAYGROUND DİZİNİ'
              : 'COMPONENT CATALOG & PLAYGROUND DIRECTORY'
          }
          title={
            isTR
              ? 'Bileşen Laboratuvarına (Playground) Hızlı Geçiş'
              : 'Quick Jump to Component Playground'
          }
          subtitle={
            isTR
              ? 'Herhangi bir bileşene tıklayarak tam ekran canlı Prop Denetçisi ve Playground sayfasını açın.'
              : 'Click any component to open its full-screen interactive Prop Inspector and Playground.'
          }
          headerIcon={<Layers size={19} />}
        >
          <div className="uxu-comp-directory-grid">
            {buildDocsChapters(() => {}).map((chapter) => {
              const chapterHref = RouteService.buildPath('docs', chapter.id);
              return (
                <a
                  key={chapter.id}
                  href={chapterHref}
                  title={chapterHref}
                  className="uxu-comp-dir-card"
                  onClick={(e) => {
                    if (RouteService.isModifiedClick(e)) return;
                    e.preventDefault();
                    onTopicSelect(chapter.id);
                  }}
                >
                  <div className="uxu-comp-dir-card__top">
                    <div className="uxu-comp-dir-card__title-wrap">
                      <span
                        className="uxu-comp-dir-card__icon"
                        style={{ transform: 'scale(1.05)' }}
                        aria-hidden="true"
                      >
                        <span style={{ display: 'inline-flex', transform: 'scale(1.35)' }}>
                          {chapter.icon}
                        </span>
                      </span>
                      <strong>{isTR ? chapter.titleTr : chapter.titleEn}</strong>
                    </div>
                    <ArrowRight size={14} className="uxu-comp-dir-card__arrow" />
                  </div>
                  <p className="uxu-comp-dir-card__desc">
                    {isTR ? chapter.subtitleTr : chapter.subtitleEn}
                  </p>
                  <div className="uxu-comp-dir-card__footer">
                    <span className="uxu-comp-dir-card__cat">
                      {chapter.subItems.length} {isTR ? 'Alt Başlık' : 'Sections'}
                    </span>
                    <span className="uxu-comp-dir-card__stats">
                      {isTR ? 'Bölüme Git' : 'Open Chapter'}
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </Card>
      </div>
    </>
  );
};
