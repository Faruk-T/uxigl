import React, { useState } from 'react';
import { FileCode2 } from 'lucide-react';
import skillIconsRegistry from './skillIcons.json';

export interface SkillIconProps {
  /** File path (e.g. `src/mesh/syncRules.ts`), extension (`ts`), or OS key (`ubuntu`) */
  name: string;
  /** Icon lookup scope */
  kind?: 'file' | 'os';
  /** Active theme mode for dark/light SVG variants */
  isDark?: boolean;
  /** Pixel width & height */
  size?: number;
  className?: string;
}

interface SkillIconRegistry {
  cdnBase: string;
  extensions: Record<string, string>;
  extensionsLight: Record<string, string>;
  os: Record<string, string>;
  osLight: Record<string, string>;
  defaultIcon: string;
  defaultIconLight: string;
}

const REGISTRY = skillIconsRegistry as SkillIconRegistry;

function extractExtension(input: string): string {
  const clean = input.trim().toLowerCase();
  const dotIdx = clean.lastIndexOf('.');
  return dotIdx >= 0 ? clean.slice(dotIdx + 1) : clean;
}

export function resolveSkillIconUrl(
  name: string,
  kind: 'file' | 'os' = 'file',
  isDark = true,
): string {
  const key = kind === 'os' ? name.trim().toLowerCase() : extractExtension(name);
  const iconId =
    kind === 'os'
      ? (!isDark && REGISTRY.osLight[key]) ||
        REGISTRY.os[key] ||
        (isDark ? REGISTRY.defaultIcon : REGISTRY.defaultIconLight)
      : (!isDark && REGISTRY.extensionsLight[key]) ||
        REGISTRY.extensions[key] ||
        (isDark ? REGISTRY.defaultIcon : REGISTRY.defaultIconLight);

  const theme = isDark ? 'dark' : 'light';
  return `${REGISTRY.cdnBase}?i=${iconId}&theme=${theme}`;
}

export const SkillIcon: React.FC<SkillIconProps> = ({
  name,
  kind = 'file',
  isDark = true,
  size = 16,
  className,
}) => {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const url = resolveSkillIconUrl(name, kind, isDark);

  if (failedUrl === url) {
    return (
      <FileCode2
        size={size}
        color="var(--ag-violet-text)"
        className={className}
        aria-hidden="true"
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
      data-skill-icon={name}
      onError={() => setFailedUrl(url)}
      style={{
        width: size,
        height: size,
        borderRadius: 4,
        flexShrink: 0,
        objectFit: 'contain',
      }}
    />
  );
};
