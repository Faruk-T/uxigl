import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { Slider } from '../../../components/primitives';
import type {
  FixedWindowSize,
  WindowControlsSide,
  WindowHeaderColorMode,
  WindowOpenMode,
} from '../types';
import { StudioFieldLabel } from './StudioPrimitives';
import type { OSThemeStudioProps } from './themeStudioTypes';

const WINDOW_HEADER_COLOR_MODES: Array<{ id: WindowHeaderColorMode; label: string; desc: string }> = [
  {
    id: 'default',
    label: 'Varsayılan (Cam)',
    desc: 'Standart nötr buzlu cam pencere üst başlığı.',
  },
  {
    id: 'full',
    label: 'Tam Pencere Header Rengi',
    desc: 'Üst başlığın tamamı uygulamanın benzersiz simge arka plan rengini alır.',
  },
  {
    id: 'right-gradient',
    label: 'Sağa Yaslı Gradyan',
    desc: 'Sol başlık alanı nötr kalır, sağ tarafa doğru simge rengine yumuşakça geçer.',
  },
  {
    id: 'left-gradient',
    label: 'Soldan Gradyan',
    desc: 'Sol başlık simge renginde başlar, sağa doğru standart yüzeye açılır.',
  },
  {
    id: 'soft-gradient',
    label: 'Soft Gradyan',
    desc: 'Üst başlıkta simge renginin yumuşak pastel tonlu gradyanı uygulanır.',
  },
];

const WINDOW_OPEN_MODES: Array<{ id: WindowOpenMode; label: string; desc: string }> = [
  {
    id: 'maximized',
    label: 'Daima Tam Ekran',
    desc: 'Her pencere açıldığında ekranı kaplayarak açılır.',
  },
  {
    id: 'optimum',
    label: 'Optimum Ortalı',
    desc: 'Pencere içeriği için en uygun boyutta ve ekrana ortalanmış açılır.',
  },
  {
    id: 'remember',
    label: 'Son Konum ve Boyutu Hatırla',
    desc: 'Kapatılmadan veya simge durumuna küçültülmeden önceki boyut ve konumda açılır.',
  },
  {
    id: 'fixed',
    label: 'Sabit Boyut',
    desc: 'Tüm pencereler aşağıda belirlenen en ve boy değerleriyle ortalı açılır.',
  },
];

export function WindowBehaviorsTab({
  theme,
  windowControlsSide = 'right',
  setWindowControlsSide,
  windowOpenMode = 'remember',
  setWindowOpenMode,
  fixedWindowSize = { width: 1080, height: 720 },
  setFixedWindowSize,
  windowHeaderColorMode = 'full',
  setWindowHeaderColorMode,
  windowSnapEnabled = true,
  setWindowSnapEnabled,
}: {
  theme?: OSThemeStudioProps['theme'];
  windowControlsSide?: WindowControlsSide;
  setWindowControlsSide?: (side: WindowControlsSide) => void;
  windowOpenMode?: WindowOpenMode;
  setWindowOpenMode?: (mode: WindowOpenMode) => void;
  fixedWindowSize?: FixedWindowSize;
  setFixedWindowSize?: (size: FixedWindowSize) => void;
  windowHeaderColorMode?: WindowHeaderColorMode;
  setWindowHeaderColorMode?: (mode: WindowHeaderColorMode) => void;
  windowSnapEnabled?: boolean;
  setWindowSnapEnabled?: (enabled: boolean) => void;
}) {
  const [widthDraft, setWidthDraft] = useState(String(fixedWindowSize.width));
  const [heightDraft, setHeightDraft] = useState(String(fixedWindowSize.height));
  const headerTrackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateHeaderScrollButtons = useCallback(() => {
    const el = headerTrackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateHeaderScrollButtons();
    window.addEventListener('resize', updateHeaderScrollButtons);
    return () => window.removeEventListener('resize', updateHeaderScrollButtons);
  }, [updateHeaderScrollButtons]);

  const scrollHeaderByCard = (direction: -1 | 1) => {
    const el = headerTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 232, behavior: 'smooth' });
  };

  useEffect(() => {
    setWidthDraft(String(fixedWindowSize.width));
  }, [fixedWindowSize.width]);

  useEffect(() => {
    setHeightDraft(String(fixedWindowSize.height));
  }, [fixedWindowSize.height]);

  const openModeTrackRef = useRef<HTMLDivElement>(null);
  const [canScrollOpenLeft, setCanScrollOpenLeft] = useState(false);
  const [canScrollOpenRight, setCanScrollOpenRight] = useState(false);

  const updateOpenModeScrollButtons = useCallback(() => {
    const el = openModeTrackRef.current;
    if (!el) return;
    setCanScrollOpenLeft(el.scrollLeft > 4);
    setCanScrollOpenRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateOpenModeScrollButtons();
    window.addEventListener('resize', updateOpenModeScrollButtons);
    return () => window.removeEventListener('resize', updateOpenModeScrollButtons);
  }, [updateOpenModeScrollButtons]);

  const scrollOpenModeByCard = (direction: -1 | 1) => {
    const el = openModeTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 252, behavior: 'smooth' });
  };

  const renderWindowOpenPreview = (mode: WindowOpenMode, active: boolean) => {
    const accent = active ? 'var(--uxu-primary)' : 'var(--uxu-text-secondary, rgba(148,163,184,0.75))';
    const windowStyle: React.CSSProperties = {
      position: 'absolute',
      borderRadius: 5,
      border: `1.5px solid ${accent}`,
      background: active
        ? 'color-mix(in srgb, var(--uxu-primary) 16%, var(--uxu-bg-elevated, #ffffff))'
        : 'var(--uxu-bg-elevated, #ffffff)',
      boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    };

    const titleBar = (
      <div
        style={{
          height: 8,
          background: active
            ? 'color-mix(in srgb, var(--uxu-primary) 28%, transparent)'
            : 'rgba(148,163,184,0.22)',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          padding: '0 4px',
        }}
      >
        <span style={{ width: 3, height: 3, borderRadius: '50%', background: accent }} />
        <span style={{ width: 3, height: 3, borderRadius: '50%', background: accent, opacity: 0.6 }} />
      </div>
    );

    return (
      <div
        aria-hidden="true"
        style={{
          position: 'relative',
          height: 64,
          borderRadius: 8,
          border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.22))',
          background: 'var(--uxu-surface-tonal, rgba(148,163,184,0.08))',
          overflow: 'hidden',
        }}
      >
        {mode === 'maximized' && (
          <div style={{ ...windowStyle, inset: 4 }}>
            {titleBar}
          </div>
        )}
        {mode === 'optimum' && (
          <div style={{ ...windowStyle, width: '58%', height: '66%', top: '17%', left: '21%' }}>
            {titleBar}
          </div>
        )}
        {mode === 'remember' && (
          <>
            <div
              style={{
                position: 'absolute',
                width: '48%',
                height: '54%',
                top: 8,
                left: 12,
                borderRadius: 5,
                border: `1px dashed ${accent}`,
                opacity: 0.45,
              }}
            />
            <div style={{ ...windowStyle, width: '48%', height: '54%', bottom: 8, right: 12 }}>
              {titleBar}
            </div>
          </>
        )}
        {mode === 'fixed' && (
          <div style={{ ...windowStyle, width: '52%', height: '58%', top: '21%', left: '24%' }}>
            {titleBar}
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 9,
                fontWeight: 700,
                color: accent,
                letterSpacing: '0.02em',
              }}
            >
              W × H
            </div>
          </div>
        )}
      </div>
    );
  };

  const commitDimension = (axis: 'width' | 'height', raw: string) => {
    if (!setFixedWindowSize) return;
    const min = axis === 'width' ? 420 : 320;
    const max = axis === 'width' ? 2400 : 1600;
    const fallback = axis === 'width' ? 1080 : 720;
    const parsed = Number(raw);
    const clamped = Number.isFinite(parsed) && raw.trim() !== '' ? Math.max(min, Math.min(max, Math.round(parsed))) : fallback;
    if (axis === 'width') {
      setWidthDraft(String(clamped));
      setFixedWindowSize({ ...fixedWindowSize, width: clamped });
    } else {
      setHeightDraft(String(clamped));
      setFixedWindowSize({ ...fixedWindowSize, height: clamped });
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {(setWindowControlsSide || setWindowSnapEnabled) && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 16,
            alignItems: 'start',
          }}
        >
          {setWindowControlsSide && (
            <div>
              <StudioFieldLabel>Pencere Kontrol Düğmeleri Konumu</StudioFieldLabel>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 10,
                }}
              >
                {(
                  [
                    { id: 'left', label: 'Sol Taraf', sub: 'macOS' },
                    { id: 'right', label: 'Sağ Taraf', sub: 'Varsayılan' },
                  ] as Array<{ id: WindowControlsSide; label: string; sub: string }>
                ).map((opt) => {
                  const active = windowControlsSide === opt.id;
                  const accent = active
                    ? 'var(--uxu-primary)'
                    : 'var(--uxu-text-secondary, rgba(148,163,184,0.75))';
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setWindowControlsSide(opt.id)}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        padding: 10,
                        borderRadius: 12,
                        border: active
                          ? '2px solid var(--uxu-primary)'
                          : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                        background: active
                          ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                          : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                        color: 'var(--uxu-text-primary, var(--text))',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'border-color 0.14s ease, box-shadow 0.14s ease',
                      }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          height: 48,
                          borderRadius: 8,
                          border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.22))',
                          background: 'var(--uxu-bg-elevated, var(--surface))',
                          overflow: 'hidden',
                          display: 'flex',
                          flexDirection: 'column',
                        }}
                      >
                        <div
                          style={{
                            height: 15,
                            padding: '0 7px',
                            background: active
                              ? 'color-mix(in srgb, var(--uxu-primary) 18%, transparent)'
                              : 'rgba(148,163,184,0.16)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: opt.id === 'left' ? 'flex-start' : 'flex-end',
                            gap: 4,
                            borderBottom: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.18))',
                          }}
                        >
                          {opt.id === 'left' ? (
                            <>
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }} />
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f59e0b' }} />
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
                            </>
                          ) : (
                            <>
                              <span style={{ width: 6, height: 2, borderRadius: 2, background: accent, opacity: 0.7 }} />
                              <span style={{ width: 6, height: 6, borderRadius: 1.5, border: `1.2px solid ${accent}`, opacity: 0.75 }} />
                              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444' }} />
                            </>
                          )}
                        </div>
                        <div style={{ flex: 1, padding: '6px 8px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                          <span style={{ width: '58%', height: 4, borderRadius: 999, background: accent, opacity: 0.25 }} />
                          <span style={{ width: '38%', height: 4, borderRadius: 999, background: accent, opacity: 0.16 }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                        <strong
                          style={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {opt.label}
                        </strong>
                        <span style={{ fontSize: 10.5, color: 'var(--uxu-text-secondary)' }}>
                          {opt.sub}
                        </span>
                      </div>

                      {active && (
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            width: 17,
                            height: 17,
                            borderRadius: 999,
                            background: 'var(--uxu-primary)',
                            color: 'var(--uxu-on-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.22)',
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
          )}

          {setWindowSnapEnabled && (
            <div>
              <StudioFieldLabel>Pencere Hizalama &amp; Snap Sistemi</StudioFieldLabel>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 10,
                }}
              >
                {(
                  [
                    {
                      enabled: true,
                      testId: 'window-snap-enabled-on',
                      label: 'Açık',
                      sub: 'Kenar & Manyetik',
                    },
                    {
                      enabled: false,
                      testId: 'window-snap-enabled-off',
                      label: 'Kapalı',
                      sub: 'Serbest Sürükleme',
                    },
                  ] as const
                ).map((opt) => {
                  const active = windowSnapEnabled === opt.enabled;
                  const accent = active
                    ? 'var(--uxu-primary)'
                    : 'var(--uxu-text-secondary, rgba(148,163,184,0.75))';
                  return (
                    <button
                      key={opt.testId}
                      type="button"
                      aria-pressed={active}
                      data-testid={opt.testId}
                      onClick={() => setWindowSnapEnabled(opt.enabled)}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                        padding: 10,
                        borderRadius: 12,
                        border: active
                          ? '2px solid var(--uxu-primary)'
                          : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                        background: active
                          ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                          : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                        color: 'var(--uxu-text-primary, var(--text))',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'border-color 0.14s ease, box-shadow 0.14s ease',
                      }}
                    >
                      <div
                        aria-hidden="true"
                        style={{
                          position: 'relative',
                          height: 48,
                          borderRadius: 8,
                          border: '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.22))',
                          background: 'var(--uxu-surface-tonal, rgba(148,163,184,0.08))',
                          overflow: 'hidden',
                        }}
                      >
                        {opt.enabled ? (
                          <div
                            style={{
                              position: 'absolute',
                              inset: 4,
                              display: 'grid',
                              gridTemplateColumns: '1fr 1fr',
                              gap: 4,
                            }}
                          >
                            <div
                              style={{
                                borderRadius: 4,
                                border: `1.5px solid ${accent}`,
                                background: active
                                  ? 'color-mix(in srgb, var(--uxu-primary) 18%, var(--uxu-bg-elevated, #ffffff))'
                                  : 'var(--uxu-bg-elevated, #ffffff)',
                              }}
                            />
                            <div
                              style={{
                                borderRadius: 4,
                                border: `1.5px dashed ${accent}`,
                                background: active
                                  ? 'color-mix(in srgb, var(--uxu-primary) 8%, transparent)'
                                  : 'transparent',
                                opacity: 0.75,
                              }}
                            />
                          </div>
                        ) : (
                          <>
                            <div
                              style={{
                                position: 'absolute',
                                top: 6,
                                left: 8,
                                width: '48%',
                                height: '62%',
                                borderRadius: 4,
                                border: `1.2px solid ${accent}`,
                                background: 'var(--uxu-bg-elevated, #ffffff)',
                                opacity: 0.7,
                              }}
                            />
                            <div
                              style={{
                                position: 'absolute',
                                bottom: 5,
                                right: 10,
                                width: '48%',
                                height: '62%',
                                borderRadius: 4,
                                border: `1.5px solid ${accent}`,
                                background: active
                                  ? 'color-mix(in srgb, var(--uxu-primary) 16%, var(--uxu-bg-elevated, #ffffff))'
                                  : 'var(--uxu-bg-elevated, #ffffff)',
                                boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
                              }}
                            />
                          </>
                        )}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                        <strong
                          style={{
                            fontSize: 12,
                            fontWeight: 800,
                            color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {opt.label}
                        </strong>
                        <span style={{ fontSize: 10.5, color: 'var(--uxu-text-secondary)' }}>
                          {opt.sub}
                        </span>
                      </div>

                      {active && (
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            width: 17,
                            height: 17,
                            borderRadius: 999,
                            background: 'var(--uxu-primary)',
                            color: 'var(--uxu-on-primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 6px rgba(0,0,0,0.22)',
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
          )}
        </div>
      )}

      {setWindowOpenMode && (
        <div>
          <StudioFieldLabel>Pencereler Nasıl Açılsın?</StudioFieldLabel>
          <div style={{ position: 'relative' }}>
            {canScrollOpenLeft && (
              <button
                type="button"
                aria-label="Önceki açılış modları"
                onClick={() => scrollOpenModeByCard(-1)}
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
              ref={openModeTrackRef}
              onScroll={updateOpenModeScrollButtons}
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
              {WINDOW_OPEN_MODES.map((opt) => {
                const active = windowOpenMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    data-testid={`window-open-mode-${opt.id}`}
                    onClick={() => setWindowOpenMode(opt.id)}
                    style={{
                      position: 'relative',
                      display: 'flex',
                      flexDirection: 'column',
                      flex: '0 0 240px',
                      scrollSnapAlign: 'start',
                      minWidth: 0,
                      overflow: 'hidden',
                      gap: 8,
                      padding: 11,
                      borderRadius: 12,
                      border: active
                        ? '2px solid var(--uxu-primary)'
                        : '1px solid var(--uxu-border-subtle, rgba(148,163,184,0.25))',
                      background: active
                        ? 'color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-bg-elevated, var(--surface)))'
                        : 'var(--uxu-surface-tonal, rgba(148,163,184,0.06))',
                      color: 'var(--uxu-text-primary, var(--text))',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'border-color 0.14s ease, box-shadow 0.14s ease',
                    }}
                  >
                    {renderWindowOpenPreview(opt.id, active)}

                    <strong
                      style={{
                        fontSize: 12.5,
                        fontWeight: 800,
                        color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {opt.label}
                    </strong>

                    <span
                      style={{
                        fontSize: 11,
                        lineHeight: 1.35,
                        color: 'var(--uxu-text-secondary)',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {opt.desc}
                    </span>

                    {active && (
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
                          color: 'var(--uxu-on-primary)',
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

            {canScrollOpenRight && (
              <button
                type="button"
                aria-label="Sonraki açılış modları"
                onClick={() => scrollOpenModeByCard(1)}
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
      )}

      {windowOpenMode === 'fixed' && setFixedWindowSize && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: 12,
            padding: '12px 14px',
            borderRadius: 12,
            border: '1px solid var(--uxu-border-subtle)',
            background: 'var(--uxu-surface-tonal)',
          }}
        >
          <div>
            <StudioFieldLabel>Sabit Genişlik (px)</StudioFieldLabel>
            <input
              type="number"
              aria-label="Sabit Genişlik (px)"
              min={420}
              max={2400}
              value={widthDraft}
              onChange={(e) => {
                const raw = e.target.value;
                setWidthDraft(raw);
                const parsed = Number(raw);
                if (raw.trim() !== '' && Number.isFinite(parsed) && parsed >= 420 && parsed <= 2400) {
                  setFixedWindowSize({ ...fixedWindowSize, width: Math.round(parsed) });
                }
              }}
              onBlur={() => commitDimension('width', widthDraft)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitDimension('width', widthDraft);
              }}
              style={{
                width: '100%',
                height: 36,
                padding: '0 10px',
                borderRadius: 9,
                border: '1px solid var(--uxu-border-default)',
                background: 'var(--uxu-surface-elevated)',
                color: 'var(--uxu-text-primary)',
                fontSize: 13,
              }}
            />
          </div>
          <div>
            <StudioFieldLabel>Sabit Yükseklik (px)</StudioFieldLabel>
            <input
              type="number"
              aria-label="Sabit Yükseklik (px)"
              min={320}
              max={1600}
              value={heightDraft}
              onChange={(e) => {
                const raw = e.target.value;
                setHeightDraft(raw);
                const parsed = Number(raw);
                if (raw.trim() !== '' && Number.isFinite(parsed) && parsed >= 320 && parsed <= 1600) {
                  setFixedWindowSize({ ...fixedWindowSize, height: Math.round(parsed) });
                }
              }}
              onBlur={() => commitDimension('height', heightDraft)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitDimension('height', heightDraft);
              }}
              style={{
                width: '100%',
                height: 36,
                padding: '0 10px',
                borderRadius: 9,
                border: '1px solid var(--uxu-border-default)',
                background: 'var(--uxu-surface-elevated)',
                color: 'var(--uxu-text-primary)',
                fontSize: 13,
              }}
            />
          </div>
        </div>
      )}

      {setWindowHeaderColorMode && (
        <div>
          <StudioFieldLabel>Pencere Üst Başlık Rengi (Simge Rengi Uyumu)</StudioFieldLabel>
          <div style={{ position: 'relative' }}>
            {canScrollLeft && (
              <button
                type="button"
                aria-label="Önceki üst başlık stilleri"
                onClick={() => scrollHeaderByCard(-1)}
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
              ref={headerTrackRef}
              onScroll={updateHeaderScrollButtons}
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
            {WINDOW_HEADER_COLOR_MODES.map((opt) => {
              const active = windowHeaderColorMode === opt.id;
              const headerBg =
                opt.id === 'full'
                  ? 'var(--uxu-primary)'
                  : opt.id === 'right-gradient'
                    ? 'linear-gradient(90deg, var(--uxu-surface-elevated) 15%, var(--uxu-primary) 100%)'
                    : opt.id === 'left-gradient'
                      ? 'linear-gradient(90deg, var(--uxu-primary) 0%, var(--uxu-surface-elevated) 85%)'
                      : opt.id === 'soft-gradient'
                        ? 'linear-gradient(90deg, color-mix(in srgb, var(--uxu-primary) 24%, var(--uxu-surface-elevated)) 0%, color-mix(in srgb, var(--uxu-primary) 10%, var(--uxu-surface-elevated)) 100%)'
                        : 'var(--uxu-surface-variant, var(--uxu-surface-elevated))';
              const isDarkHeader = opt.id === 'full';
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`window-header-color-${opt.id}`}
                  onClick={() => setWindowHeaderColorMode(opt.id)}
                  style={{
                    flex: '0 0 220px',
                    scrollSnapAlign: 'start',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'stretch',
                    padding: 0,
                    overflow: 'hidden',
                    borderRadius: 12,
                    border: active
                      ? '1.5px solid var(--uxu-primary)'
                      : '1px solid var(--uxu-border-default)',
                    background: active ? 'var(--uxu-primary-container)' : 'var(--uxu-surface-elevated)',
                    color: 'var(--uxu-text-primary)',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      height: 26,
                      width: '100%',
                      background: headerBg,
                      borderBottom: '1px solid var(--uxu-border-default)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: windowControlsSide === 'left' ? 'flex-start' : 'space-between',
                      flexDirection: windowControlsSide === 'left' ? 'row-reverse' : 'row',
                      padding: '0 8px',
                      gap: 6,
                      boxSizing: 'border-box',
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 5,
                        borderRadius: 999,
                        background: isDarkHeader ? 'rgba(255,255,255,0.75)' : 'var(--uxu-text-secondary)',
                        opacity: 0.65,
                      }}
                    />
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: isDarkHeader ? 'rgba(255,255,255,0.6)' : 'var(--uxu-text-secondary)', opacity: 0.55 }} />
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: isDarkHeader ? 'rgba(255,255,255,0.6)' : 'var(--uxu-text-secondary)', opacity: 0.55 }} />
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: isDarkHeader ? 'rgba(255,255,255,0.85)' : 'var(--uxu-primary)', opacity: 0.85 }} />
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '8px 10px 10px' }}>
                    <span style={{ fontSize: 12.5, fontWeight: 700, color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)' }}>
                      {opt.label}
                    </span>
                    <span style={{ fontSize: 11, lineHeight: 1.35, color: 'var(--uxu-text-secondary)' }}>
                      {opt.desc}
                    </span>
                  </div>
                </button>
              );
            })}
            </div>
            {canScrollRight && (
              <button
                type="button"
                aria-label="Sonraki üst başlık stilleri"
                onClick={() => scrollHeaderByCard(1)}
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
      )}

      {theme && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 16,
          }}
        >
          <div>
            <StudioFieldLabel>
              Pencere Köşe Yuvarlaklığı ({theme.preferences.customRadiusPx ?? 14}px)
            </StudioFieldLabel>
            <Slider
              min={4}
              max={26}
              value={theme.preferences.customRadiusPx ?? 14}
              onChange={theme.setCustomRadiusPx}
              showValue={false}
            />
          </div>

          <div>
            <StudioFieldLabel>
              Widget &amp; Çubuk Saydamlık Yoğunluğu (%{theme.preferences.glassIntensity})
            </StudioFieldLabel>
            <Slider
              min={20}
              max={100}
              value={theme.preferences.glassIntensity}
              onChange={theme.setGlassIntensity}
              showValue={false}
            />
          </div>
        </div>
      )}
    </div>
  );
}
