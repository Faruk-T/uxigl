import React from 'react';
import {
  ArrowRight,
  AppWindow,
  BellRing,
  CalendarDays,
  CheckSquare,
  Columns3,
  FolderOpen,
  Layers,
  LayoutTemplate,
  Loader,
  MessageSquare,
  MousePointerClick,
  PanelLeft,
  PanelTop,
  SlidersHorizontal,
  Square,
  Table2,
  Tag,
  TextCursorInput,
  ToggleRight,
} from 'lucide-react';
import { Button } from '../../../components/primitives';
import { Card } from '../../../components/composites';
import { RouteService } from '../../../core/services/RouteService';
import { COMPONENT_CATALOG } from '../../catalog/componentCatalog';
import type { DocChapterMeta, DocsTopicId } from '../types';

const COMPONENT_ICON_MAP: Record<string, React.ReactNode> = {
  button: <MousePointerClick size={22} />,
  input: <TextCursorInput size={22} />,
  switch: <ToggleRight size={22} />,
  checkbox: <CheckSquare size={22} />,
  slider: <SlidersHorizontal size={22} />,
  card: <Square size={22} />,
  'segmented-control': <Columns3 size={22} />,
  'tabs-accordion': <PanelTop size={22} />,
  sidebar: <PanelLeft size={22} />,
  'page-templates': <LayoutTemplate size={22} />,
  'modal-command': <AppWindow size={22} />,
  'chips-badges': <Tag size={22} />,
  'progress-avatar': <Loader size={22} />,
  'datatable-sheetgl': <Table2 size={22} />,
  filemangl: <FolderOpen size={22} />,
  calendar: <CalendarDays size={22} />,
  messenger: <MessageSquare size={22} />,
};

function getComponentIcon(id: string, category: string): React.ReactNode {
  if (COMPONENT_ICON_MAP[id]) return COMPONENT_ICON_MAP[id];
  if (category === 'inputs') return <SlidersHorizontal size={22} />;
  if (category === 'feedback') return <BellRing size={22} />;
  return <Layers size={22} />;
}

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
            {COMPONENT_CATALOG.map((comp) => {
              const compHref = RouteService.buildComponentPath(comp.id);
              return (
                <a
                  key={comp.id}
                  href={compHref}
                  title={compHref}
                  className="uxu-comp-dir-card"
                  onClick={(e) => {
                    if (RouteService.isModifiedClick(e)) return;
                    e.preventDefault();
                    onSelectComponent?.(comp.id);
                  }}
                >
                  <div className="uxu-comp-dir-card__top">
                    <div className="uxu-comp-dir-card__title-wrap">
                      <span className="uxu-comp-dir-card__icon" aria-hidden="true">
                        {getComponentIcon(comp.id, comp.category)}
                      </span>
                      <strong>{isTR ? comp.turkishTitle : comp.name}</strong>
                    </div>
                    <ArrowRight size={14} className="uxu-comp-dir-card__arrow" />
                  </div>
                  {isTR && comp.turkishTitle !== comp.name && (
                    <span className="uxu-comp-dir-card__tr">{comp.name}</span>
                  )}
                  <p className="uxu-comp-dir-card__desc">{comp.summary}</p>
                  <div className="uxu-comp-dir-card__footer">
                    <span className="uxu-comp-dir-card__cat">{comp.category}</span>
                    <span className="uxu-comp-dir-card__stats">
                      {comp.propsTable.length} Prop • {comp.examples.length}{' '}
                      {isTR ? 'Örnek' : 'Examples'}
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
