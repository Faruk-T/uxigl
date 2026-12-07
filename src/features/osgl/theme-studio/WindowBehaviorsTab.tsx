import { useEffect, useState } from 'react';
import type {
  FixedWindowSize,
  WindowControlsSide,
  WindowHeaderColorMode,
  WindowOpenMode,
} from '../types';
import { StudioChoicePill, StudioFieldLabel } from './StudioPrimitives';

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

  useEffect(() => {
    setWidthDraft(String(fixedWindowSize.width));
  }, [fixedWindowSize.width]);

  useEffect(() => {
    setHeightDraft(String(fixedWindowSize.height));
  }, [fixedWindowSize.height]);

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
      {setWindowControlsSide && (
        <div>
          <StudioFieldLabel>Pencere Kontrol Düğmeleri Konumu</StudioFieldLabel>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <StudioChoicePill active={windowControlsSide === 'left'} onClick={() => setWindowControlsSide('left')}>
              Sol Taraf (macOS)
            </StudioChoicePill>
            <StudioChoicePill active={windowControlsSide === 'right'} onClick={() => setWindowControlsSide('right')}>
              Sağ Taraf (Varsayılan)
            </StudioChoicePill>
          </div>
        </div>
      )}

      {setWindowSnapEnabled && (
        <div>
          <StudioFieldLabel>Pencere Hizalama &amp; Snap Sistemi</StudioFieldLabel>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <StudioChoicePill
              active={windowSnapEnabled}
              data-testid="window-snap-enabled-on"
              onClick={() => setWindowSnapEnabled(true)}
            >
              Açık (Kenar &amp; Manyetik Hizalama)
            </StudioChoicePill>
            <StudioChoicePill
              active={!windowSnapEnabled}
              data-testid="window-snap-enabled-off"
              onClick={() => setWindowSnapEnabled(false)}
            >
              Kapalı (Serbest Sürükleme)
            </StudioChoicePill>
          </div>
        </div>
      )}

      {setWindowOpenMode && (
        <div>
          <StudioFieldLabel>Pencereler Nasıl Açılsın?</StudioFieldLabel>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 8 }}>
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
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 4,
                    padding: '10px 12px',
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
                  <span style={{ fontSize: 13, fontWeight: 700, color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)' }}>
                    {opt.label}
                  </span>
                  <span style={{ fontSize: 11.5, lineHeight: 1.4, color: 'var(--uxu-text-secondary)' }}>
                    {opt.desc}
                  </span>
                </button>
              );
            })}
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
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 8 }}>
            {WINDOW_HEADER_COLOR_MODES.map((opt) => {
              const active = windowHeaderColorMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  data-testid={`window-header-color-${opt.id}`}
                  onClick={() => setWindowHeaderColorMode(opt.id)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 4,
                    padding: '10px 12px',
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
                  <span style={{ fontSize: 13, fontWeight: 700, color: active ? 'var(--uxu-primary)' : 'var(--uxu-text-primary)' }}>
                    {opt.label}
                  </span>
                  <span style={{ fontSize: 11.5, lineHeight: 1.4, color: 'var(--uxu-text-secondary)' }}>
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
