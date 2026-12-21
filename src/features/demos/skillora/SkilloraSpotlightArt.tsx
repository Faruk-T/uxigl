import React from 'react';

export const SkilloraSpotlightArt: React.FC = () => (
  <svg
    viewBox="0 0 260 200"
    width="100%"
    height="196"
    role="img"
    aria-label="Isometric mobile UI composition preview"
    style={{ display: 'block', marginTop: 18 }}
  >
    <defs>
      <linearGradient id="sk-art-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#c8551d" />
        <stop offset="100%" stopColor="#e5874d" />
      </linearGradient>
    </defs>
    {/* Isometric phone frame */}
    <g transform="translate(18, 22) skewY(-8)">
      <rect x="0" y="0" width="76" height="140" rx="12" fill="#22201e" />
      <rect x="6" y="10" width="64" height="120" rx="8" fill="#fdfaf6" />
      <rect x="13" y="20" width="50" height="26" rx="5" fill="#f9e6dc" />
      <circle cx="24" cy="33" r="6" fill="url(#sk-art-grad)" />
      <rect x="34" y="28" width="22" height="4" rx="2" fill="#c8551d" />
      <rect x="34" y="36" width="14" height="3" rx="1.5" fill="#a89e95" />
      <line x1="14" y1="58" x2="62" y2="58" stroke="#e4ddd5" strokeWidth="1" />
      <rect x="14" y="66" width="22" height="22" rx="4" fill="#c8551d" />
      <rect x="40" y="66" width="22" height="22" rx="4" fill="#22201e" />
      <rect x="14" y="96" width="48" height="6" rx="3" fill="#ddd6cf" />
      <rect x="14" y="108" width="32" height="6" rx="3" fill="#e9e2db" />
    </g>

    {/* Floating UI card stack */}
    <g transform="translate(114, 18) skewY(6)">
      <rect x="0" y="14" width="54" height="66" rx="6" fill="#22201e" />
      <rect x="8" y="24" width="38" height="18" rx="3" fill="#c8551d" />
      <circle cx="16" cy="54" r="5" fill="#f5e6dc" />
      <rect x="26" y="51" width="20" height="4" rx="2" fill="#8b837c" />
      <rect x="8" y="66" width="30" height="4" rx="2" fill="#59524c" />

      <rect x="64" y="0" width="60" height="58" rx="6" fill="#ffffff" stroke="#d8cfc7" />
      <circle cx="80" cy="18" r="7" fill="url(#sk-art-grad)" />
      <rect x="92" y="14" width="24" height="4" rx="2" fill="#22201e" />
      <rect x="74" y="34" width="40" height="14" rx="3" fill="#f9e6dc" />

      <rect x="52" y="72" width="76" height="58" rx="6" fill="#ffffff" stroke="#d8cfc7" />
      <path d="M62 114 L78 96 L94 106 L114 84" fill="none" stroke="#c8551d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="114" cy="84" r="3.5" fill="#c8551d" />

      <rect x="4" y="92" width="40" height="46" rx="6" fill="#c8551d" />
      <rect x="12" y="102" width="24" height="24" rx="4" fill="#ffffff" fillOpacity="0.22" />
      <path d="M16 122 L28 106 L34 114" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    </g>
  </svg>
);
