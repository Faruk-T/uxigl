import type { ThemeMode } from './types';

const MOCKUP_THEME_MAP: Record<string, { readonly dark: string; readonly light: string }> = {
  '/demos/livacord/mockup/01-login-standalone.jpg': {
    dark: '/demos/livacord/mockup/01-login-standalone.jpg',
    light: '/demos/livacord/mockup/01-login-standalone-light.jpg',
  },
  '/demos/livacord/mockup/02-workspace-screenshare-stage.jpg': {
    dark: '/demos/livacord/mockup/02-workspace-screenshare-stage.jpg',
    light: '/demos/livacord/mockup/02-workspace-screenshare-stage-light.jpg',
  },
  '/demos/livacord/mockup/03-voice-grid-p2p-moderation.jpg': {
    dark: '/demos/livacord/mockup/03-voice-grid-p2p-moderation.jpg',
    light: '/demos/livacord/mockup/03-voice-grid-p2p-moderation-light.jpg',
  },
  '/demos/livacord/mockup/04-embedded-host-mode.jpg': {
    dark: '/demos/livacord/mockup/04-embedded-host-mode-dark.jpg',
    light: '/demos/livacord/mockup/04-embedded-host-mode.jpg',
  },
  '/demos/livacord/mockup/05-rbac-modals-and-403.jpg': {
    dark: '/demos/livacord/mockup/05-rbac-modals-and-403.jpg',
    light: '/demos/livacord/mockup/05-rbac-modals-and-403-light.jpg',
  },
};

export function resolveThemedMockup(baseSrc: string, theme: ThemeMode): string {
  return MOCKUP_THEME_MAP[baseSrc]?.[theme] ?? baseSrc;
}
