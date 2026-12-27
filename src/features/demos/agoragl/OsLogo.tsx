import React, { useState } from 'react';
import { GoogleIcon } from '../../../components/primitives';
import osLogosRegistry from './osLogos.json';
import type { AgoraMachineOs } from './agoraTypes';

interface OsLogoEntry {
  code: string;
  skillIcon?: string;
  fallbackIcon: string;
}

interface OsLogosRegistry {
  cdnBase: string;
  logos: Record<string, OsLogoEntry>;
}

const REGISTRY = osLogosRegistry as OsLogosRegistry;
const SKILL_ICONS_BASE = 'https://cdn.jsdelivr.net/gh/LelouchFR/skill-icons@main/icons';

export function resolveOsLogoUrl(os: AgoraMachineOs = 'ubuntu', size = 20): string {
  const entry = REGISTRY.logos[os] ?? REGISTRY.logos.ubuntu;
  if (entry?.skillIcon) {
    return `${SKILL_ICONS_BASE}/${entry.skillIcon}.svg`;
  }
  const bucket = size > 32 ? '128x128' : '64x64';
  return `${REGISTRY.cdnBase}/${bucket}/${entry?.code ?? 'UBT'}.png`;
}

export interface OsLogoProps {
  os?: AgoraMachineOs;
  size?: number;
  className?: string;
}

/**
 * SOLID OS logo component backed by the declarative `osLogos.json` registry
 * (`ngeenx/operating-system-logos`) with automatic Material Icon fallback.
 */
export const OsLogo: React.FC<OsLogoProps> = ({
  os = 'ubuntu',
  size = 18,
  className,
}) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const entry = REGISTRY.logos[os] ?? REGISTRY.logos.ubuntu;
  const url = resolveOsLogoUrl(os, size);

  if (failedUrl === url) {
    return (
      <GoogleIcon
        name={entry?.fallbackIcon ?? 'dns'}
        size={size}
        className={className}
      />
    );
  }

  return (
    <img
      src={url}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      aria-hidden="true"
      className={className}
      data-os-logo={os}
      onError={() => setFailedUrl(url)}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        flexShrink: 0,
        borderRadius: 3,
      }}
    />
  );
};
