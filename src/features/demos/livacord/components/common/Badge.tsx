import type { ReactNode } from 'react';
import type { AccentTone } from '../../types';

interface BadgeProps {
  tone?: AccentTone;
  pulse?: boolean;
  children: ReactNode;
}

export function Badge({ tone = 'cyan', pulse = false, children }: BadgeProps) {
  return (
    <span className={`lc-badge lc-badge--${tone}`}>
      {pulse && <span className="pulse-dot" />}
      {children}
    </span>
  );
}
