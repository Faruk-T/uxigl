import React from 'react';
import { Button } from '../../../components/primitives';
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
}) => {
  return (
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
  );
};
