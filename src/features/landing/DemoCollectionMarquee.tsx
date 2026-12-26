import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useInfiniteMarquee } from '../../hooks/useInfiniteMarquee';
import { buildDemoCategories, buildDemoCollectionItems } from './DemoCollectionData';
import { DemoCollectionCard } from './DemoCollectionCard';
import type { DemoCategoryId, DemoCollectionMarqueeProps } from './DemoCollectionTypes';
import './DemoCollectionMarquee.css';

const COPY_INDICES = [0, 1, 2] as const;
/**
 * Scalability guardrail: Once the catalog grows beyond 20 demos, cap the
 * 3x-cloned marquee strip to featured highlights (max 14) so DOM node count
 * stays bounded, while all demos remain browsable in category/grid views.
 */
export const MAX_UNBOUNDED_MARQUEE_ITEMS = 24;
export const MARQUEE_FEATURED_CAP = 14;
const PRIORITY_CARD_COUNT = 3;

export const DemoCollectionMarquee: React.FC<DemoCollectionMarqueeProps> = ({
  isTR,
  isDark,
  isMobile,
  currentRadiusPx,
  colors,
  onNavigate,
}) => {
  const [activeCategory, setActiveCategory] = useState<DemoCategoryId>('all');
  const categories = useMemo(() => buildDemoCategories(isTR), [isTR]);
  const items = useMemo(() => buildDemoCollectionItems(isTR), [isTR]);

  const countsByCategory = useMemo(() => {
    const counts: Record<DemoCategoryId, number> = {
      all: items.length,
      enterprise: 0,
      project: 0,
      'ai-creative': 0,
      'agent-ops': 0,
      specialized: 0,
      landing: 0,
    };
    for (const item of items) counts[item.category] += 1;
    return counts;
  }, [items]);

  const filteredItems = useMemo(
    () => (activeCategory === 'all' ? items : items.filter((item) => item.category === activeCategory)),
    [activeCategory, items],
  );

  const isFiltered = activeCategory !== 'all';

  const marqueeItems = useMemo(() => {
    if (items.length <= MAX_UNBOUNDED_MARQUEE_ITEMS) return items;
    const featured = items.filter((item) => item.featured !== false);
    return featured.slice(0, MARQUEE_FEATURED_CAP);
  }, [items]);

  const {
    sectionRef,
    viewportRef,
    firstSetRef,
    isDragging,
    stepBy,
    viewportHandlers,
  } = useInfiniteMarquee();

  const stepDistance = isMobile ? 326 : 460;
  const navBtnStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
    color: colors.text,
  };

  const inactiveTabStyle: React.CSSProperties = {
    borderColor: colors.border,
    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.04)' : '#FFFFFF',
    color: colors.muted,
  };

  return (
    <section
      id="demos"
      ref={sectionRef}
      style={{
        width: '100%',
        margin: isMobile ? '4px 0 34px' : '8px 0 48px',
        textAlign: 'left',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1260,
          marginInline: 'auto',
          padding: isMobile ? '0 18px' : '0 28px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 14,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#38BDF8',
              marginBottom: 6,
            }}
          >
            {isTR ? 'İKİ FARKLI ARAYÜZ YAKLAŞIMI' : 'TWO DISTINCT UI PARADIGMS'}
          </div>
          <h2
            style={{
              margin: 0,
              fontSize: isMobile ? 22 : 28,
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: colors.text,
            }}
          >
            {isTR ? 'uxiGL Canlı Demo Koleksiyonu' : 'uxiGL Live Demo Collection'}
          </h2>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ fontSize: 13.5, color: colors.muted }}>
            {isTR
              ? 'Aynı uxiGL çekirdeği ile üretilmiş yoğun kurumsal ve ferah clean UI demoları'
              : 'Dense enterprise cockpit & spacious clean UI demos built with the same uxiGL core'}
          </div>

          {!isFiltered && (
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className="uxi-demo-marquee-nav-btn"
                style={navBtnStyle}
                onClick={() => stepBy(-stepDistance)}
                aria-label={isTR ? 'Önceki demo' : 'Previous demo'}
                title={isTR ? 'Sola kaydır' : 'Scroll left'}
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="uxi-demo-marquee-nav-btn"
                style={navBtnStyle}
                onClick={() => stepBy(stepDistance)}
                aria-label={isTR ? 'Sonraki demo' : 'Next demo'}
                title={isTR ? 'Sağa kaydır' : 'Scroll right'}
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div
        className="uxi-demo-category-bar"
        role="tablist"
        aria-label={isTR ? 'Demo türleri' : 'Demo categories'}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`demo-category-${cat.id}`}
              className={`uxi-demo-category-btn${isActive ? ' is-active' : ''}`}
              style={isActive ? undefined : inactiveTabStyle}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="uxi-demo-category-count">{countsByCategory[cat.id]}</span>
            </button>
          );
        })}
      </div>

      {isFiltered ? (
        <div
          data-testid="demo-collection-filtered-grid"
          role="tabpanel"
          className="uxi-demo-filtered-grid"
        >
          {filteredItems.map((item) => (
            <DemoCollectionCard
              key={item.id}
              item={item}
              isPrimaryCopy
              isTR={isTR}
              isDark={isDark}
              isMobile={isMobile}
              currentRadiusPx={currentRadiusPx}
              colors={colors}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      ) : (
        <div
          ref={viewportRef}
          data-testid="demo-collection-marquee"
          role="region"
          aria-label={
            isTR
              ? 'uxiGL Canlı Demo Koleksiyonu kaydırılabilir vitrin'
              : 'uxiGL Live Demo Collection scrollable showcase'
          }
          className={`uxi-demo-marquee-viewport${isDragging ? ' is-dragging' : ''}`}
          {...viewportHandlers}
        >
          <div className="uxi-demo-marquee-track">
            {COPY_INDICES.map((copyIdx) => {
              const isPrimaryCopy = copyIdx === 1;
              return (
                <div
                  key={copyIdx}
                  ref={copyIdx === 0 ? firstSetRef : undefined}
                  className="uxi-demo-marquee-set"
                  aria-hidden={isPrimaryCopy ? undefined : true}
                >
                  {marqueeItems.map((item, idx) => (
                    <DemoCollectionCard
                      key={`${copyIdx}-${item.id}`}
                      item={item}
                      isPrimaryCopy={isPrimaryCopy}
                      isPriority={isPrimaryCopy && idx < PRIORITY_CARD_COUNT}
                      isTR={isTR}
                      isDark={isDark}
                      isMobile={isMobile}
                      currentRadiusPx={currentRadiusPx}
                      colors={colors}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};
