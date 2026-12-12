import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '../../../components/primitives';
import type { WindowMinimizeAnimation } from '../types';

export interface StudioPreviewOption<T extends string> {
  id: T;
  title: string;
  badge?: string;
  description: string;
  preview: React.ReactNode;
  testId?: string;
}

export function StudioPreviewCarousel<T extends string>({
  options,
  value,
  onChange,
  cardWidth = 228,
  ariaLabelPrev = 'Önceki seçenekler',
  ariaLabelNext = 'Sonraki seçenekler',
}: {
  options: Array<StudioPreviewOption<T>>;
  value: T;
  onChange: (next: T) => void;
  cardWidth?: number;
  ariaLabelPrev?: string;
  ariaLabelNext?: string;
}) {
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
  }, [updateScrollButtons, options.length]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * (cardWidth + 12), behavior: 'smooth' });
  };

  return (
    <div style={{ position: 'relative' }}>
      {canScrollLeft && (
        <button
          type="button"
          aria-label={ariaLabelPrev}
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
        {options.map((item) => {
          const isActive = value === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-testid={item.testId}
              aria-pressed={isActive}
              onClick={() => onChange(item.id)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                flex: `0 0 ${cardWidth}px`,
                scrollSnapAlign: 'start',
                minWidth: 0,
                overflow: 'hidden',
                gap: 8,
                padding: 11,
                borderRadius: 12,
                border: isActive
                  ? '2px solid var(--uxu-primary)'
                  : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                background: isActive
                  ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                  : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                color: 'var(--uxu-text-primary, var(--text))',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'border-color 0.14s ease, transform 0.12s ease, box-shadow 0.14s ease',
              }}
            >
              {item.preview}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'nowrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 6,
                  minWidth: 0,
                }}
              >
                <strong
                  style={{
                    fontSize: 12,
                    fontWeight: 800,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    minWidth: 0,
                  }}
                >
                  {item.title}
                </strong>
                {item.badge && (
                  <span style={{ flexShrink: 0, display: 'inline-flex' }}>
                    <Badge size="xs" variant="tonal" tone={isActive ? 'primary' : 'neutral'}>
                      {item.badge}
                    </Badge>
                  </span>
                )}
              </div>

              <span
                style={{
                  fontSize: 11,
                  color: 'var(--uxu-text-secondary, var(--text-secondary))',
                  lineHeight: 1.35,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                }}
              >
                {item.description}
              </span>

              {isActive && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 13,
                    right: 13,
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    background: 'var(--uxu-primary)',
                    color: 'var(--uxu-on-primary, #ffffff)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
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
          aria-label={ariaLabelNext}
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
  );
}

export function QualityModePreview({ mode }: { mode: 'quality' | 'performance' }) {
  const isQuality = mode === 'quality';
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        height: 76,
        borderRadius: 8,
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(148,163,184,0.22)',
        background: isQuality
          ? 'radial-gradient(circle at 20% 25%, rgba(56,189,248,0.55), transparent 55%), radial-gradient(circle at 80% 75%, rgba(168,85,247,0.5), transparent 55%), linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : 'linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '12px 18px',
          borderRadius: 8,
          background: isQuality ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.92)',
          backdropFilter: isQuality ? 'blur(8px)' : undefined,
          border: isQuality
            ? '1px solid rgba(255,255,255,0.35)'
            : '1px solid rgba(148,163,184,0.35)',
          boxShadow: isQuality
            ? '0 8px 20px rgba(15,23,42,0.35)'
            : '0 2px 6px rgba(15,23,42,0.08)',
          display: 'flex',
          flexDirection: 'column',
          padding: 7,
          gap: 5,
        }}
      >
        <div style={{ display: 'flex', gap: 4 }}>
          <span style={{ width: 5, height: 5, borderRadius: 999, background: '#f87171' }} />
          <span style={{ width: 5, height: 5, borderRadius: 999, background: '#fbbf24' }} />
          <span style={{ width: 5, height: 5, borderRadius: 999, background: '#34d399' }} />
        </div>
        <div
          style={{
            height: 6,
            width: '62%',
            borderRadius: 3,
            background: isQuality ? 'rgba(255,255,255,0.45)' : 'rgba(100,116,139,0.28)',
          }}
        />
        <div
          style={{
            height: 5,
            width: '40%',
            borderRadius: 3,
            background: isQuality ? 'rgba(255,255,255,0.28)' : 'rgba(100,116,139,0.18)',
          }}
        />
      </div>
    </div>
  );
}

export function MinimizeAnimationPreview({ variant }: { variant: WindowMinimizeAnimation }) {
  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        height: 76,
        borderRadius: 8,
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(148,163,184,0.22)',
        background: 'linear-gradient(180deg, rgba(148,163,184,0.12) 0%, rgba(148,163,184,0.04) 100%)',
      }}
    >
      <svg
        viewBox="0 0 200 76"
        width="100%"
        height="100%"
        preserveAspectRatio="none"
        style={{ display: 'block' }}
      >
        {/* Dock bar at bottom */}
        <rect x="64" y="62" width="72" height="8" rx="4" fill="rgba(100,116,139,0.28)" />
        <circle cx="100" cy="66" r="2.5" fill="var(--uxu-primary, #2563eb)" />

        {variant === 'genie' && (
          <>
            <path
              d="M52 12 L148 12 C136 38, 114 48, 104 62 L96 62 C86 48, 64 38, 52 12 Z"
              fill="rgba(59,130,246,0.18)"
              stroke="var(--uxu-primary, #2563eb)"
              strokeWidth="1.5"
            />
            <rect x="52" y="10" width="96" height="10" rx="3" fill="rgba(255,255,255,0.85)" stroke="rgba(148,163,184,0.5)" strokeWidth="1" />
          </>
        )}

        {variant === 'scale' && (
          <>
            <rect x="50" y="10" width="100" height="42" rx="6" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.45)" strokeDasharray="3 3" />
            <rect x="70" y="18" width="60" height="26" rx="5" fill="rgba(59,130,246,0.2)" stroke="var(--uxu-primary, #2563eb)" strokeWidth="1.5" />
          </>
        )}

        {variant === 'slide' && (
          <>
            <rect x="56" y="10" width="88" height="32" rx="5" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.45)" strokeDasharray="3 3" />
            <rect x="56" y="24" width="88" height="30" rx="5" fill="rgba(59,130,246,0.2)" stroke="var(--uxu-primary, #2563eb)" strokeWidth="1.5" />
            <path d="M100 15 L100 22 M96 19 L100 23 L104 19" stroke="var(--uxu-primary, #2563eb)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </>
        )}

        {variant === 'suck' && (
          <>
            <path
              d="M52 12 L148 12 L103 62 L97 62 Z"
              fill="rgba(59,130,246,0.18)"
              stroke="var(--uxu-primary, #2563eb)"
              strokeWidth="1.5"
            />
            <path d="M100 20 L100 52 M95 47 L100 53 L105 47" stroke="var(--uxu-primary, #2563eb)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </>
        )}

        {variant === 'none' && (
          <>
            <rect x="56" y="12" width="88" height="40" rx="6" fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.5)" strokeWidth="1.2" />
            <line x1="88" y1="24" x2="112" y2="40" stroke="rgba(100,116,139,0.65)" strokeWidth="2" strokeLinecap="round" />
            <line x1="112" y1="24" x2="88" y2="40" stroke="rgba(100,116,139,0.65)" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
      </svg>
    </div>
  );
}
