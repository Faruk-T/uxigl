import type React from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseInfiniteMarqueeOptions {
  /** Auto-scroll speed in pixels per second. Defaults to 38. */
  speedPxPerSec?: number;
  /** Delay in ms before auto-scroll resumes after manual interaction. Defaults to 1400. */
  manualResumeDelayMs?: number;
  /** Minimum pointer travel in px to treat a mouse press as a drag instead of a click. */
  dragClickThresholdPx?: number;
}

export interface UseInfiniteMarqueeResult {
  sectionRef: React.RefObject<HTMLElement | null>;
  viewportRef: React.RefObject<HTMLDivElement | null>;
  firstSetRef: React.RefObject<HTMLDivElement | null>;
  isDragging: boolean;
  stepBy: (distancePx: number) => void;
  viewportHandlers: {
    onScroll: () => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => void;
    onClickCapture: (e: React.MouseEvent<HTMLDivElement>) => void;
    onTouchStart: () => void;
    onTouchEnd: () => void;
    onTouchCancel: () => void;
    onWheel: () => void;
    onFocus: () => void;
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => void;
  };
}

/**
 * Reusable bidirectional infinite marquee hook with native touch swipe,
 * trackpad/wheel scrolling, desktop mouse drag-to-swipe, and zero-idle-load
 * IntersectionObserver gating.
 *
 * Technique: Render 3 identical sets inside a `width: 100%` overflow-x scroll
 * viewport, initialize `scrollLeft` to the middle set (`setWidth`), and wrap
 * silently whenever `scrollLeft` crosses `< 0.5 * setWidth` or `>= 1.5 * setWidth`.
 */
export function useInfiniteMarquee(
  options: UseInfiniteMarqueeOptions = {}
): UseInfiniteMarqueeResult {
  const {
    speedPxPerSec = 38,
    manualResumeDelayMs = 1400,
    dragClickThresholdPx = 6,
  } = options;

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
      if (vp) scrollFloatRef.current = vp.scrollLeft;
      resumeTimerRef.current = null;
    }, manualResumeDelayMs);
  }, [manualResumeDelayMs]);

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

  // Measure single set width via ResizeObserver (no layout reads in rAF)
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

  // Zero-idle-load visibility tracking + smooth rAF auto-scroll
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
        scrollFloatRef.current += speedPxPerSec * dt;
        vp.scrollLeft = scrollFloatRef.current;
        normalizeInfiniteScroll();
      }

      rafId = isVisibleRef.current ? window.requestAnimationFrame(tick) : null;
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
          if (visible) startLoop();
          else stopLoop();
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
  }, [normalizeInfiniteScroll, speedPxPerSec]);

  // Mouse drag-to-swipe listeners
  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      const vp = viewportRef.current;
      if (!vp) return;
      const dx = e.clientX - dragStartXRef.current;
      if (Math.abs(dx) > dragClickThresholdPx) {
        dragMovedRef.current = true;
      }
      vp.scrollLeft = dragStartScrollRef.current - dx;
      scrollFloatRef.current = vp.scrollLeft;
      normalizeInfiniteScroll();
    };

    const handleMouseUp = () => {
      isPointerDownRef.current = false;
      setIsDragging(false);
      if (dragMovedRef.current) suppressNextClickRef.current = true;
      scheduleManualResume();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [dragClickThresholdPx, isDragging, normalizeInfiniteScroll, scheduleManualResume]);

  const stepBy = useCallback(
    (distancePx: number) => {
      const vp = viewportRef.current;
      if (!vp) return;
      scheduleManualResume();
      vp.scrollBy({ left: distancePx, behavior: 'smooth' });
    },
    [scheduleManualResume]
  );

  const viewportHandlers = {
    onScroll: normalizeInfiniteScroll,
    onMouseEnter: () => {
      isHoveredRef.current = true;
    },
    onMouseLeave: () => {
      isHoveredRef.current = false;
      if (viewportRef.current) {
        scrollFloatRef.current = viewportRef.current.scrollLeft;
      }
    },
    onMouseDown: (e: React.MouseEvent<HTMLDivElement>) => {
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
    },
    onClickCapture: (e: React.MouseEvent<HTMLDivElement>) => {
      if (!suppressNextClickRef.current) return;
      suppressNextClickRef.current = false;
      e.preventDefault();
      e.stopPropagation();
    },
    onTouchStart: () => {
      isPointerDownRef.current = true;
      if (resumeTimerRef.current !== null) {
        window.clearTimeout(resumeTimerRef.current);
      }
    },
    onTouchEnd: () => {
      isPointerDownRef.current = false;
      scheduleManualResume();
    },
    onTouchCancel: () => {
      isPointerDownRef.current = false;
      scheduleManualResume();
    },
    onWheel: () => {
      scheduleManualResume();
    },
    onFocus: () => {
      isFocusedRef.current = true;
    },
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        isFocusedRef.current = false;
        if (viewportRef.current) {
          scrollFloatRef.current = viewportRef.current.scrollLeft;
        }
      }
    },
  };

  return {
    sectionRef,
    viewportRef,
    firstSetRef,
    isDragging,
    stepBy,
    viewportHandlers,
  };
}
