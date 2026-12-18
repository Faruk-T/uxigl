import React from 'react';
import { Badge, Button } from '../../components/primitives';
import { RouteService } from '../../core/services/RouteService';
import type {
  DemoCollectionColors,
  DemoCollectionItem,
} from './DemoCollectionTypes';

export interface DemoCollectionCardProps {
  item: DemoCollectionItem;
  isPrimaryCopy: boolean;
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
  isTR,
  isDark,
  isMobile,
  currentRadiusPx,
  colors,
  onNavigate,
}) => (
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
          gap: 10,
          paddingTop: 6,
        }}
      >
        <code style={{ fontSize: 12, color: colors.muted }}>{item.href}</code>
        <Button
          variant={item.ctaVariant}
          size="sm"
          tabIndex={isPrimaryCopy ? undefined : -1}
          onClick={() => onNavigate(item.sectionId, item.subItemId)}
        >
          {isTR ? 'Demoyu Aç →' : 'Launch Demo →'}
        </Button>
      </div>
    </div>
  </article>
);
