import React, { useEffect, useState } from 'react';
import { GlassSlideToConfirm } from '../../../../components/liquid-glass';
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
  const [unlocking, setUnlocking] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock(new Date())), 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleUnlock = () => {
    if (unlocking) return;
    setUnlocking(true);
    window.setTimeout(onUnlock, 280);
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
        opacity: unlocking ? 0 : 1,
        transform: unlocking ? 'scale(1.06)' : 'scale(1)',
        transition:
          'opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'opacity, transform',
        pointerEvents: unlocking ? 'none' : 'auto',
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
        <div style={{ width: '100%', maxWidth: 300, marginTop: 8 }}>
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
