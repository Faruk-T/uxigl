import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { GripHorizontal, Trash2 } from 'lucide-react';
import { useKeyboardShortcut } from '../../../hooks/useKeyboardShortcut';
import { useBackStackEntry } from '../../../hooks/useBackStackEntry';
import { Button } from '../../primitives/Button/Button';
import { Input } from '../../primitives/Input/Input';
import { Textarea } from '../../primitives/Textarea/Textarea';
import { OverlayCloseButton } from '../OverlayCloseButton/OverlayCloseButton';
import {
  clampPopoverPosition,
  computeTaskPopoverPosition,
  type KanbanPopoverRect,
} from './kanbanUtils';
import type { KanbanColumn, KanbanPriority, KanbanTagTone, KanbanTask } from './types';

/**
 * Props contract for {@link KanbanTaskModal}.
 */
export interface KanbanTaskModalProps {
  open: boolean;
  locale: 'tr' | 'en';
  columns: KanbanColumn[];
  initialDraft: Partial<KanbanTask>;
  editingTaskId: string | null;
  anchorRect?: KanbanPopoverRect | null;
  onClose: () => void;
  onSave: (payload: Omit<KanbanTask, 'id'>, editingId?: string | null) => void;
  onDelete?: (id: string) => void;
}

const DEFAULT_POPOVER_WIDTH = 440;
const DEFAULT_POPOVER_HEIGHT = 490;

/**
 * Backdrop-less, smart-positioned, draggable popover dialog for creating,
 * editing, and deleting a {@link KanbanTask}. Places itself on the left or
 * right side of the anchor card depending on available viewport space.
 */
export const KanbanTaskModal: React.FC<KanbanTaskModalProps> = ({
  open,
  locale,
  columns,
  initialDraft,
  editingTaskId,
  anchorRect = null,
  onClose,
  onSave,
  onDelete,
}) => {
  const isTR = locale === 'tr';
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originLeft: number;
    originTop: number;
  } | null>(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tag, setTag] = useState('Feature');
  const [tagTone, setTagTone] = useState<KanbanTagTone>('primary');
  const [priority, setPriority] = useState<KanbanPriority>('medium');
  const [assignee, setAssignee] = useState('Ümit Uz');
  const [column, setColumn] = useState<string>(columns[0]?.id ?? 'backlog');
  const [dueDate, setDueDate] = useState('');
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
    side: 'left' | 'right' | 'center';
  }>({ left: 16, top: 16, side: 'center' });

  useKeyboardShortcut('Escape', onClose, { enabled: open });
  useBackStackEntry({
    id: editingTaskId ? `kanban-task-${editingTaskId}` : 'kanban-task-new',
    active: open,
    enabled: true,
    onBack: onClose,
  });

  useEffect(() => {
    if (!open) return;
    setTitle(initialDraft.title ?? '');
    setDescription(initialDraft.description ?? '');
    setTag(initialDraft.tag ?? 'Feature');
    setTagTone(initialDraft.tagTone ?? 'primary');
    setPriority(initialDraft.priority ?? 'medium');
    setAssignee(initialDraft.assignee ?? 'Ümit Uz');
    setColumn(initialDraft.column ?? columns[0]?.id ?? 'backlog');
    setDueDate(initialDraft.dueDate ?? (isTR ? 'Bu Hafta' : 'This Week'));
    setProgress(initialDraft.progress ?? 0);
  }, [open, initialDraft, columns, isTR]);

  const recalcPosition = useCallback(() => {
    if (typeof window === 'undefined') return;
    const rect = panelRef.current?.getBoundingClientRect();
    const width = rect?.width || Math.min(DEFAULT_POPOVER_WIDTH, window.innerWidth - 24);
    const height = rect?.height || Math.min(DEFAULT_POPOVER_HEIGHT, window.innerHeight - 24);
    setPosition(
      computeTaskPopoverPosition(
        anchorRect,
        { width, height },
        { width: window.innerWidth, height: window.innerHeight }
      )
    );
  }, [anchorRect]);

  useLayoutEffect(() => {
    if (!open) return;
    recalcPosition();
  }, [open, editingTaskId, anchorRect, recalcPosition]);

  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (typeof window === 'undefined') return;
      const rect = panelRef.current?.getBoundingClientRect();
      const width = rect?.width || DEFAULT_POPOVER_WIDTH;
      const height = rect?.height || DEFAULT_POPOVER_HEIGHT;
      setPosition((prev) => ({
        ...prev,
        ...clampPopoverPosition(
          prev,
          { width, height },
          { width: window.innerWidth, height: window.innerHeight }
        ),
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open]);

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement)?.closest('button')) return;
    const el = panelRef.current;
    if (!el) return;
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originLeft: position.left,
      originTop: position.top,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleHeaderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId || typeof window === 'undefined') return;
    const rect = panelRef.current?.getBoundingClientRect();
    const width = rect?.width || DEFAULT_POPOVER_WIDTH;
    const height = rect?.height || DEFAULT_POPOVER_HEIGHT;
    const next = clampPopoverPosition(
      {
        left: drag.originLeft + (e.clientX - drag.startX),
        top: drag.originTop + (e.clientY - drag.startY),
      },
      { width, height },
      { width: window.innerWidth, height: window.innerHeight },
      8
    );
    setPosition((prev) => ({ ...prev, ...next }));
  };

  const handleHeaderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;
    dragStateRef.current = null;
    setIsDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave(
      {
        title: title.trim(),
        description: description.trim() || undefined,
        tag: tag.trim() || 'Feature',
        tagTone,
        priority,
        assignee: assignee.trim() || 'Unassigned',
        column,
        dueDate: dueDate.trim() || (isTR ? 'Belirsiz' : 'TBD'),
        progress: Math.max(0, Math.min(100, Number(progress) || 0)),
      },
      editingTaskId
    );
    onClose();
  };

  if (!open) return null;

  const modalTitle = editingTaskId
    ? `${isTR ? 'Görevi Düzenle' : 'Edit Task'} (${editingTaskId})`
    : isTR
      ? 'Yeni Kanban Görevi'
      : 'New Kanban Task';

  const popoverNode = (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      data-placement={position.side}
      className="uxu-modal uxu-modal--md uxu-modal--variant-default uxu-kanban-popover"
      style={{
        position: 'fixed',
        left: position.left,
        top: position.top,
        width: `min(${DEFAULT_POPOVER_WIDTH}px, calc(100vw - 24px))`,
        maxHeight: 'calc(100vh - 24px)',
        overflowY: 'auto',
        zIndex: 9999,
        margin: 0,
        boxShadow:
          '0 20px 50px -12px rgba(15, 23, 42, 0.28), 0 0 0 1px color-mix(in srgb, var(--uxu-primary, #2563eb) 18%, var(--uxu-border-strong))',
      }}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        className="uxu-modal__header"
        title={isTR ? 'Taşımak için sürükleyin' : 'Drag to move'}
        onPointerDown={handleHeaderPointerDown}
        onPointerMove={handleHeaderPointerMove}
        onPointerUp={handleHeaderPointerUp}
        onPointerCancel={handleHeaderPointerUp}
        style={{
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          touchAction: 'none',
          padding: '14px 18px',
        }}
      >
        <div className="uxu-modal__header-left" style={{ gap: 8, minWidth: 0 }}>
          <GripHorizontal
            size={16}
            color="var(--uxu-text-muted)"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          />
          <h2 id={titleId} className="uxu-modal__title" style={{ margin: 0, fontSize: '0.96rem' }}>
            {modalTitle}
          </h2>
        </div>

        <OverlayCloseButton
          onClick={onClose}
          ariaLabel={isTR ? 'Pencereyi kapat' : 'Close dialog'}
        />
      </div>

      <div className="uxu-modal__body" style={{ padding: '16px 18px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <Input
            label={isTR ? 'Görev Başlığı' : 'Task Title'}
            placeholder={isTR ? 'Örn: API Gateway önbellek katmanı' : 'e.g., API Gateway cache layer'}
            value={title}
            onChange={setTitle}
            required
          />

          <Textarea
            label={isTR ? 'Açıklama' : 'Description'}
            placeholder={isTR ? 'Kısa teknik detaylar...' : 'Brief technical details...'}
            value={description}
            onChange={setDescription}
            rows={2}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', fontWeight: 600 }}>
              <span>{isTR ? 'Sütun' : 'Column'}</span>
              <select
                value={column}
                onChange={(e) => setColumn(e.target.value)}
                style={{
                  height: 36,
                  padding: '0 10px',
                  borderRadius: 'var(--uxu-radius-sm)',
                  border: '1px solid var(--uxu-border-subtle)',
                  background: 'var(--uxu-surface-tonal)',
                  color: 'var(--uxu-text-primary)',
                  fontSize: '0.82rem',
                }}
              >
                {columns.map((c) => (
                  <option key={c.id} value={c.id}>
                    {isTR && c.titleTr ? c.titleTr : c.title}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', fontWeight: 600 }}>
              <span>{isTR ? 'Öncelik' : 'Priority'}</span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as KanbanPriority)}
                style={{
                  height: 36,
                  padding: '0 10px',
                  borderRadius: 'var(--uxu-radius-sm)',
                  border: '1px solid var(--uxu-border-subtle)',
                  background: 'var(--uxu-surface-tonal)',
                  color: 'var(--uxu-text-primary)',
                  fontSize: '0.82rem',
                }}
              >
                <option value="high">{isTR ? 'Yüksek' : 'High'}</option>
                <option value="medium">{isTR ? 'Orta' : 'Medium'}</option>
                <option value="low">{isTR ? 'Düşük' : 'Low'}</option>
              </select>
            </label>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Input
              label={isTR ? 'Etiket' : 'Tag'}
              value={tag}
              onChange={setTag}
            />
            <Input
              label={isTR ? 'Sorumlu' : 'Assignee'}
              value={assignee}
              onChange={setAssignee}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <Input
              label={isTR ? 'Termin' : 'Due Date'}
              value={dueDate}
              onChange={setDueDate}
            />
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: '0.76rem', fontWeight: 600 }}>
              <span>{isTR ? `İlerleme (${progress}%)` : `Progress (${progress}%)`}</span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                style={{ marginTop: 8 }}
              />
            </label>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingTop: 8,
              borderTop: '1px solid var(--uxu-border-subtle)',
            }}
          >
            <div>
              {editingTaskId && onDelete && (
                <Button
                  type="button"
                  variant="tonal"
                  size="sm"
                  leadingIcon={<Trash2 size={14} />}
                  style={{ color: 'var(--uxu-danger)' }}
                  onClick={() => {
                    onDelete(editingTaskId);
                    onClose();
                  }}
                >
                  {isTR ? 'Sil' : 'Delete'}
                </Button>
              )}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                {isTR ? 'İptal' : 'Cancel'}
              </Button>
              <Button type="submit" variant="filled" size="sm">
                {editingTaskId ? (isTR ? 'Güncelle' : 'Update') : isTR ? 'Oluştur' : 'Create'}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );

  if (typeof document !== 'undefined' && document.body) {
    return createPortal(popoverNode, document.body);
  }

  return popoverNode;
};
