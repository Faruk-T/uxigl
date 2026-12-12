import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Badge } from '../../components/primitives';
import type {
  ConcreteWorkspaceShellId,
  WorkspaceShellPreset,
} from '../../core/contracts/ThemeContract';
import {
  normalizeConcreteShellId,
  WORKSPACE_SHELL_CATALOG,
} from '../../core/tokens/workspaceShellPresets';
import { ShellMiniThumbnail } from './ShellMiniThumbnail';

export const WorkspaceShellGallery: React.FC<{
  value: WorkspaceShellPreset | undefined;
  onChange: (next: WorkspaceShellPreset) => void;
  defaultRoleShell?: ConcreteWorkspaceShellId;
  compact?: boolean;
  hideHeader?: boolean;
}> = ({ value = 'auto', onChange, defaultRoleShell = 'enterprisegl', compact = false, hideHeader = false }) => {
  const isAuto = !value || value === 'auto';
  const effectiveConcrete = normalizeConcreteShellId(value, defaultRoleShell);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [updateScrollButtons]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 297, behavior: 'smooth' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {!hideHeader && (
        <div
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            gap: 8, flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: '0.75rem', color: 'var(--uxu-text-secondary, var(--text-secondary))', lineHeight: 1.4 }}>
            Yetkili olduğunuz menüler sabit kalır; tüm uygulama seçtiğiniz <strong>uxiGL</strong> kabuğuna giydirilir.
          </span>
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
              fontSize: 11.5, fontWeight: 700, cursor: 'pointer',
            }}
          >
            <Sparkles size={12} aria-hidden="true" />
            <span>Rol Varsayılanı ({defaultRoleShell.toUpperCase()})</span>
          </button>
        </div>
      )}

      <div style={{ position: 'relative' }}>
        {canScrollLeft && (
          <button
            type="button"
            aria-label="Önceki kabuklar"
            onClick={() => scrollByCard(-1)}
            style={{
              position: 'absolute',
              left: 6,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              width: 30,
              height: 30,
              borderRadius: 999,
              border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.35))',
              background: 'var(--uxu-bg-elevated, var(--surface, #ffffff))',
              color: 'var(--uxu-text-primary, var(--text))',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.14)',
            }}
          >
            <ChevronLeft size={16} />
          </button>
        )}

        <div
          ref={trackRef}
          onScroll={updateScrollButtons}
          style={{
            display: 'flex',
            flexWrap: 'nowrap',
            gap: 12,
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            paddingBottom: 4,
          }}
        >
          {WORKSPACE_SHELL_CATALOG.map((item) => {
            const isSelected = !isAuto && effectiveConcrete === item.id;
            const isEffectiveViaAuto = isAuto && effectiveConcrete === item.id;
            const isActive = isSelected || isEffectiveViaAuto;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`uxigl-shell-card-${item.id}`}
                aria-pressed={isActive}
                onClick={() => onChange(item.id)}
                style={{
                  position: 'relative', display: 'flex', flexDirection: 'column',
                  flex: '0 0 285px', scrollSnapAlign: 'start',
                  minWidth: 0, overflow: 'hidden',
                  gap: 8, padding: 11, borderRadius: 12,
                  border: isActive ? '2px solid var(--uxu-primary)' : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                  background:
                    isActive
                      ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                      : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                  color: 'var(--uxu-text-primary, var(--text))', textAlign: 'left', cursor: 'pointer',
                  transition: 'border-color 0.14s ease, transform 0.12s ease, box-shadow 0.14s ease',
                }}
              >
              <ShellMiniThumbnail id={item.id} />

              <div style={{ display: 'flex', flexWrap: 'nowrap', alignItems: 'center', justifyContent: 'space-between', gap: 4, minWidth: 0 }}>
                <strong style={{ fontSize: 12, fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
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
                    fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.35,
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
                    position: 'absolute', top: 13, right: 13, width: 18, height: 18,
                    borderRadius: 999, background: 'var(--uxu-primary)', color: 'var(--uxu-on-primary)',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.25)',
                  }}
                >
                  <Check size={11} strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
        </div>

        {canScrollRight && (
          <button
            type="button"
            aria-label="Sonraki kabuklar"
            onClick={() => scrollByCard(1)}
            style={{
              position: 'absolute',
              right: 6,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 2,
              width: 30,
              height: 30,
              borderRadius: 999,
              border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.35))',
              background: 'var(--uxu-bg-elevated, var(--surface, #ffffff))',
              color: 'var(--uxu-text-primary, var(--text))',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(0,0,0,0.14)',
            }}
          >
            <ChevronRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};
