import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Badge } from '../../components/primitives';
import type {
  ConcreteWorkspaceShellId,
  WorkspaceShellPreset,
} from '../../core/contracts/ThemeContract';
import {
  filterWorkspaceShellCatalog,
  normalizeConcreteShellId,
} from '../../core/tokens/workspaceShellPresets';
import { useOptionalTheme } from '../../providers/ThemeProvider';
import { ShellMiniThumbnail } from './ShellMiniThumbnail';

export const WorkspaceShellGallery: React.FC<{
  value: WorkspaceShellPreset | undefined;
  onChange: (next: WorkspaceShellPreset) => void;
  defaultRoleShell?: ConcreteWorkspaceShellId;
  /** Optional per-gallery shell allowlist; falls back to `ThemeProvider`'s `availableShells`. */
  availableShells?: ReadonlyArray<ConcreteWorkspaceShellId>;
  compact?: boolean;
  hideHeader?: boolean;
}> = ({ value = 'auto', onChange, defaultRoleShell = 'enterprisegl', availableShells, compact = false, hideHeader = false }) => {
  const themeCtx = useOptionalTheme();
  const visibleCatalog = filterWorkspaceShellCatalog(availableShells ?? themeCtx?.availableShells);
  const isAuto = !value || value === 'auto';
  const effectiveConcrete = normalizeConcreteShellId(value, defaultRoleShell);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const hasCenteredOnMountRef = useRef(false);
  const dragStateRef = useRef<{ active: boolean; pointerId: number; startX: number; startScrollLeft: number; moved: boolean }>({
    active: false, pointerId: -1, startX: 0, startScrollLeft: 0, moved: false,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const centerCard = useCallback((cardEl: HTMLElement | null | undefined, behavior: ScrollBehavior = 'smooth') => {
    const track = trackRef.current;
    if (!track || !cardEl || track.scrollWidth <= track.clientWidth + 2) return;
    const targetLeft = cardEl.offsetLeft - (track.clientWidth - cardEl.offsetWidth) / 2;
    const maxLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    const clamped = Math.max(0, Math.min(maxLeft, targetLeft));
    if (typeof track.scrollTo === 'function') {
      track.scrollTo({ left: clamped, behavior });
    } else {
      track.scrollLeft = clamped;
    }
  }, []);

  useEffect(() => {
    const activeEl = cardRefs.current.get(effectiveConcrete);
    if (!activeEl) return;
    const behavior: ScrollBehavior = hasCenteredOnMountRef.current ? 'smooth' : 'auto';
    hasCenteredOnMountRef.current = true;
    centerCard(activeEl, behavior);
  }, [effectiveConcrete, centerCard]);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    const el = trackRef.current;
    let ro: ResizeObserver | undefined;
    if (el && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateScrollButtons);
      ro.observe(el);
    }
    return () => {
      window.removeEventListener('resize', updateScrollButtons);
      ro?.disconnect();
    };
  }, [updateScrollButtons]);

  const cardWidth = compact ? 176 : 216;
  const cardGap = compact ? 8 : 10;

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (cardWidth + cardGap), behavior: 'smooth' });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const el = trackRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId || !el) return;
    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > 5) drag.moved = true;
    if (drag.moved) {
      el.scrollLeft = drag.startScrollLeft - dx;
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    drag.active = false;
    drag.pointerId = -1;
    setIsDragging(false);
    if (drag.moved) {
      window.setTimeout(() => { dragStateRef.current.moved = false; }, 60);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth + 2) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  };

  const hasScrollOverflow = canScrollLeft || canScrollRight;

  const navButtonStyle = (enabled: boolean): React.CSSProperties => ({
    width: 28,
    height: 28,
    borderRadius: 999,
    border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.35))',
    background: 'var(--uxu-bg-elevated, var(--surface, #ffffff))',
    color: 'var(--uxu-text-primary, var(--text))',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: enabled ? 'pointer' : 'default',
    opacity: enabled ? 1 : 0.4,
    flexShrink: 0,
    boxShadow: enabled ? '0 2px 6px rgba(0,0,0,0.10)' : 'none',
    transition: 'opacity 0.14s ease, border-color 0.14s ease',
  });

  const navControls = hasScrollOverflow ? (
    <div
      data-testid="uxigl-shell-gallery-nav"
      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}
    >
      <button
        type="button"
        aria-label="Önceki kabuklar"
        disabled={!canScrollLeft}
        onClick={() => scrollByCard(-1)}
        style={navButtonStyle(canScrollLeft)}
      >
        <ChevronLeft size={15} />
      </button>
      <button
        type="button"
        aria-label="Sonraki kabuklar"
        disabled={!canScrollRight}
        onClick={() => scrollByCard(1)}
        style={navButtonStyle(canScrollRight)}
      >
        <ChevronRight size={15} />
      </button>
    </div>
  ) : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {!hideHeader ? (
        <div
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 8, flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.75rem', color: 'var(--uxu-text-secondary, var(--text-secondary))', lineHeight: 1.4, flex: '1 1 220px' }}>
            Yetkili olduğunuz menüler sabit kalır; tüm uygulama seçtiğiniz <strong>uxiGL</strong> kabuğuna giydirilir.
          </span>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0, marginLeft: 'auto' }}>
            <button
              type="button"
              data-testid="uxigl-shell-card-auto"
              aria-pressed={isAuto}
              onClick={() => onChange('auto')}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '4px 10px', borderRadius: 999,
                border: isAuto ? '1.5px solid var(--uxu-primary)' : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.28))',
                background: isAuto ? 'var(--uxu-primary-container, rgba(59,130,246,0.16))' : 'var(--uxu-surface-tonal, rgba(148,163,184,0.12))',
                color: isAuto ? 'var(--uxu-primary)' : 'var(--uxu-text-secondary, var(--text-secondary))',
                fontSize: 11.5, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >
              <Sparkles size={12} aria-hidden="true" />
              <span>Rol Varsayılanı ({defaultRoleShell.toUpperCase()})</span>
            </button>
            {navControls}
          </div>
        </div>
      ) : hasScrollOverflow ? (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          {navControls}
        </div>
      ) : null}

      <div style={{ position: 'relative' }}>
        <div
          ref={trackRef}
          data-testid="uxigl-shell-gallery-track"
          onScroll={updateScrollButtons}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          onWheel={handleWheel}
          style={{
            display: 'flex',
            flexWrap: 'nowrap',
            gap: cardGap,
            overflowX: 'auto',
            scrollSnapType: isDragging ? 'none' : 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            touchAction: 'pan-x',
            userSelect: isDragging ? 'none' : undefined,
            cursor: hasScrollOverflow ? (isDragging ? 'grabbing' : 'grab') : undefined,
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            paddingBottom: 4,
          }}
        >
          {visibleCatalog.map((item) => {
            const isSelected = !isAuto && effectiveConcrete === item.id;
            const isEffectiveViaAuto = isAuto && effectiveConcrete === item.id;
            const isActive = isSelected || isEffectiveViaAuto;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  if (node) cardRefs.current.set(item.id, node);
                  else cardRefs.current.delete(item.id);
                }}
                type="button"
                data-testid={`uxigl-shell-card-${item.id}`}
                aria-pressed={isActive}
                onClick={(e) => {
                  if (dragStateRef.current.moved) return;
                  centerCard(e.currentTarget, 'smooth');
                  onChange(item.id);
                }}
                style={{
                  position: 'relative', display: 'flex', flexDirection: 'column',
                  flex: `0 0 ${cardWidth}px`, scrollSnapAlign: 'center',
                  minWidth: 0, overflow: 'hidden',
                  gap: compact ? 6 : 7, padding: compact ? 8 : 9, borderRadius: compact ? 10 : 12,
                  border: isActive ? '2px solid var(--uxu-primary)' : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                  background:
                    isActive
                      ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                      : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                  color: 'var(--uxu-text-primary, var(--text))', textAlign: 'left', cursor: 'pointer',
                  transition: 'border-color 0.14s ease, transform 0.12s ease, box-shadow 0.14s ease',
                }}
              >
                <ShellMiniThumbnail id={item.id} compact={compact} />

                <div style={{ display: 'flex', flexWrap: 'nowrap', alignItems: 'center', justifyContent: 'space-between', gap: 5, minWidth: 0 }}>
                  <strong style={{ fontSize: compact ? 11 : 11.5, fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
                    {item.name}
                  </strong>
                  <span style={{ flexShrink: 0, display: 'inline-flex' }}>
                    <Badge size="xs" variant="tonal" tone={isActive ? 'primary' : 'neutral'}>
                      {item.badge}
                    </Badge>
                  </span>
                </div>

                {!compact && (
                  <span
                    style={{
                      fontSize: 10.5, color: 'var(--uxu-text-secondary, var(--text-secondary))', lineHeight: 1.32,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
                    }}
                  >
                    {item.shortDesc}
                  </span>
                )}

                {isActive && (
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute', top: compact ? 10 : 12, right: compact ? 10 : 12, width: 16, height: 16,
                      borderRadius: 999, background: 'var(--uxu-primary)', color: 'var(--uxu-on-primary)',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                    }}
                  >
                    <Check size={10} strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
