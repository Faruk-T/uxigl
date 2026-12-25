import { useCallback, useEffect, useState } from 'react';
import type {
  FixedWindowSize,
  WindowControlsSide,
  WindowHeaderColorMode,
  WindowOpenMode,
} from '../../../osgl/types';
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

const VALID_CONTROLS_SIDES: readonly WindowControlsSide[] = ['left', 'right'];
const VALID_OPEN_MODES: readonly WindowOpenMode[] = [
  'maximized',
  'optimum',
  'remember',
  'fixed',
];
const VALID_HEADER_COLOR_MODES: readonly WindowHeaderColorMode[] = [
  'default',
  'full',
  'right-gradient',
  'left-gradient',
  'soft-gradient',
];

export interface IsoWindowPreferences {
  windowControlsSide: WindowControlsSide;
  windowOpenMode: WindowOpenMode;
  fixedWindowSize: FixedWindowSize;
  windowHeaderColorMode: WindowHeaderColorMode;
  windowSnapEnabled: boolean;
}

export const DEFAULT_ISO_WINDOW_PREFERENCES: IsoWindowPreferences = {
  windowControlsSide: 'right',
  windowOpenMode: 'optimum',
  fixedWindowSize: { width: 1080, height: 720 },
  windowHeaderColorMode: 'soft-gradient',
  windowSnapEnabled: true,
};

interface PersistedIsoPreferences {
  labelVisibility?: IsoLabelVisibility;
  linkVisibility?: IsoLinkVisibility;
  windowPrefs?: Partial<IsoWindowPreferences>;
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

function sanitizeWindowPrefs(
  raw?: Partial<IsoWindowPreferences>,
): IsoWindowPreferences {
  if (!raw || typeof raw !== 'object') {
    return DEFAULT_ISO_WINDOW_PREFERENCES;
  }
  const fixedW = raw.fixedWindowSize?.width;
  const fixedH = raw.fixedWindowSize?.height;
  return {
    windowControlsSide:
      typeof raw.windowControlsSide === 'string' &&
      VALID_CONTROLS_SIDES.includes(raw.windowControlsSide)
        ? raw.windowControlsSide
        : DEFAULT_ISO_WINDOW_PREFERENCES.windowControlsSide,
    windowOpenMode:
      typeof raw.windowOpenMode === 'string' &&
      VALID_OPEN_MODES.includes(raw.windowOpenMode)
        ? raw.windowOpenMode
        : DEFAULT_ISO_WINDOW_PREFERENCES.windowOpenMode,
    fixedWindowSize: {
      width:
        typeof fixedW === 'number' && Number.isFinite(fixedW)
          ? Math.max(420, Math.min(2400, Math.round(fixedW)))
          : DEFAULT_ISO_WINDOW_PREFERENCES.fixedWindowSize.width,
      height:
        typeof fixedH === 'number' && Number.isFinite(fixedH)
          ? Math.max(320, Math.min(1600, Math.round(fixedH)))
          : DEFAULT_ISO_WINDOW_PREFERENCES.fixedWindowSize.height,
    },
    windowHeaderColorMode:
      typeof raw.windowHeaderColorMode === 'string' &&
      VALID_HEADER_COLOR_MODES.includes(raw.windowHeaderColorMode)
        ? raw.windowHeaderColorMode
        : DEFAULT_ISO_WINDOW_PREFERENCES.windowHeaderColorMode,
    windowSnapEnabled:
      typeof raw.windowSnapEnabled === 'boolean'
        ? raw.windowSnapEnabled
        : DEFAULT_ISO_WINDOW_PREFERENCES.windowSnapEnabled,
  };
}

function loadPreferences(
  fallbackLabel: IsoLabelVisibility,
  fallbackLink: IsoLinkVisibility,
): {
  labelVisibility: IsoLabelVisibility;
  linkVisibility: IsoLinkVisibility;
  windowPrefs: IsoWindowPreferences;
} {
  if (typeof window === 'undefined') {
    return {
      labelVisibility: fallbackLabel,
      linkVisibility: fallbackLink,
      windowPrefs: DEFAULT_ISO_WINDOW_PREFERENCES,
    };
  }
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) {
      return {
        labelVisibility: fallbackLabel,
        linkVisibility: fallbackLink,
        windowPrefs: DEFAULT_ISO_WINDOW_PREFERENCES,
      };
    }
    const parsed = JSON.parse(raw) as PersistedIsoPreferences;
    return {
      labelVisibility: isValidLabelVisibility(parsed.labelVisibility)
        ? parsed.labelVisibility
        : fallbackLabel,
      linkVisibility: isValidLinkVisibility(parsed.linkVisibility)
        ? parsed.linkVisibility
        : fallbackLink,
      windowPrefs: sanitizeWindowPrefs(parsed.windowPrefs),
    };
  } catch {
    // Ignore corrupt localStorage entries
  }
  return {
    labelVisibility: fallbackLabel,
    linkVisibility: fallbackLink,
    windowPrefs: DEFAULT_ISO_WINDOW_PREFERENCES,
  };
}

/**
 * ============================================================================
 * IsoGL — PERSISTED USER VIEW & WINDOW PREFERENCES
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
  const [windowPrefs, setWindowPrefs] = useState<IsoWindowPreferences>(
    () =>
      loadPreferences(defaultLabelVisibility, defaultLinkVisibility)
        .windowPrefs,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const payload: PersistedIsoPreferences = {
        labelVisibility,
        linkVisibility,
        windowPrefs,
      };
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [labelVisibility, linkVisibility, windowPrefs]);

  const setLabelVisibility = useCallback((mode: IsoLabelVisibility) => {
    setLabelVisibilityState(mode);
  }, []);

  const setLinkVisibility = useCallback((mode: IsoLinkVisibility) => {
    setLinkVisibilityState(mode);
  }, []);

  const updateWindowPrefs = useCallback(
    (patch: Partial<IsoWindowPreferences>) => {
      setWindowPrefs((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  return {
    labelVisibility,
    setLabelVisibility,
    linkVisibility,
    setLinkVisibility,
    windowPrefs,
    updateWindowPrefs,
  };
}
