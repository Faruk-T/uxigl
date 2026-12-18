import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { buildDemoCollectionItems } from './DemoCollectionData';
import { DemoCollectionCard } from './DemoCollectionCard';
import type { DemoCollectionMarqueeProps } from './DemoCollectionTypes';
import './DemoCollectionMarquee.css';

const COPY_INDICES = [0, 1, 2] as const;
const MARQUEE_SPEED_PX_PER_SEC = 38;
const MANUAL_RESUME_DELAY_MS = 1400;
const DRAG_CLICK_THRESHOLD_PX = 6;

export const DemoCollectionMarquee: React.FC<DemoCollectionMarqueeProps> = ({
  isTR,
  isDark,
  isMobile,
  currentRadiusPx,
  colors,
  onNavigate,
}) => {
  const items = useMemo(() => buildDemoCollectionItems(isTR), [isTR]);

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  const setWidthRef = useRef<number>(0);
  const scrollFloatRef = useRef<number>(0);
  const initializedRef = useRef<boolean>(false);

  const isVisibleRef = useRef<boolean>(true);
  const isHoveredRef = useRef<boolean>(false);
  const isFocusedRef = useRef<boolean>(false);
  const isPointerDownRef = useRef<boolean>(false);
  const isManualPausedRef = useRef<boolean>(false);
  const resumeTimerRef = useRef<number | null>(null);

  const dragStartXRef = useRef<number>(0);
  const dragStartScrollRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);
  const suppressNextClickRef = useRef<boolean>(false);

  const [isDragging, setIsDragging] = useState<boolean>(false);

  const scheduleManualResume = useCallback(() => {
    isManualPausedRef.current = true;
    if (resumeTimerRef.current !== null) {
      window.clearTimeout(resumeTimerRef.current);
    }
    resumeTimerRef.current = window.setTimeout(() => {
      isManualPausedRef.current = false;
      const vp = viewportRef.current;
      if (vp) {
        scrollFloatRef.current = vp.scrollLeft;
      }
      resumeTimerRef.current = null;
    }, MANUAL_RESUME_DELAY_MS);
  }, []);

  const normalizeInfiniteScroll = useCallback(() => {
    const vp = viewportRef.current;
    const setW = setWidthRef.current;
    if (!vp || setW <= 0) return;

    if (vp.scrollLeft < setW * 0.5) {
      vp.scrollLeft += setW;
      scrollFloatRef.current = vp.scrollLeft;
    } else if (vp.scrollLeft >= setW * 1.5) {
      vp.scrollLeft -= setW;
      scrollFloatRef.current = vp.scrollLeft;
    }
  }, []);

  // Measure one full set width & initialize scroll position to the middle set
  useEffect(() => {
    const vp = viewportRef.current;
    const firstSet = firstSetRef.current;
    if (!vp || !firstSet) return;

    const measure = () => {
      const measured = firstSet.offsetWidth || Math.floor(vp.scrollWidth / 3);
      if (measured <= 0) return;
      setWidthRef.current = measured;
      if (!initializedRef.current) {
        initializedRef.current = true;
        vp.scrollLeft = measured;
        scrollFloatRef.current = measured;
      } else {
        normalizeInfiniteScroll();
      }
    };

    measure();

    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(firstSet);
    return () => ro.disconnect();
  }, [normalizeInfiniteScroll]);

  // Zero-idle-load visibility tracking + continuous smooth rAF infinite marquee
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    let rafId: number | null = null;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const vp = viewportRef.current;
      const shouldAdvance =
        vp &&
        setWidthRef.current > 0 &&
        isVisibleRef.current &&
        !isHoveredRef.current &&
        !isFocusedRef.current &&
        !isPointerDownRef.current &&
        !isManualPausedRef.current;

      if (shouldAdvance && vp) {
        if (Math.abs(vp.scrollLeft - scrollFloatRef.current) > 2) {
          scrollFloatRef.current = vp.scrollLeft;
        }
        scrollFloatRef.current += MARQUEE_SPEED_PX_PER_SEC * dt;
        vp.scrollLeft = scrollFloatRef.current;
        normalizeInfiniteScroll();
      }

      if (isVisibleRef.current) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const section = sectionRef.current;
    let io: IntersectionObserver | null = null;
    if (section && typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const visible = entries[0]?.isIntersecting ?? true;
          isVisibleRef.current = visible;
          if (visible) {
            startLoop();
          } else {
            stopLoop();
          }
        },
        { rootMargin: '120px 0px' }
      );
      io.observe(section);
    }

    startLoop();

    return () => {
      stopLoop();
      io?.disconnect();
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    };
  }, [normalizeInfiniteScroll]);

  // Mouse drag-to-swipe listeners
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const vp = viewportRef.current;
      if (!vp) return;
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > DRAG_CLICK_THRESHOLD_PX) {
        dragMovedRef.current = true;
      }
      vp.scrollLeft = dragStartScrollRef.current - dx;
      scrollFloatRef.current = vp.scrollLeft;
      normalizeInfiniteScroll();
    };

    const handleMouseUp = () => {
      isPointerDownRef.current = false;
      setIsDragging(false);
      if (dragMovedRef.current) {
        suppressNextClickRef.current = true;
      }
      scheduleManualResume();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, normalizeInfiniteScroll, scheduleManualResume]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement | null)?.closest('button')) return;
    const vp = viewportRef.current;
    if (!vp) return;

    isPointerDownRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartScrollRef.current = vp.scrollLeft;
    dragMovedRef.current = false;
    suppressNextClickRef.current = false;
    setIsDragging(true);
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressNextClickRef.current) {
      suppressNextClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleStep = (direction: -1 | 1) => {
    const vp = viewportRef.current;
    if (!vp) return;
    scheduleManualResume();
    const stepDistance = isMobile ? 326 : 460;
    vp.scrollBy({ left: direction * stepDistance, behavior: 'smooth' });
  };

  const navBtnStyle: React.CSSProperties = {
    border: `1px solid ${colors.border}`,
    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#FFFFFF',
    color: colors.text,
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
          marginBottom: 16,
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

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              className="uxi-demo-marquee-nav-btn"
              style={navBtnStyle}
              onClick={() => handleStep(-1)}
              aria-label={isTR ? 'Önceki demo' : 'Previous demo'}
              title={isTR ? 'Sola kaydır' : 'Scroll left'}
            >
              <ChevronLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="uxi-demo-marquee-nav-btn"
              style={navBtnStyle}
              onClick={() => handleStep(1)}
              aria-label={isTR ? 'Sonraki demo' : 'Next demo'}
              title={isTR ? 'Sağa kaydır' : 'Scroll right'}
            >
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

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
        onScroll={normalizeInfiniteScroll}
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
          if (viewportRef.current) {
            scrollFloatRef.current = viewportRef.current.scrollLeft;
          }
        }}
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        onTouchStart={() => {
          isPointerDownRef.current = true;
          if (resumeTimerRef.current !== null) {
            window.clearTimeout(resumeTimerRef.current);
          }
        }}
        onTouchEnd={() => {
          isPointerDownRef.current = false;
          scheduleManualResume();
        }}
        onTouchCancel={() => {
          isPointerDownRef.current = false;
          scheduleManualResume();
        }}
        onWheel={() => {
          scheduleManualResume();
        }}
        onFocus={() => {
          isFocusedRef.current = true;
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            isFocusedRef.current = false;
            if (viewportRef.current) {
              scrollFloatRef.current = viewportRef.current.scrollLeft;
            }
          }
        }}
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
                {items.map((item) => (
                  <DemoCollectionCard
                    key={`${copyIdx}-${item.id}`}
                    item={item}
                    isPrimaryCopy={isPrimaryCopy}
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
    </section>
  );
};
