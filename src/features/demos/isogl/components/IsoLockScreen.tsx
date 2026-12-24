import React, { useEffect, useRef, useState } from 'react';
import {
  GlassSlideToConfirm,
  pullPage,
  sweepFrom,
  sweepPage,
} from '../../../../components/liquid-glass';
import { getSpriteUrl } from '../engine/IsoTextureLoader';

export interface IsoLockScreenProps {
  brandName?: string;
  logoSrc?: string;
  onUnlock: () => void;
}

function formatClock(now: Date) {
  return {
    time: now.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    date: now.toLocaleDateString('tr-TR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }),
  };
}

/**
 * ============================================================================
 * IsoGL — LIQUID GLASS LOCK SCREEN (Slide to Unlock)
 * ============================================================================
 */
export const IsoLockScreen: React.FC<IsoLockScreenProps> = ({
  brandName = 'uxiGL',
  logoSrc,
  onUnlock,
}) => {
  const [clock, setClock] = useState(() => formatClock(new Date()));
  const sliderWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock(new Date())), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const wrap = sliderWrapRef.current;
    if (!wrap) return;
    const stop = pullPage(wrap);
    return () => stop?.();
  }, []);

  const handleUnlock = () => {
    const wrap = sliderWrapRef.current;
    if (wrap) {
      const started = sweepPage({
        ...sweepFrom(wrap),
        change: onUnlock,
        tune: { gather: 260, snap: 220, travel: 1050 },
      });
      if (started) return;
    }
    onUnlock();
  };

  const src = logoSrc ?? getSpriteUrl('iso-uxigl-logo');

  return (
    <div
      className="iso-login-backdrop"
      role="dialog"
      aria-label="Oturum Kilitli"
      data-testid="isogl-lock-screen"
      style={{
        backdropFilter: 'blur(24px) saturate(160%)',
        WebkitBackdropFilter: 'blur(24px) saturate(160%)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          padding: 24,
          textAlign: 'center',
          maxWidth: 360,
          width: '100%',
        }}
      >
        <img
          src={src}
          alt={`${brandName} Logo`}
          width={296}
          height={296}
          style={{
            objectFit: 'contain',
            marginBottom: -20,
            filter: 'drop-shadow(0 24px 36px rgba(15, 23, 42, 0.28))',
          }}
        />
        <div>
          <div
            style={{
              fontSize: 56,
              fontWeight: 800,
              letterSpacing: '-0.04em',
              lineHeight: 1,
              color: 'var(--iso-text)',
            }}
          >
            {clock.time}
          </div>
          <div
            style={{
              marginTop: 6,
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--iso-text-muted)',
              textTransform: 'capitalize',
            }}
          >
            {clock.date}
          </div>
        </div>
        <div
          ref={sliderWrapRef}
          style={{ width: '100%', maxWidth: 300, marginTop: 8 }}
        >
          <GlassSlideToConfirm
            size="lg"
            pendingLabel="Açılıyor"
            successLabel="Açıldı"
            onConfirm={handleUnlock}
          >
            Kilidi açmak için kaydırın
          </GlassSlideToConfirm>
        </div>
      </div>
    </div>
  );
};
