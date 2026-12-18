import React from 'react';
import { Check, Image as ImageIcon, ShoppingBag, X } from 'lucide-react';
import { TEMPLATE_CATEGORIES } from './data';
import type { ContentTemplatePreset, TemplateCategory } from './types';

export interface ContentProTemplateModalProps {
  isDark: boolean;
  templates: ContentTemplatePreset[];
  selectedTemplateId: string;
  activeCategory: TemplateCategory;
  onSelectCategory: (cat: TemplateCategory) => void;
  onSelectTemplate: (id: string) => void;
  onClose: () => void;
  onUseTemplate: () => void;
}

const PREVIEW_BG: Record<
  ContentTemplatePreset['tone'],
  { light: string; dark: string; accent: string }
> = {
  sky: { light: '#EAF2FF', dark: '#182640', accent: '#3B82F6' },
  coral: { light: '#FDECEC', dark: '#331B20', accent: '#F87171' },
  rose: { light: '#FCECF2', dark: '#311A28', accent: '#F472B6' },
  mint: { light: '#E6F7EE', dark: '#152C23', accent: '#34D399' },
  amber: { light: '#FEF5E1', dark: '#2E2514', accent: '#FBBF24' },
  neutral: { light: '#F1F3F7', dark: '#1D2234', accent: '#94A3B8' },
};

const renderTemplateThumb = (
  tpl: ContentTemplatePreset,
  isDark: boolean
): React.ReactNode => {
  const palette = PREVIEW_BG[tpl.tone];
  const bg = isDark ? palette.dark : palette.light;

  if (tpl.kind === 'sale') {
    return (
      <div
        style={{
          height: 76,
          borderRadius: 10,
          background: bg,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          color: palette.accent,
        }}
      >
        <ShoppingBag size={26} strokeWidth={1.8} />
        <span style={{ width: '56%', height: 5, borderRadius: 99, background: palette.accent, opacity: 0.35 }} />
      </div>
    );
  }

  if (tpl.kind === 'plain') {
    return (
      <div
        style={{
          height: 76,
          borderRadius: 10,
          background: bg,
          padding: 10,
          display: 'flex',
          flexDirection: 'column',
          gap: 6,
        }}
      >
        <span style={{ width: '52%', height: 6, borderRadius: 99, background: palette.accent }} />
        <span style={{ width: '92%', height: 5, borderRadius: 99, background: palette.accent, opacity: 0.45 }} />
        <span style={{ width: '84%', height: 5, borderRadius: 99, background: palette.accent, opacity: 0.35 }} />
        <span style={{ width: '70%', height: 5, borderRadius: 99, background: palette.accent, opacity: 0.3 }} />
      </div>
    );
  }

  return (
    <div
      style={{
        height: 76,
        borderRadius: 10,
        background: bg,
        padding: 9,
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 7,
          background: `color-mix(in srgb, ${palette.accent} 22%, transparent)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: palette.accent,
        }}
      >
        <ImageIcon size={17} />
      </div>
      <span style={{ width: '80%', height: 5, borderRadius: 99, background: palette.accent, opacity: 0.4 }} />
      <span style={{ width: '55%', height: 4, borderRadius: 99, background: palette.accent, opacity: 0.25 }} />
    </div>
  );
};

export const ContentProTemplateModal: React.FC<ContentProTemplateModalProps> = ({
  isDark,
  templates,
  selectedTemplateId,
  activeCategory,
  onSelectCategory,
  onSelectTemplate,
  onClose,
  onUseTemplate,
}) => (
  <div className="cpro-modal-backdrop">
    <div
      className="cpro-modal"
      role="dialog"
      aria-modal="false"
      aria-labelledby="cpro-tpl-modal-title"
      data-testid="contentpro-template-modal"
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            style={{
              width: 28,
              height: 28,
              borderRadius: 8,
              background: 'linear-gradient(135deg, #6d5df6 0%, #4f46e5 100%)',
              color: '#FFFFFF',
              fontSize: 13,
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            aria-hidden="true"
          >
            C
          </span>
          <div>
            <h2 id="cpro-tpl-modal-title" style={{ margin: 0, fontSize: 16.5, fontWeight: 800 }}>
              Create new template
            </h2>
            <p style={{ margin: '2px 0 0', fontSize: 12.5, color: 'var(--cp-muted)' }}>
              Choose a template to get started quickly.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close create template modal"
          style={{
            border: 'none',
            background: 'transparent',
            color: 'var(--cp-muted)',
            cursor: 'pointer',
            padding: 4,
          }}
        >
          <X size={18} aria-hidden="true" />
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        {TEMPLATE_CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              style={{
                padding: '6px 12px',
                borderRadius: 999,
                border: 'none',
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                background: active ? 'var(--cp-primary)' : 'var(--cp-input-bg)',
                color: active ? '#FFFFFF' : 'var(--cp-muted)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="cpro-tpl-grid">
        {templates.map((tpl) => {
          const selected = tpl.id === selectedTemplateId;
          return (
            <button
              key={tpl.id}
              type="button"
              className={`cpro-tpl-card${selected ? ' is-selected' : ''}`}
              aria-pressed={selected}
              onClick={() => onSelectTemplate(tpl.id)}
            >
              {selected && (
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: 7,
                    right: 7,
                    width: 19,
                    height: 19,
                    borderRadius: '50%',
                    background: 'var(--cp-primary)',
                    color: '#FFFFFF',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Check size={12} strokeWidth={3} />
                </span>
              )}
              {renderTemplateThumb(tpl, isDark)}
              <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--cp-text)' }}>
                {tpl.name}
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10, paddingTop: 4 }}>
        <button type="button" className="cpro-btn-outline" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="cpro-btn-primary" onClick={onUseTemplate}>
          Use template →
        </button>
      </div>
    </div>
  </div>
);
