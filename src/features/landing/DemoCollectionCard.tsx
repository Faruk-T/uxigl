import React from 'react';
import { Check, Terminal } from 'lucide-react';
import { Badge, Button } from '../../components/primitives';
import { RouteService } from '../../core/services/RouteService';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import type {
  DemoCollectionColors,
  DemoCollectionItem,
} from './DemoCollectionTypes';

export interface DemoCollectionCardProps {
  item: DemoCollectionItem;
  isPrimaryCopy: boolean;
  /** True for the first few immediately visible cards to prioritize LCP */
  isPriority?: boolean;
  isTR: boolean;
  isDark: boolean;
  isMobile: boolean;
  currentRadiusPx: number;
  colors: DemoCollectionColors;
  onNavigate: (sectionId: string, subItemId?: string) => void;
}

export const DemoCollectionCard: React.FC<DemoCollectionCardProps> = ({
  item,
  isPrimaryCopy,
  isPriority = false,
  isTR,
  isDark,
  isMobile,
  currentRadiusPx,
  colors,
  onNavigate,
}) => {
  const { copied, copy } = useCopyToClipboard(1800);
  const cliCommand = `npx truncgil-uxigl add screen:${item.id}`;

  return (
  <article
    className="uxi-demo-marquee-card"
    data-testid={isPrimaryCopy ? item.testId : undefined}
    style={{
      borderRadius: currentRadiusPx + 4,
      backgroundColor: colors.card,
      border: `1px solid ${colors.cardBorder}`,
      boxShadow: isDark
        ? '0 20px 50px rgba(0, 0, 0, 0.5)'
        : '0 16px 40px rgba(15, 23, 42, 0.08)',
    }}
  >
    <a
      href={item.href}
      tabIndex={isPrimaryCopy ? undefined : -1}
      draggable={false}
      onClick={(e) => {
        if (RouteService.isModifiedClick(e)) return;
        e.preventDefault();
        onNavigate(item.sectionId, item.subItemId);
      }}
      style={{
        display: 'block',
        position: 'relative',
        aspectRatio: '16 / 10',
        overflow: 'hidden',
        borderBottom: `1px solid ${colors.cardBorder}`,
        backgroundColor: isDark ? item.previewBgDark : item.previewBgLight,
        textDecoration: 'none',
      }}
    >
      <img
        src={isDark ? item.darkImageSrc : item.lightImageSrc}
        alt={item.imageAlt}
        width={1280}
        height={800}
        loading={isPrimaryCopy && isPriority ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: item.imagePosition ?? 'top left',
          display: 'block',
          pointerEvents: 'none',
        }}
      />
    </a>

    <div
      style={{
        padding: isMobile ? 16 : 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 11,
        flex: 1,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: 18.5,
            fontWeight: 800,
            color: colors.text,
          }}
        >
          {item.title}
        </h3>
        <Badge size="sm" variant="tonal" tone={item.badgeTone}>
          {item.badgeLabel}
        </Badge>
      </div>

      <p
        style={{
          margin: 0,
          fontSize: 13.5,
          color: colors.muted,
          lineHeight: 1.58,
          flex: 1,
        }}
      >
        {item.description}
      </p>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          paddingTop: 6,
          flexWrap: 'wrap',
        }}
      >
        <code style={{ fontSize: 12, color: colors.muted }}>{item.href}</code>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Button
            variant={item.ctaVariant}
            size="sm"
            tabIndex={isPrimaryCopy ? undefined : -1}
            onClick={() => onNavigate(item.sectionId, item.subItemId)}
          >
            {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
          </Button>
          <button
            type="button"
            tabIndex={isPrimaryCopy ? undefined : -1}
            data-testid={isPrimaryCopy ? `copy-cli-${item.id}` : undefined}
            title={cliCommand}
            aria-label={
              isTR
                ? `${item.title} CLI kurulum komutunu kopyala: ${cliCommand}`
                : `Copy ${item.title} CLI add command: ${cliCommand}`
            }
            onClick={(e) => {
              e.stopPropagation();
              void copy(cliCommand);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              height: 30,
              padding: '0 8px',
              borderRadius: 8,
              border: `1px solid ${colors.border}`,
              backgroundColor: isDark
                ? 'rgba(255, 255, 255, 0.04)'
                : 'rgba(15, 23, 42, 0.03)',
              color: copied ? '#10B981' : colors.muted,
              fontSize: 11.5,
              fontWeight: 600,
              fontFamily: 'var(--uxu-font-mono, monospace)',
              cursor: 'pointer',
            }}
          >
            {copied ? (
              <Check size={13} aria-hidden="true" />
            ) : (
              <Terminal size={13} aria-hidden="true" />
            )}
            <span>{copied ? (isTR ? 'Kopyalandı' : 'Copied') : 'CLI'}</span>
          </button>
        </div>
      </div>
    </div>
  </article>
  );
};
