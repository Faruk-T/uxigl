import React from 'react';
import type { AgoraMachineOs } from './agoraTypes';

export interface OsLogoProps {
  os?: AgoraMachineOs;
  size?: number;
  className?: string;
}

const OS_SVG_RENDERERS: Record<AgoraMachineOs, () => React.ReactNode> = {
  ubuntu: () => (
    <>
      <circle cx="12" cy="12" r="10" fill="#E95420" />
      <circle
        cx="12"
        cy="12"
        r="5.1"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
      />
      <circle cx="6.2" cy="12" r="1.85" fill="#FFFFFF" stroke="#E95420" strokeWidth="0.9" />
      <circle cx="14.9" cy="6.95" r="1.85" fill="#FFFFFF" stroke="#E95420" strokeWidth="0.9" />
      <circle cx="14.9" cy="17.05" r="1.85" fill="#FFFFFF" stroke="#E95420" strokeWidth="0.9" />
    </>
  ),
  windows: () => (
    <g fill="#0EA5E9">
      <rect x="3" y="3" width="8.3" height="8.3" rx="1.2" />
      <rect x="12.7" y="3" width="8.3" height="8.3" rx="1.2" />
      <rect x="3" y="12.7" width="8.3" height="8.3" rx="1.2" />
      <rect x="12.7" y="12.7" width="8.3" height="8.3" rx="1.2" />
    </g>
  ),
  macos: () => (
    <path
      fill="currentColor"
      d="M15.63 12.66c-.02-1.94 1.59-2.88 1.66-2.93-.91-1.33-2.32-1.51-2.82-1.53-1.19-.12-2.34.71-2.95.71-.61 0-1.55-.69-2.55-.67-1.31.02-2.52.76-3.19 1.93-1.37 2.38-.35 5.9.98 7.82.65.94 1.43 1.99 2.45 1.95.99-.04 1.36-.63 2.55-.63 1.19 0 1.52.63 2.56.61 1.06-.02 1.73-.96 2.37-1.9.75-1.09 1.05-2.15 1.07-2.2-.02-.01-2.11-.81-2.13-3.06Zm-1.94-5.78c.54-.65.91-1.56.81-2.47-.78.03-1.73.52-2.29 1.17-.5.58-.94 1.5-.82 2.39.87.07 1.76-.44 2.3-1.09Z"
    />
  ),
  linux: () => (
    <>
      {/* Penguin silhouette with theme-adaptive outline so it reads on dark & light */}
      <path
        d="M12 2.6c-2.35 0-3.85 1.65-3.85 4.25 0 1.25-.25 2.05-.95 3.35-.95 1.78-1.95 3.85-1.65 6.05.28 2.05 1.85 3.25 3.55 3.45h5.8c1.7-.2 3.27-1.4 3.55-3.45.3-2.2-.7-4.27-1.65-6.05-.7-1.3-.95-2.1-.95-3.35 0-2.6-1.5-4.25-3.85-4.25Z"
        fill="#1E293B"
        stroke="currentColor"
        strokeOpacity="0.32"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
      {/* Belly */}
      <ellipse cx="12" cy="14.3" rx="3.9" ry="4.4" fill="#F8FAFC" />
      {/* Eyes */}
      <circle cx="10.45" cy="7.2" r="1.25" fill="#F8FAFC" />
      <circle cx="13.55" cy="7.2" r="1.25" fill="#F8FAFC" />
      <circle cx="10.7" cy="7.25" r="0.6" fill="#0F172A" />
      <circle cx="13.3" cy="7.25" r="0.6" fill="#0F172A" />
      {/* Beak */}
      <path
        d="M10.1 9.05c.55-.45 3.25-.45 3.8 0 .25.2.05.85-.45 1.2-.55.38-2.35.38-2.9 0-.5-.35-.7-1-.45-1.2Z"
        fill="#F59E0B"
      />
      {/* Feet */}
      <ellipse cx="8.6" cy="19.9" rx="2.35" ry="1.15" fill="#F59E0B" />
      <ellipse cx="15.4" cy="19.9" rx="2.35" ry="1.15" fill="#F59E0B" />
    </>
  ),
  docker: () => (
    <g fill="#2496ED">
      {/* Container stack */}
      <rect x="6.6" y="7.1" width="2.4" height="2.2" rx="0.35" />
      <rect x="9.5" y="7.1" width="2.4" height="2.2" rx="0.35" />
      <rect x="12.4" y="7.1" width="2.4" height="2.2" rx="0.35" />
      <rect x="3.7" y="9.8" width="2.4" height="2.2" rx="0.35" />
      <rect x="6.6" y="9.8" width="2.4" height="2.2" rx="0.35" />
      <rect x="9.5" y="9.8" width="2.4" height="2.2" rx="0.35" />
      <rect x="12.4" y="9.8" width="2.4" height="2.2" rx="0.35" />
      <rect x="9.5" y="4.4" width="2.4" height="2.2" rx="0.35" />
      {/* Whale body */}
      <path d="M21.45 11.45c-.62-.42-1.78-.54-2.76-.34-.12-.9-.64-1.67-1.42-2.25l-.36-.27-.28.36c-.53.68-.69 1.85-.46 2.71-.34.19-.94.43-1.8.41H2.32c-.23 1.48.03 3.45 1.07 4.92 1.15 1.63 2.9 2.46 5.2 2.46 4.78 0 8.51-2.2 10.22-6.19.7.02 2.18.01 2.95-1.44.04-.08.16-.31.19-.36l-.5-.01Z" />
      <circle cx="5.9" cy="15.3" r="0.65" fill="#FFFFFF" opacity="0.9" />
    </g>
  ),
};

/**
 * Self-contained inline SVG OS logo component compatible with both Dark and Light
 * themes without relying on external PNG icon packs.
 */
export const OsLogo: React.FC<OsLogoProps> = ({
  os = 'ubuntu',
  size = 18,
  className,
}) => {
  const renderGlyph = OS_SVG_RENDERERS[os] ?? OS_SVG_RENDERERS.ubuntu;

  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
      data-os-logo={os}
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'inline-block',
        verticalAlign: 'middle',
      }}
    >
      {renderGlyph()}
    </svg>
  );
};
