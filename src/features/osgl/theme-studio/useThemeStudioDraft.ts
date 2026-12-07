import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ThemeContextContract, ThemePreferences } from '../../../core/contracts/ThemeContract';
import type { OSWallpaperId } from '../osglEngine';
import type {
  BgMode,
  FixedWindowSize,
  IconBgStyle,
  QualityMode,
  WindowControlsSide,
  WindowHeaderColorMode,
  WindowOpenMode,
} from '../types';
import type { OSThemeCategory, OSThemeStudioProps } from './themeStudioTypes';

export interface ThemeStudioDraftValues {
  wallpaper: OSWallpaperId;
  bgMode: BgMode;
  solidBgColor: string;
  bgGradColor1: string;
  bgGradColor2: string;
  customBgUrl: string;
  uploadedBgDataUrl: string;
  qualityMode: QualityMode;
  dockVisible: boolean;
  widgetsVisible: boolean;
  windowAnimation: boolean;
  windowControlsSide: WindowControlsSide;
  windowOpenMode: WindowOpenMode;
  fixedWindowSize: FixedWindowSize;
  windowHeaderColorMode: WindowHeaderColorMode;
  iconBgStyle: IconBgStyle;
  iconBgColor: string;
  iconGradColor1: string;
  iconGradColor2: string;
  iconColor: string;
  iconSizePx: number;
  iconGlyphScale: number;
  themePrefs: ThemePreferences;
}

function buildSnapshotFromProps(props: OSThemeStudioProps): ThemeStudioDraftValues {
  return {
    wallpaper: props.wallpaper,
    bgMode: props.bgMode,
    solidBgColor: props.solidBgColor,
    bgGradColor1: props.bgGradColor1,
    bgGradColor2: props.bgGradColor2,
    customBgUrl: props.customBgUrl,
    uploadedBgDataUrl: props.uploadedBgDataUrl,
    qualityMode: props.qualityMode,
    dockVisible: props.dockVisible,
    widgetsVisible: props.widgetsVisible,
    windowAnimation: props.windowAnimation,
    windowControlsSide: props.windowControlsSide ?? 'right',
    windowOpenMode: props.windowOpenMode ?? 'remember',
    fixedWindowSize: props.fixedWindowSize ?? { width: 1080, height: 720 },
    windowHeaderColorMode: props.windowHeaderColorMode ?? 'default',
    iconBgStyle: props.iconBgStyle,
    iconBgColor: props.iconBgColor ?? '',
    iconGradColor1: props.iconGradColor1 ?? '#0284c7',
    iconGradColor2: props.iconGradColor2 ?? '#4f46e5',
    iconColor: props.iconColor ?? '',
    iconSizePx: props.iconSizePx,
    iconGlyphScale: props.iconGlyphScale ?? 100,
    themePrefs: { ...props.theme.preferences },
  };
}

function areSnapshotsEqual(a: ThemeStudioDraftValues, b: ThemeStudioDraftValues): boolean {
  return (
    a.wallpaper === b.wallpaper &&
    a.bgMode === b.bgMode &&
    a.solidBgColor === b.solidBgColor &&
    a.bgGradColor1 === b.bgGradColor1 &&
    a.bgGradColor2 === b.bgGradColor2 &&
    a.customBgUrl === b.customBgUrl &&
    a.uploadedBgDataUrl === b.uploadedBgDataUrl &&
    a.qualityMode === b.qualityMode &&
    a.dockVisible === b.dockVisible &&
    a.widgetsVisible === b.widgetsVisible &&
    a.windowAnimation === b.windowAnimation &&
    a.windowControlsSide === b.windowControlsSide &&
    a.windowOpenMode === b.windowOpenMode &&
    a.fixedWindowSize.width === b.fixedWindowSize.width &&
    a.fixedWindowSize.height === b.fixedWindowSize.height &&
    a.windowHeaderColorMode === b.windowHeaderColorMode &&
    a.iconBgStyle === b.iconBgStyle &&
    a.iconBgColor === b.iconBgColor &&
    a.iconGradColor1 === b.iconGradColor1 &&
    a.iconGradColor2 === b.iconGradColor2 &&
    a.iconColor === b.iconColor &&
    a.iconSizePx === b.iconSizePx &&
    a.iconGlyphScale === b.iconGlyphScale &&
    a.themePrefs.mode === b.themePrefs.mode &&
    a.themePrefs.seedPalette === b.themePrefs.seedPalette &&
    a.themePrefs.workspaceShell === b.themePrefs.workspaceShell &&
    a.themePrefs.customRadiusPx === b.themePrefs.customRadiusPx &&
    a.themePrefs.glassIntensity === b.themePrefs.glassIntensity &&
    a.themePrefs.fontScale === b.themePrefs.fontScale &&
    a.themePrefs.fontFamilyPreset === b.themePrefs.fontFamilyPreset &&
    a.themePrefs.iconStyle === b.themePrefs.iconStyle &&
    a.themePrefs.iconFilled === b.themePrefs.iconFilled &&
    a.themePrefs.density === b.themePrefs.density &&
    a.themePrefs.reducedMotion === b.themePrefs.reducedMotion
  );
}

export function useThemeStudioDraft(props: OSThemeStudioProps) {
  const liveSnapshot = useMemo(() => buildSnapshotFromProps(props), [props]);
  const [draft, setDraft] = useState<ThemeStudioDraftValues>(liveSnapshot);
  const [savedNotice, setSavedNotice] = useState(false);

  const isDirty = useMemo(() => !areSnapshotsEqual(draft, liveSnapshot), [draft, liveSnapshot]);

  // Keep draft synced when clean and external props change
  useEffect(() => {
    if (!isDirty) {
      setDraft(liveSnapshot);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveSnapshot]);

  const updateDraft = useCallback(
    <K extends keyof ThemeStudioDraftValues>(key: K, value: ThemeStudioDraftValues[K]) => {
      setSavedNotice(false);
      setDraft((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const updateThemePref = useCallback(
    <K extends keyof ThemePreferences>(key: K, value: ThemePreferences[K]) => {
      setSavedNotice(false);
      setDraft((prev) => ({
        ...prev,
        themePrefs: { ...prev.themePrefs, [key]: value },
      }));
    },
    []
  );

  const draftTheme: ThemeContextContract = useMemo(
    () => ({
      ...props.theme,
      preferences: draft.themePrefs,
      setMode: (mode) => updateThemePref('mode', mode),
      toggleMode: () => updateThemePref('mode', draft.themePrefs.mode === 'dark' ? 'light' : 'dark'),
      setSeedPalette: (seedPalette) => updateThemePref('seedPalette', seedPalette),
      setCustomRadiusPx: (px) => updateThemePref('customRadiusPx', px),
      setDensity: (density) => updateThemePref('density', density),
      setFontScale: (scale) => updateThemePref('fontScale', scale),
      setFontFamilyPreset: (preset) => updateThemePref('fontFamilyPreset', preset),
      setIconStyle: (style) => updateThemePref('iconStyle', style),
      setIconFilled: (filled) => updateThemePref('iconFilled', filled),
      setGlassIntensity: (intensity) => updateThemePref('glassIntensity', intensity),
      setWorkspaceShell: (shell) => updateThemePref('workspaceShell', shell),
      setReducedMotion: (reduced) => updateThemePref('reducedMotion', reduced),
      resetPreferences: () => {
        setSavedNotice(false);
        setDraft((prev) => ({
          ...prev,
          themePrefs: {
            ...prev.themePrefs,
            mode: 'light',
            seedPalette: props.theme.availablePalettes[0]?.id ?? 'cupertino-blue',
            workspaceShell: 'auto',
            customRadiusPx: 12,
            glassIntensity: 84,
            fontScale: 100,
            fontFamilyPreset: 'inter-jakarta',
            iconStyle: 'rounded',
            iconFilled: false,
            density: 'comfortable',
            reducedMotion: false,
          },
        }));
      },
    }),
    [props.theme, draft.themePrefs, updateThemePref]
  );

  const saveChanges = useCallback(() => {
    if (draft.wallpaper !== props.wallpaper) props.setWallpaper(draft.wallpaper);
    if (draft.bgMode !== props.bgMode) props.setBgMode(draft.bgMode);
    if (draft.solidBgColor !== props.solidBgColor) props.setSolidBgColor(draft.solidBgColor);
    if (draft.bgGradColor1 !== props.bgGradColor1) props.setBgGradColor1(draft.bgGradColor1);
    if (draft.bgGradColor2 !== props.bgGradColor2) props.setBgGradColor2(draft.bgGradColor2);
    if (draft.customBgUrl !== props.customBgUrl) props.setCustomBgUrl(draft.customBgUrl);
    if (draft.uploadedBgDataUrl !== props.uploadedBgDataUrl) props.setUploadedBgDataUrl(draft.uploadedBgDataUrl);
    if (draft.qualityMode !== props.qualityMode) props.setQualityMode(draft.qualityMode);
    if (draft.dockVisible !== props.dockVisible) props.setDockVisible(draft.dockVisible);
    if (draft.widgetsVisible !== props.widgetsVisible) props.setWidgetsVisible(draft.widgetsVisible);
    if (draft.windowAnimation !== props.windowAnimation) props.setWindowAnimation(draft.windowAnimation);
    if (draft.windowControlsSide !== (props.windowControlsSide ?? 'right')) {
      props.setWindowControlsSide?.(draft.windowControlsSide);
    }
    if (draft.windowOpenMode !== (props.windowOpenMode ?? 'remember')) {
      props.setWindowOpenMode?.(draft.windowOpenMode);
    }
    const prevFixed = props.fixedWindowSize ?? { width: 1080, height: 720 };
    if (draft.fixedWindowSize.width !== prevFixed.width || draft.fixedWindowSize.height !== prevFixed.height) {
      props.setFixedWindowSize?.(draft.fixedWindowSize);
    }
    if (draft.windowHeaderColorMode !== (props.windowHeaderColorMode ?? 'default')) {
      props.setWindowHeaderColorMode?.(draft.windowHeaderColorMode);
    }
    if (draft.iconBgStyle !== props.iconBgStyle) props.setIconBgStyle(draft.iconBgStyle);
    if (draft.iconBgColor !== (props.iconBgColor ?? '')) props.setIconBgColor?.(draft.iconBgColor);
    if (draft.iconGradColor1 !== (props.iconGradColor1 ?? '#0284c7')) props.setIconGradColor1?.(draft.iconGradColor1);
    if (draft.iconGradColor2 !== (props.iconGradColor2 ?? '#4f46e5')) props.setIconGradColor2?.(draft.iconGradColor2);
    if (draft.iconColor !== (props.iconColor ?? '')) props.setIconColor?.(draft.iconColor);
    if (draft.iconSizePx !== props.iconSizePx) props.setIconSizePx(draft.iconSizePx);
    if (draft.iconGlyphScale !== (props.iconGlyphScale ?? 100)) props.setIconGlyphScale?.(draft.iconGlyphScale);

    const prevTp = props.theme.preferences;
    const nextTp = draft.themePrefs;
    if (nextTp.workspaceShell !== prevTp.workspaceShell && nextTp.workspaceShell) {
      props.theme.setWorkspaceShell(nextTp.workspaceShell);
    }
    if (nextTp.mode !== prevTp.mode) props.theme.setMode(nextTp.mode);
    if (nextTp.seedPalette !== prevTp.seedPalette) props.theme.setSeedPalette(nextTp.seedPalette);
    if (nextTp.customRadiusPx !== prevTp.customRadiusPx && typeof nextTp.customRadiusPx === 'number') {
      props.theme.setCustomRadiusPx(nextTp.customRadiusPx);
    }
    if (nextTp.glassIntensity !== prevTp.glassIntensity) props.theme.setGlassIntensity(nextTp.glassIntensity);
    if (nextTp.fontScale !== prevTp.fontScale) props.theme.setFontScale(nextTp.fontScale);
    if (nextTp.fontFamilyPreset !== prevTp.fontFamilyPreset && nextTp.fontFamilyPreset) {
      props.theme.setFontFamilyPreset(nextTp.fontFamilyPreset);
    }
    if (nextTp.iconStyle !== prevTp.iconStyle && nextTp.iconStyle) props.theme.setIconStyle(nextTp.iconStyle);
    if (nextTp.iconFilled !== prevTp.iconFilled && typeof nextTp.iconFilled === 'boolean') {
      props.theme.setIconFilled(nextTp.iconFilled);
    }
    if (nextTp.density !== prevTp.density) props.theme.setDensity(nextTp.density);
    if (nextTp.reducedMotion !== prevTp.reducedMotion) props.theme.setReducedMotion(nextTp.reducedMotion);

    setSavedNotice(true);
  }, [draft, props]);

  const discardChanges = useCallback(() => {
    setSavedNotice(false);
    setDraft(liveSnapshot);
  }, [liveSnapshot]);

  const resetTabToDefaults = useCallback((category: OSThemeCategory) => {
    setSavedNotice(false);
    setDraft((prev) => {
      switch (category) {
        case 'appearance':
          return {
            ...prev,
            themePrefs: {
              ...prev.themePrefs,
              mode: 'light',
              seedPalette: props.theme.availablePalettes[0]?.id ?? 'cupertino-blue',
              workspaceShell: 'auto',
              customRadiusPx: 12,
              glassIntensity: 84,
            },
          };
        case 'wallpaper':
          return {
            ...prev,
            wallpaper: 'dijios-oxford',
            bgMode: 'aurora',
            solidBgColor: '#0f172a',
            bgGradColor1: '#1d4ed8',
            bgGradColor2: '#06b6d4',
            customBgUrl: '',
            uploadedBgDataUrl: '',
          };
        case 'desktop':
          return { ...prev, dockVisible: true, widgetsVisible: true };
        case 'windows':
          return {
            ...prev,
            windowControlsSide: 'right',
            windowOpenMode: 'remember',
            fixedWindowSize: { width: 1080, height: 720 },
            windowHeaderColorMode: 'default',
          };
        case 'icons':
          return {
            ...prev,
            iconBgStyle: 'vivid',
            iconBgColor: '',
            iconGradColor1: '#0284c7',
            iconGradColor2: '#4f46e5',
            iconColor: '',
            iconSizePx: 60,
            iconGlyphScale: 100,
            themePrefs: {
              ...prev.themePrefs,
              fontScale: 100,
              iconStyle: 'rounded',
              iconFilled: false,
            },
          };
        case 'typography':
          return {
            ...prev,
            themePrefs: {
              ...prev.themePrefs,
              fontFamilyPreset: 'inter-jakarta',
              fontScale: 100,
              density: 'comfortable',
            },
          };
        case 'performance':
          return {
            ...prev,
            qualityMode: 'quality',
            windowAnimation: true,
            themePrefs: { ...prev.themePrefs, reducedMotion: false },
          };
        default:
          return prev;
      }
    });
  }, []);

  const draftProps: OSThemeStudioProps = useMemo(
    () => ({
      ...props,
      theme: draftTheme,
      wallpaper: draft.wallpaper,
      setWallpaper: (wp) => updateDraft('wallpaper', wp),
      bgMode: draft.bgMode,
      setBgMode: (m) => updateDraft('bgMode', m),
      solidBgColor: draft.solidBgColor,
      setSolidBgColor: (c) => updateDraft('solidBgColor', c),
      bgGradColor1: draft.bgGradColor1,
      setBgGradColor1: (c) => updateDraft('bgGradColor1', c),
      bgGradColor2: draft.bgGradColor2,
      setBgGradColor2: (c) => updateDraft('bgGradColor2', c),
      customBgUrl: draft.customBgUrl,
      setCustomBgUrl: (u) => updateDraft('customBgUrl', u),
      uploadedBgDataUrl: draft.uploadedBgDataUrl,
      setUploadedBgDataUrl: (u) => updateDraft('uploadedBgDataUrl', u),
      qualityMode: draft.qualityMode,
      setQualityMode: (q) => updateDraft('qualityMode', q),
      dockVisible: draft.dockVisible,
      setDockVisible: (v) => updateDraft('dockVisible', v),
      widgetsVisible: draft.widgetsVisible,
      setWidgetsVisible: (v) => updateDraft('widgetsVisible', v),
      windowAnimation: draft.windowAnimation,
      setWindowAnimation: (v) => updateDraft('windowAnimation', v),
      windowControlsSide: draft.windowControlsSide,
      setWindowControlsSide: props.setWindowControlsSide ? (s) => updateDraft('windowControlsSide', s) : undefined,
      windowOpenMode: draft.windowOpenMode,
      setWindowOpenMode: props.setWindowOpenMode ? (m) => updateDraft('windowOpenMode', m) : undefined,
      fixedWindowSize: draft.fixedWindowSize,
      setFixedWindowSize: props.setFixedWindowSize ? (s) => updateDraft('fixedWindowSize', s) : undefined,
      windowHeaderColorMode: draft.windowHeaderColorMode,
      setWindowHeaderColorMode: props.setWindowHeaderColorMode ? (m) => updateDraft('windowHeaderColorMode', m) : undefined,
      iconBgStyle: draft.iconBgStyle,
      setIconBgStyle: (s) => updateDraft('iconBgStyle', s),
      iconBgColor: draft.iconBgColor,
      setIconBgColor: props.setIconBgColor ? (c) => updateDraft('iconBgColor', c) : undefined,
      iconGradColor1: draft.iconGradColor1,
      setIconGradColor1: props.setIconGradColor1 ? (c) => updateDraft('iconGradColor1', c) : undefined,
      iconGradColor2: draft.iconGradColor2,
      setIconGradColor2: props.setIconGradColor2 ? (c) => updateDraft('iconGradColor2', c) : undefined,
      iconColor: draft.iconColor,
      setIconColor: props.setIconColor ? (c) => updateDraft('iconColor', c) : undefined,
      iconSizePx: draft.iconSizePx,
      setIconSizePx: (px) => updateDraft('iconSizePx', px),
      iconGlyphScale: draft.iconGlyphScale,
      setIconGlyphScale: props.setIconGlyphScale ? (pct) => updateDraft('iconGlyphScale', pct) : undefined,
    }),
    [props, draftTheme, draft, updateDraft]
  );

  return {
    draftProps,
    isDirty,
    savedNotice,
    saveChanges,
    discardChanges,
    resetTabToDefaults,
  };
}
