/**
 * Clears all uxiGL and OSGL persisted state from `window.localStorage`.
 *
 * Matches all uxiGL / OSGL key prefixes (`uxu.`, `uxigl.`, `uxigl_`, `uxigl-`,
 * `osgl.`, `osgl_`, `osgl-`, `macosgl.`) as well as known unscoped OSGL widget keys.
 */
const UXIGL_OSGL_KEY_PREFIXES = [
  'uxu.',
  'uxigl.',
  'uxigl_',
  'uxigl-',
  'osgl.',
  'osgl_',
  'osgl-',
  'macosgl.',
  'macosgl_',
  'macosgl-',
];

const UXIGL_OSGL_EXACT_KEYS = new Set([
  'clock_calendar_events',
  'daily_timeline_state',
  'focus_timer_state',
  'quick_notes_text',
  'todo_list_items',
]);

export function isUxiGLOSGLStorageKey(key: string): boolean {
  if (UXIGL_OSGL_EXACT_KEYS.has(key)) return true;
  const lower = key.toLowerCase();
  return UXIGL_OSGL_KEY_PREFIXES.some((prefix) => lower.startsWith(prefix));
}

export function clearUxiGLOSGLStorage(): string[] {
  if (typeof window === 'undefined' || !window.localStorage) return [];
  const removed: string[] = [];
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && isUxiGLOSGLStorageKey(key)) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      window.localStorage.removeItem(key);
      removed.push(key);
    }
  } catch {
    // ignore storage errors
  }
  return removed;
}
