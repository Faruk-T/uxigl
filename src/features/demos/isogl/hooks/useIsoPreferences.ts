import { useCallback, useEffect, useState } from 'react';
import type { IsoLabelVisibility, IsoLinkVisibility } from '../domain/types';

const PREFS_STORAGE_KEY = 'uxigl:isogl:prefs:v1';

const VALID_LABEL_MODES: readonly IsoLabelVisibility[] = [
  'hover',
  'always',
  'hidden',
];

const VALID_LINK_MODES: readonly IsoLinkVisibility[] = [
  'all',
  'hover',
  'selected',
  'hidden',
];

interface PersistedIsoPreferences {
  labelVisibility?: IsoLabelVisibility;
  linkVisibility?: IsoLinkVisibility;
}

function isValidLabelVisibility(value: unknown): value is IsoLabelVisibility {
  return (
    typeof value === 'string' &&
    VALID_LABEL_MODES.includes(value as IsoLabelVisibility)
  );
}

function isValidLinkVisibility(value: unknown): value is IsoLinkVisibility {
  return (
    typeof value === 'string' &&
    VALID_LINK_MODES.includes(value as IsoLinkVisibility)
  );
}

function loadPreferences(
  fallbackLabel: IsoLabelVisibility,
  fallbackLink: IsoLinkVisibility,
): { labelVisibility: IsoLabelVisibility; linkVisibility: IsoLinkVisibility } {
  if (typeof window === 'undefined') {
    return { labelVisibility: fallbackLabel, linkVisibility: fallbackLink };
  }
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) {
      return { labelVisibility: fallbackLabel, linkVisibility: fallbackLink };
    }
    const parsed = JSON.parse(raw) as PersistedIsoPreferences;
    return {
      labelVisibility: isValidLabelVisibility(parsed.labelVisibility)
        ? parsed.labelVisibility
        : fallbackLabel,
      linkVisibility: isValidLinkVisibility(parsed.linkVisibility)
        ? parsed.linkVisibility
        : fallbackLink,
    };
  } catch {
    // Ignore corrupt localStorage entries
  }
  return { labelVisibility: fallbackLabel, linkVisibility: fallbackLink };
}

/**
 * ============================================================================
 * IsoGL — PERSISTED USER VIEW PREFERENCES
 * ============================================================================
 */
export function useIsoPreferences(
  defaultLabelVisibility: IsoLabelVisibility = 'hover',
  defaultLinkVisibility: IsoLinkVisibility = 'all',
) {
  const [labelVisibility, setLabelVisibilityState] =
    useState<IsoLabelVisibility>(
      () =>
        loadPreferences(defaultLabelVisibility, defaultLinkVisibility)
          .labelVisibility,
    );
  const [linkVisibility, setLinkVisibilityState] =
    useState<IsoLinkVisibility>(
      () =>
        loadPreferences(defaultLabelVisibility, defaultLinkVisibility)
          .linkVisibility,
    );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedIsoPreferences = {
        labelVisibility,
        linkVisibility,
      };
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [labelVisibility, linkVisibility]);

  const setLabelVisibility = useCallback((mode: IsoLabelVisibility) => {
    setLabelVisibilityState(mode);
  }, []);

  const setLinkVisibility = useCallback((mode: IsoLinkVisibility) => {
    setLinkVisibilityState(mode);
  }, []);

  return {
    labelVisibility,
    setLabelVisibility,
    linkVisibility,
    setLinkVisibility,
  };
}
