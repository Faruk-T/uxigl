import React from 'react';
import { PanelLeft } from 'lucide-react';

export interface UxiFinderItemSpec<T extends string = string> {
  id: T;
  label: string;
  titleHint?: string;
  count?: number;
  showZeroCount?: boolean;
  accentHex: string;
  accentSoftBg: string;
  accentGradient: string;
  icon: React.ReactNode;
  testId?: string;
  role?: 'tab';
  onClickOverride?: () => void;
}

export interface UxiFinderGroupSpec<T extends string = string> {
  title?: string;
  items: ReadonlyArray<UxiFinderItemSpec<T>>;
}

export interface UxiFinderSidebarProps<T extends string = string> {
  ariaLabel: string;
  moduleTitle: string;
  moduleIcon: React.ReactNode;
  moduleGradient: string;
  headerRightBadge?: React.ReactNode;
  activeId: T;
  onSelect: (id: T) => void;
  groups: ReadonlyArray<UxiFinderGroupSpec<T>>;
  width?: number;
  sticky?: boolean;
  dataSidebarAttr?: string;
  navRole?: 'tablist';
  footerSlot?: React.ReactNode;
}

const TOKENS = {
  surface: 'var(--surface, var(--uxu-surface-elevated, #ffffff))',
  surfaceSubtle: 'var(--surface-subtle, var(--surface-50, var(--uxu-surface-tonal, #f1f5f9)))',
  border: 'var(--border, var(--uxu-border-subtle, rgba(148, 163, 184, 0.22)))',
  text: 'var(--text, var(--uxu-text-primary, #0f172a))',
  textSecondary: 'var(--text-secondary, var(--uxu-text-secondary, #475569))',
  textMuted: 'var(--text-muted, var(--uxu-text-muted, #64748b))',
} as const;

const GROUP_TITLE_STYLE: React.CSSProperties = {
  fontSize: 10,
  fontWeight: 750,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: TOKENS.textMuted,
  padding: '4px 8px 3px',
};

export function UxiFinderSidebar<T extends string = string>({
  ariaLabel,
  moduleTitle,
  moduleIcon,
  moduleGradient,
  headerRightBadge,
  activeId,
  onSelect,
  groups,
  width = 220,
  sticky = false,
  dataSidebarAttr,
  navRole,
  footerSlot,
}: UxiFinderSidebarProps<T>) {
  const innerContent = (
    <>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          padding: '8px 10px',
          borderRadius: 11,
          background: TOKENS.surface,
          border: `1px solid ${TOKENS.border}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: 9,
              background: moduleGradient,
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {moduleIcon}
          </span>
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: TOKENS.text,
              lineHeight: 1.2,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {moduleTitle}
          </div>
        </div>
        {headerRightBadge}
      </div>

      <nav
        role={navRole}
        aria-label={navRole === 'tablist' ? ariaLabel : undefined}
        style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        {groups.map((group, gIdx) => (
          <div key={group.title ?? `g-${gIdx}`} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {group.title && <div style={GROUP_TITLE_STYLE}>{group.title}</div>}
            {group.items.map((item) => {
              const active = !item.onClickOverride && item.id === activeId;
              const showBadge =
                typeof item.count === 'number' && (item.showZeroCount ? item.count >= 0 : item.count > 0);
              return (
                <button
                  key={item.id}
                  type="button"
                  role={item.role}
                  data-testid={item.testId}
                  aria-selected={item.role === 'tab' ? active : undefined}
                  aria-current={item.role !== 'tab' && active ? 'page' : undefined}
                  title={item.titleHint ?? item.label}
                  onClick={() => (item.onClickOverride ? item.onClickOverride() : onSelect(item.id))}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    width: '100%',
                    padding: '7px 9px',
                    borderRadius: 11,
                    border: active ? `1.5px solid ${item.accentHex}` : '1px solid transparent',
                    background: active ? TOKENS.surface : 'transparent',
                    boxShadow: active ? '0 3px 10px rgba(15, 23, 42, 0.08)' : 'none',
                    color: active ? TOKENS.text : TOKENS.textSecondary,
                    fontWeight: active ? 750 : 600,
                    fontSize: 12.5,
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.14s ease',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                    <span
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 8,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: active ? item.accentGradient : item.accentSoftBg,
                        color: active ? '#ffffff' : item.accentHex,
                        boxShadow: active ? '0 2px 6px rgba(15, 23, 42, 0.16)' : 'none',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.label}
                    </span>
                  </span>

                  {showBadge && (
                    <span
                      style={{
                        fontSize: 10.5,
                        fontWeight: 750,
                        fontVariantNumeric: 'tabular-nums',
                        padding: '2px 7px',
                        borderRadius: 999,
                        background: active ? item.accentSoftBg : TOKENS.surface,
                        border: active ? 'none' : `1px solid ${TOKENS.border}`,
                        color: active ? item.accentHex : TOKENS.textMuted,
                        flexShrink: 0,
                      }}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      {footerSlot}
    </>
  );

  return (
    <aside
      aria-label={ariaLabel}
      data-student-ops-sidebar={dataSidebarAttr}
      style={{
        width,
        flexShrink: 0,
        padding: '12px 10px',
        borderRight: `1px solid ${TOKENS.border}`,
        background: TOKENS.surfaceSubtle,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        minWidth: 0,
      }}
    >
      {sticky ? (
        <div style={{ position: 'sticky', top: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {innerContent}
        </div>
      ) : (
        innerContent
      )}
    </aside>
  );
}

export const UxiFinderHeaderBar: React.FC<{
  title: string;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  titleBadgesSlot?: React.ReactNode;
  actionsSlot?: React.ReactNode;
}> = ({ title, sidebarOpen, onToggleSidebar, titleBadgesSlot, actionsSlot }) => (
  <header
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 10,
      minHeight: 46,
      padding: '8px 14px',
      background: TOKENS.surface,
      borderBottom: `1px solid ${TOKENS.border}`,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0, flexWrap: 'wrap' }}>
      <button
        type="button"
        onClick={onToggleSidebar}
        aria-label={sidebarOpen ? 'Kenar menüsünü gizle' : 'Kenar menüsünü göster'}
        title={sidebarOpen ? 'Kenar Menüsünü Gizle' : 'Kenar Menüsünü Göster'}
        style={{
          width: 28,
          height: 28,
          borderRadius: 7,
          border: `1px solid ${TOKENS.border}`,
          background: sidebarOpen ? TOKENS.surfaceSubtle : 'transparent',
          color: TOKENS.textSecondary,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        <PanelLeft size={15} />
      </button>
      <h2 style={{ margin: 0, fontSize: 13.5, fontWeight: 750, color: TOKENS.text, letterSpacing: '-0.01em' }}>
        {title}
      </h2>
      {titleBadgesSlot}
    </div>

    {actionsSlot && (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        {actionsSlot}
      </div>
    )}
  </header>
);
