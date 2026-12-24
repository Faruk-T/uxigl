import { useCallback, useEffect, useState } from 'react';
import type { IsoLabelVisibility } from '../domain/types';

const PREFS_STORAGE_KEY = 'uxigl:isogl:prefs:v1';

const VALID_LABEL_MODES: readonly IsoLabelVisibility[] = [
  'hover',
  'always',
  'hidden',
];

interface PersistedIsoPreferences {
  labelVisibility?: IsoLabelVisibility;
}

function isValidLabelVisibility(value: unknown): value is IsoLabelVisibility {
  return (
    typeof value === 'string' &&
    VALID_LABEL_MODES.includes(value as IsoLabelVisibility)
  );
}

function loadLabelVisibility(fallback: IsoLabelVisibility): IsoLabelVisibility {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as PersistedIsoPreferences;
    if (isValidLabelVisibility(parsed.labelVisibility)) {
      return parsed.labelVisibility;
    }
  } catch {
    // Ignore corrupt localStorage entries
  }
  return fallback;
}

/**
 * ============================================================================
 * IsoGL — PERSISTED USER VIEW PREFERENCES
 * ============================================================================
 */
export function useIsoPreferences(
  defaultLabelVisibility: IsoLabelVisibility = 'hover',
) {
  const [labelVisibility, setLabelVisibilityState] =
    useState<IsoLabelVisibility>(() =>
      loadLabelVisibility(defaultLabelVisibility),
    );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedIsoPreferences = { labelVisibility };
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [labelVisibility]);

  const setLabelVisibility = useCallback((mode: IsoLabelVisibility) => {
    setLabelVisibilityState(mode);
  }, []);

  return {
    labelVisibility,
    setLabelVisibility,
  };
}
