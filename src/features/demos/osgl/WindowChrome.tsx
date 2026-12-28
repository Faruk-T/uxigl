import React, { memo, useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { TrafficLights as CanonicalTrafficLights } from '../../osgl/WindowChrome';

export function TrafficLights({
  maximized,
  fullscreen = false,
  focused = true,
  controlsSide = 'right',
  pill = false,
  onClose,
  onMinimize,
  onMaximize,
  onFullscreen,
}: {
  maximized: boolean;
  fullscreen?: boolean;
  focused?: boolean;
  controlsSide?: 'left' | 'right';
  pill?: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFullscreen?: () => void;
}) {
  return (
    <CanonicalTrafficLights
      maximized={maximized}
      fullscreen={fullscreen}
      focused={focused}
      side={controlsSide}
      pill={pill}
      onClose={onClose}
      onMinimize={onMinimize}
      onMaximize={onMaximize}
      onFullscreen={onFullscreen}
    />
  );
}

export function ContextMenuItem({
  icon,
  label,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      data-menu-item="true"
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 9,
        padding: '6px 10px',
        borderRadius: 7,
        border: 'none',
        outline: 'none',
        background: 'transparent',
        color: 'inherit',
        fontSize: '0.8125rem',
        fontWeight: 400,
        letterSpacing: '-0.008em',
        cursor: 'pointer',
        textAlign: 'left',
        width: '100%',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.16)';
      }}
      onMouseLeave={(e) => {
        if (document.activeElement !== e.currentTarget) {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
      onFocus={(e) => {
        e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.16)';
      }}
      onBlur={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

export function ContextSubMenu({
  icon,
  label,
  isDark,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  isDark: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div
      style={{ position: 'relative', width: '100%' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight' && document.activeElement === triggerRef.current) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
          requestAnimationFrame(() => {
            const first = panelRef.current?.querySelector<HTMLButtonElement>('[data-menu-item="true"]');
            first?.focus();
          });
        } else if (e.key === 'ArrowLeft' && panelRef.current?.contains(document.activeElement)) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(false);
          triggerRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        data-menu-item="true"
        data-submenu-trigger="true"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 9,
          padding: '6px 10px',
          borderRadius: 7,
          border: 'none',
          outline: 'none',
          backgroundColor: open ? 'rgba(59, 130, 246, 0.16)' : 'transparent',
          color: 'inherit',
          fontSize: '0.8125rem',
          fontWeight: 400,
          letterSpacing: '-0.008em',
          cursor: 'pointer',
          textAlign: 'left',
          width: '100%',
        }}
        onFocus={(e) => {
          e.currentTarget.style.backgroundColor = 'rgba(59, 130, 246, 0.16)';
        }}
        onBlur={(e) => {
          if (!open) e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
          {icon}
          <span>{label}</span>
        </span>
        <ChevronRight size={13} style={{ opacity: 0.65, flexShrink: 0 }} />
      </button>

      {open && (
        <div
          ref={panelRef}
          data-submenu-panel="true"
          onClick={(e) => e.stopPropagation()}
          style={{
            position: 'absolute',
            top: -4,
            left: 'calc(100% + 4px)',
            minWidth: 210,
            padding: 6,
            borderRadius: 12,
            backgroundColor: isDark ? 'rgba(15, 23, 42, 0.94)' : 'rgba(255, 255, 255, 0.96)',
            color: isDark ? '#f8fafc' : '#0f172a',
            backdropFilter: 'blur(24px)',
            border: isDark ? '1px solid rgba(255,255,255,0.14)' : '1px solid rgba(15,23,42,0.12)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.32)',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
            zIndex: 2200,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export const MenuBarClock = memo(function MenuBarClock() {
  const [clock, setClock] = useState(() =>
    new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
  );
  useEffect(() => {
    const timer = setInterval(() => {
      setClock(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
    }, 30_000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span style={{ fontSize: '0.78125rem', fontWeight: 500, letterSpacing: '-0.01em', fontVariantNumeric: 'tabular-nums' }}>
      {clock}
    </span>
  );
});

