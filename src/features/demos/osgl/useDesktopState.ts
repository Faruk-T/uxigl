import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTheme } from '../../../providers/ThemeProvider';
import { useToast } from '../../../providers/ToastProvider';
import {
  OS_WALLPAPERS,
  startOSWebGLWallpaper,
  type OSWallpaperId,
} from '../OSGLEngine';
import {
  createDesktopFolderState,
  dissolveDesktopFolderState,
  moveAppsIntoFolderState,
  recolorDesktopFolderState,
  removeAppFromFolderState,
  renameDesktopFolderState,
  sanitizePersistedFolders,
  setFolderAppsState,
  updateDesktopFolderIconState,
  type DesktopFolderIconPatch,
} from '../../osgl/desktopFoldersAndDock';
import type { ItemContextMenuState } from '../../osgl/useFoldersAndDockState';
import { getLogicalViewportSize } from '../../osgl/displayScaleUtils';
import {
  computeOptimizedWidgetLayout,
  type WidgetOptimizeLayoutMode,
} from '../../osgl/widgetLayout';
import { DESKTOP_WIDGET_ORDER } from './widgets/renderWidgetCard';
import {
  DEFAULT_ENABLED_WIDGETS,
  DEFAULT_WIDGET_SIZES,
  DOCK_APP_IDS,
  ENTERPRISE_APPS,
  OSGL_STATE_KEY,
  getDefaultWidgetPositions,
  loadOSGLState,
  type BgMode,
  type DesktopFolder,
  type DesktopWidgetId,
  type EnterpriseOSApp,
  type FixedWindowSize,
  type IconBgStyle,
  type QualityMode,
  type WidgetPosition,
  type WidgetSize,
  type WindowControlsSide,
  type WindowHeaderColorMode,
  type WindowMinimizeAnimation,
  type WindowOpenMode,
} from './types';
import type { WidgetUserPrefs } from './widgets/widgetCustomization';
import { FULLBLEED_APP_IDS, useWindowManager } from './useWindowManager';
import { computeDesktopAppearance, useOSGLPersistence } from './useDesktopPersistence';

export { FULLBLEED_APP_IDS };

export function useDesktopState(initialWallpaper: OSWallpaperId) {
  const {
    preferences,
    resolvedMode,
    activePalette,
    availablePalettes,
    availableFontPresets,
    setMode,
    setSeedPalette,
    setFontFamilyPreset,
    setFontScale,
    setGlassIntensity,
    setIconStyle,
    setIconFilled,
    setCustomRadiusPx,
    setWorkspaceShell,
    setWebglEnabled,
    resetPreferences,
  } = useTheme();
  const isDark = resolvedMode === 'dark';
  const paletteTokens = isDark ? activePalette.dark : activePalette.light;
  const { notify } = useToast();

  const savedState = useMemo(() => loadOSGLState(), []);

  const [locale, setLocale] = useState<'tr' | 'en'>(savedState?.locale ?? 'tr');
  const [wallpaper, setWallpaper] = useState<OSWallpaperId>(
    savedState?.wallpaper ?? initialWallpaper
  );
  const [bgMode, setBgMode] = useState<BgMode>(savedState?.bgMode ?? 'aurora');
  const [solidBgColor, setSolidBgColor] = useState<string>(
    savedState?.solidBgColor ?? '#0f172a'
  );
  const [bgGradColor1, setBgGradColor1] = useState<string>(
    savedState?.bgGradColor1 ?? '#0f172a'
  );
  const [bgGradColor2, setBgGradColor2] = useState<string>(
    savedState?.bgGradColor2 ?? '#4f46e5'
  );
  const [customBgUrl, setCustomBgUrl] = useState(savedState?.customBgUrl ?? '');
  const [uploadedBgDataUrl, setUploadedBgDataUrl] = useState<string>(
    savedState?.uploadedBgDataUrl ?? ''
  );
  const [qualityMode, setQualityModeState] = useState<QualityMode>(() =>
    preferences.webglEnabled ? 'quality' : 'performance'
  );
  const setQualityMode = useCallback(
    (next: QualityMode) => {
      setQualityModeState(next);
      setWebglEnabled(next === 'quality');
    },
    [setWebglEnabled]
  );
  useEffect(() => {
    const synced: QualityMode = preferences.webglEnabled ? 'quality' : 'performance';
    setQualityModeState((prev) => (prev === synced ? prev : synced));
  }, [preferences.webglEnabled]);
  const [dockVisible, setDockVisible] = useState<boolean>(savedState?.dockVisible ?? true);
  const [dockAppIds, setDockAppIds] = useState<string[]>(() =>
    Array.isArray(savedState?.dockAppIds) && savedState.dockAppIds.length > 0
      ? savedState.dockAppIds
      : [...DOCK_APP_IDS]
  );
  const togglePinToDock = (appId: string) => {
    const appLabel = ENTERPRISE_APPS.find((a) => a.id === appId)?.shortLabel ?? appId;
    setDockAppIds((prev) => {
      const exists = prev.includes(appId);
      const next = exists ? prev.filter((id) => id !== appId) : [...prev, appId];
      notify({
        title: exists
          ? locale === 'tr'
            ? "Dock'tan Çıkarıldı"
            : 'Removed from Dock'
          : locale === 'tr'
          ? "Dock'ta Tutuldu"
          : 'Kept in Dock',
        description: appLabel,
        tone: 'info',
      });
      return next;
    });
  };
  const reorderDockApps = (
    fromId: string,
    toId: string,
    position: 'before' | 'after' = 'before'
  ) => {
    if (fromId === toId) return;
    setDockAppIds((prev) => {
      const next = [...prev];
      if (!next.includes(fromId)) next.push(fromId);
      if (!next.includes(toId)) next.push(toId);
      const fromIdx = next.indexOf(fromId);
      if (fromIdx === -1) return prev;
      next.splice(fromIdx, 1);
      const toIdx = next.indexOf(toId);
      if (toIdx === -1) return prev;
      const insertIdx = position === 'after' ? toIdx + 1 : toIdx;
      next.splice(insertIdx, 0, fromId);
      return next;
    });
  };
  const resetDockToDefault = () => {
    setDockAppIds([...DOCK_APP_IDS]);
    notify({
      title: locale === 'tr' ? 'Dock Varsayılana Döndü' : 'Dock Reset to Default',
      description: locale === 'tr' ? 'Varsayılan alt çubuk simgeleri yüklendi.' : 'Default Dock icons restored.',
      tone: 'info',
    });
  };
  const [dockCustomizerOpen, setDockCustomizerOpen] = useState(false);
  const [widgetsVisible, setWidgetsVisible] = useState<boolean>(savedState?.widgetsVisible ?? true);
  const [enabledWidgets, setEnabledWidgets] = useState<Record<DesktopWidgetId, boolean>>(() => ({
    ...DEFAULT_ENABLED_WIDGETS,
    ...(savedState?.enabledWidgets ?? {}),
  }));
  const toggleWidgetItem = (id: DesktopWidgetId) => {
    setEnabledWidgets((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const displayScaleFactor = Math.max(
    1,
    Math.min(1.5, (preferences.displayScale ?? 100) / 100)
  );
  const [widgetPositions, setWidgetPositions] = useState<
    Record<DesktopWidgetId, WidgetPosition>
  >(() => ({
    ...getDefaultWidgetPositions(getLogicalViewportSize(displayScaleFactor).w),
    ...(savedState?.widgetPositions ?? {}),
  }));
  const updateWidgetPosition = (id: DesktopWidgetId, pos: WidgetPosition) => {
    setWidgetPositions((prev) => ({ ...prev, [id]: pos }));
  };
  const [widgetSizes, setWidgetSizes] = useState<
    Record<DesktopWidgetId, WidgetSize>
  >(() => ({
    ...DEFAULT_WIDGET_SIZES,
    ...(savedState?.widgetSizes ?? {}),
  }));
  const updateWidgetSize = (id: DesktopWidgetId, size: WidgetSize) => {
    setWidgetSizes((prev) => ({ ...prev, [id]: size }));
  };
  const [widgetUserPrefs, setWidgetUserPrefs] = useState<
    Partial<Record<DesktopWidgetId, WidgetUserPrefs>>
  >(() => savedState?.widgetUserPrefs ?? {});
  const updateWidgetUserPrefs = (id: DesktopWidgetId, patch: Partial<WidgetUserPrefs>) => {
    setWidgetUserPrefs((prev) => ({
      ...prev,
      [id]: { ...(prev[id] ?? {}), ...patch },
    }));
  };
  const resetSingleWidgetPrefs = (id: DesktopWidgetId) => {
    setWidgetUserPrefs((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setWidgetSizes((prev) => ({ ...prev, [id]: DEFAULT_WIDGET_SIZES[id] }));
  };
  const resetWidgetPositions = () => {
    setWidgetPositions(getDefaultWidgetPositions(viewportSize.w));
    setWidgetSizes(DEFAULT_WIDGET_SIZES);
    setWidgetUserPrefs({});
  };
  const optimizeWidgetLayout = (mode: WidgetOptimizeLayoutMode) => {
    const activeItems = DESKTOP_WIDGET_ORDER.filter((id) => enabledWidgets[id]).map((id) => ({
      id,
      defaultSize: DEFAULT_WIDGET_SIZES[id],
    }));
    if (activeItems.length === 0) return;
    const optimized = computeOptimizedWidgetLayout({
      items: activeItems,
      viewportW: viewportSize.w,
      viewportH: viewportSize.h,
      mode,
    });
    setWidgetPositions((prev) => ({
      ...prev,
      ...(optimized.positions as Partial<Record<DesktopWidgetId, WidgetPosition>>),
    }));
    setWidgetSizes((prev) => ({
      ...prev,
      ...(optimized.sizes as Partial<Record<DesktopWidgetId, WidgetSize>>),
    }));
    if (!widgetsVisible) setWidgetsVisible(true);
  };
  const [windowAnimation, setWindowAnimation] = useState<boolean>(
    savedState?.windowAnimation ?? true
  );
  const [windowControlsSide, setWindowControlsSide] = useState<WindowControlsSide>(
    savedState?.windowControlsSide ?? 'right'
  );
  const [windowOpenMode, setWindowOpenMode] = useState<WindowOpenMode>(
    savedState?.windowOpenMode ?? 'remember'
  );
  const [fixedWindowSize, setFixedWindowSize] = useState<FixedWindowSize>(
    savedState?.fixedWindowSize ?? { width: 1080, height: 720 }
  );
  const [windowHeaderColorMode, setWindowHeaderColorMode] = useState<WindowHeaderColorMode>(
    savedState?.windowHeaderColorMode ?? 'full'
  );
  const [windowMinimizeAnimation, setWindowMinimizeAnimation] = useState<WindowMinimizeAnimation>(
    savedState?.windowMinimizeAnimation ?? 'scale'
  );
  const [windowAnimationIntensity, setWindowAnimationIntensity] = useState<number>(
    savedState?.windowAnimationIntensity ?? 100
  );
  const [windowSnapEnabled, setWindowSnapEnabled] = useState<boolean>(
    savedState?.windowSnapEnabled ?? true
  );
  const [iconBgStyle, setIconBgStyle] = useState<IconBgStyle>(
    savedState?.iconBgStyle ?? 'vivid'
  );
  const [iconBgColor, setIconBgColor] = useState<string>(savedState?.iconBgColor ?? '');
  const [iconGradColor1, setIconGradColor1] = useState<string>(
    savedState?.iconGradColor1 ?? '#3b82f6'
  );
  const [iconGradColor2, setIconGradColor2] = useState<string>(
    savedState?.iconGradColor2 ?? '#ec4899'
  );
  const [iconColor, setIconColor] = useState<string>(savedState?.iconColor ?? '');
  const [iconSizePx, setIconSizePx] = useState<number>(savedState?.iconSizePx ?? 62);
  const [iconGlyphScale, setIconGlyphScale] = useState<number>(savedState?.iconGlyphScale ?? 100);
  const [iconLabelScale, setIconLabelScale] = useState<number>(savedState?.iconLabelScale ?? 100);
  const [iconSlots, setIconSlots] = useState<Record<string, number>>(() => {
    if (savedState?.iconSlots && Object.keys(savedState.iconSlots).length > 0) {
      return savedState.iconSlots;
    }
    const initial: Record<string, number> = {};
    ENTERPRISE_APPS.forEach((app, idx) => {
      initial[app.id] = idx;
    });
    return initial;
  });

  const allowedAppIds = useMemo(() => new Set(ENTERPRISE_APPS.map((a) => a.id)), []);
  const [folders, setFolders] = useState<DesktopFolder[]>(() =>
    sanitizePersistedFolders(savedState?.folders, allowedAppIds)
  );
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [renamingFolderId, setRenamingFolderId] = useState<string | null>(null);
  const latestFolderRef = useRef({ folders, iconSlots });
  latestFolderRef.current = { folders, iconSlots };

  const createFolder = (opts?: { name?: string; initialAppIds?: string[]; targetSlot?: number }) => {
    const res = createDesktopFolderState({
      prevFolders: latestFolderRef.current.folders,
      prevSlots: latestFolderRef.current.iconSlots,
      name: opts?.name ?? (locale === 'tr' ? 'Yeni Klasör' : 'New Folder'),
      initialAppIds: opts?.initialAppIds,
      targetSlot: opts?.targetSlot,
    });
    latestFolderRef.current = { folders: res.folders, iconSlots: res.iconSlots };
    setFolders(res.folders);
    setIconSlots(res.iconSlots);
    setRenamingFolderId(res.created.id);
  };
  const renameFolder = (folderId: string, nextName: string) => {
    setFolders((prev) => renameDesktopFolderState(prev, folderId, nextName));
    setRenamingFolderId(null);
  };
  const recolorFolder = (folderId: string, color: string) => {
    setFolders((prev) => recolorDesktopFolderState(prev, folderId, color));
  };

  const [iconPickerFolderId, setIconPickerFolderId] = useState<string | null>(null);
  const [itemContextMenu, setItemContextMenu] = useState<ItemContextMenuState | null>(null);

  const updateFolderIcon = (folderId: string, patch: DesktopFolderIconPatch) => {
    setFolders((prev) => updateDesktopFolderIconState(prev, folderId, patch));
  };
  const moveAppsToFolder = (folderId: string, appIds: string[]) => {
    const nextFolders = moveAppsIntoFolderState(latestFolderRef.current.folders, folderId, appIds);
    const nextSlots = { ...latestFolderRef.current.iconSlots };
    appIds.forEach((id) => delete nextSlots[id]);
    latestFolderRef.current = { folders: nextFolders, iconSlots: nextSlots };
    setFolders(nextFolders);
    setIconSlots(nextSlots);
  };
  const setFolderApps = (folderId: string, nextAppIds: string[]) => {
    const nextFolders = setFolderAppsState(latestFolderRef.current.folders, folderId, nextAppIds);
    const nextSlots = { ...latestFolderRef.current.iconSlots };
    nextAppIds.forEach((id) => delete nextSlots[id]);
    latestFolderRef.current = { folders: nextFolders, iconSlots: nextSlots };
    setFolders(nextFolders);
    setIconSlots(nextSlots);
  };
  const removeAppFromFolder = (folderId: string, appId: string) => {
    const res = removeAppFromFolderState({
      prevFolders: latestFolderRef.current.folders,
      prevSlots: latestFolderRef.current.iconSlots,
      folderId,
      appId,
    });
    latestFolderRef.current = { folders: res.folders, iconSlots: res.iconSlots };
    setFolders(res.folders);
    setIconSlots(res.iconSlots);
  };
  const dissolveFolder = (folderId: string) => {
    const res = dissolveDesktopFolderState({
      prevFolders: latestFolderRef.current.folders,
      prevSlots: latestFolderRef.current.iconSlots,
      folderId,
    });
    latestFolderRef.current = { folders: res.folders, iconSlots: res.iconSlots };
    setFolders(res.folders);
    setIconSlots(res.iconSlots);
    if (openFolderId === folderId) setOpenFolderId(null);
  };

  const [selectedAppIds, setSelectedAppIds] = useState<string[]>([]);
  const [viewportSize, setViewportSize] = useState<{ w: number; h: number }>(() =>
    getLogicalViewportSize(displayScaleFactor)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'Tümü' | EnterpriseOSApp['category']>('Tümü');
  const [previewDevice, setPreviewDevice] = useState<'auto' | 'desktop' | 'mobile'>('auto');
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [arrangeMenuOpen, setArrangeMenuOpen] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [mobileOpenAppId, setMobileOpenAppId] = useState<string | null>(null);

  const showMobileLayout =
    previewDevice === 'mobile' || (previewDevice === 'auto' && isMobileViewport);

  const windowMgr = useWindowManager({
    savedState,
    showMobileLayout,
    setMobileOpenAppId,
    windowAnimation,
    windowOpenMode,
    fixedWindowSize,
    onSyncFixedWindowSize: setFixedWindowSize,
    windowMinimizeAnimation,
    windowAnimationIntensity,
    qualityMode,
    dockVisible,
    notify,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wallpaperRef = useRef<OSWallpaperId>(wallpaper);
  wallpaperRef.current = wallpaper;
  const isDarkRef = useRef<boolean>(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    const onResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
      setViewportSize(getLogicalViewportSize(displayScaleFactor));
    };
    onResize();
    const onGlobalClick = () => {
      setContextMenu(null);
      setArrangeMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('click', onGlobalClick);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('click', onGlobalClick);
    };
  }, [displayScaleFactor]);

  const themePreviewActiveRef = useRef(false);
  const liveThemeSnapshot = {
    wallpaper,
    bgMode,
    solidBgColor,
    bgGradColor1,
    bgGradColor2,
    customBgUrl,
    uploadedBgDataUrl,
    qualityMode,
    dockVisible,
    widgetsVisible,
    windowAnimation,
    windowControlsSide,
    windowOpenMode,
    fixedWindowSize,
    windowHeaderColorMode,
    windowMinimizeAnimation,
    windowAnimationIntensity,
    windowSnapEnabled,
    iconBgStyle,
    iconBgColor,
    iconGradColor1,
    iconGradColor2,
    iconColor,
    iconSizePx,
    iconGlyphScale,
    iconLabelScale,
  };
  const persistedThemeRef = useRef(liveThemeSnapshot);
  if (!themePreviewActiveRef.current) {
    persistedThemeRef.current = liveThemeSnapshot;
  }

  const buildPersistedPayload = (usePersistedTheme: boolean) => {
    const themeFields = usePersistedTheme ? persistedThemeRef.current : liveThemeSnapshot;
    return {
      locale,
      ...themeFields,
      dockAppIds,
      enabledWidgets,
      widgetPositions,
      widgetSizes,
      widgetUserPrefs,
      iconSlots,
      folders,
      windows: windowMgr.windows,
      windowBoundsByApp: windowMgr.windowBoundsByApp,
      topZ: windowMgr.topZ,
    };
  };

  useOSGLPersistence(buildPersistedPayload(themePreviewActiveRef.current));

  const onThemePreviewChange = useCallback(() => {
    themePreviewActiveRef.current = true;
  }, []);

  const onSaveThemeChanges = useCallback(() => {
    themePreviewActiveRef.current = false;
    persistedThemeRef.current = liveThemeSnapshot;
    windowMgr.applyWindowOpenModeToAll();
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(OSGL_STATE_KEY, JSON.stringify(buildPersistedPayload(false)));
      } catch {
        // ignore storage quota errors
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, wallpaper, bgMode, solidBgColor, bgGradColor1, bgGradColor2, customBgUrl, uploadedBgDataUrl, qualityMode, dockVisible, widgetsVisible, windowAnimation, windowControlsSide, windowOpenMode, fixedWindowSize, windowHeaderColorMode, windowMinimizeAnimation, windowAnimationIntensity, windowSnapEnabled, iconBgStyle, iconBgColor, iconGradColor1, iconGradColor2, iconColor, iconSizePx, iconGlyphScale, iconLabelScale, dockAppIds, enabledWidgets, widgetPositions, widgetSizes, widgetUserPrefs, iconSlots, folders, windowMgr.windows, windowMgr.windowBoundsByApp, windowMgr.topZ]);

  const onDiscardThemeChanges = useCallback(() => {
    themePreviewActiveRef.current = false;
  }, []);

  const useWebGLAurora = bgMode === 'aurora' && qualityMode === 'quality' && !preferences.reducedMotion;

  useEffect(() => {
    if (!canvasRef.current || !useWebGLAurora) return;
    return startOSWebGLWallpaper(
      canvasRef.current,
      () => OS_WALLPAPERS[wallpaperRef.current],
      () => isDarkRef.current
    );
  }, [useWebGLAurora]);

  const appearance = computeDesktopAppearance({
    wallpaper,
    bgMode,
    solidBgColor,
    bgGradColor1,
    bgGradColor2,
    customBgUrl,
    uploadedBgDataUrl,
    useWebGLAurora,
    isDark,
    glassIntensity: preferences.glassIntensity,
    qualityMode,
  });

  const sharedStudioProps = {
    wallpaper,
    setWallpaper,
    bgMode,
    setBgMode,
    solidBgColor,
    setSolidBgColor,
    bgGradColor1,
    setBgGradColor1,
    bgGradColor2,
    setBgGradColor2,
    customBgUrl,
    setCustomBgUrl,
    uploadedBgDataUrl,
    setUploadedBgDataUrl,
    qualityMode,
    setQualityMode,
    dockVisible,
    setDockVisible,
    widgetsVisible,
    setWidgetsVisible,
    windowAnimation,
    setWindowAnimation,
    windowControlsSide,
    setWindowControlsSide,
    windowOpenMode,
    setWindowOpenMode,
    fixedWindowSize,
    setFixedWindowSize,
    windowHeaderColorMode,
    setWindowHeaderColorMode,
    windowMinimizeAnimation,
    setWindowMinimizeAnimation,
    windowAnimationIntensity,
    setWindowAnimationIntensity,
    windowSnapEnabled,
    setWindowSnapEnabled,
    iconBgStyle,
    setIconBgStyle,
    iconBgColor,
    setIconBgColor,
    iconGradColor1,
    setIconGradColor1,
    iconGradColor2,
    setIconGradColor2,
    iconColor,
    setIconColor,
    iconSizePx,
    setIconSizePx,
    iconGlyphScale,
    setIconGlyphScale,
    iconLabelScale,
    setIconLabelScale,
    preferences,
    availablePalettes,
    availableFontPresets,
    setMode,
    setSeedPalette,
    setFontFamilyPreset,
    setFontScale,
    setGlassIntensity,
    setIconStyle,
    setIconFilled,
    setCustomRadiusPx,
    setWorkspaceShell,
    onCreateFolder: () => createFolder(),
    onOpenDockCustomizer: () => setDockCustomizerOpen(true),
    onResetDock: resetDockToDefault,
    resetPreferences,
    onThemePreviewChange,
    onSaveThemeChanges,
    onDiscardThemeChanges,
  };

  return {
    locale,
    setLocale,
    isDark,
    paletteTokens,
    preferences,
    canvasRef,
    useWebGLAurora,
    ...appearance,
    showMobileLayout,
    isMobileViewport,
    previewDevice,
    setPreviewDevice,
    viewportSize,
    wallpaper,
    setWallpaper,
    setCustomBgUrl,
    qualityMode,
    dockVisible,
    setDockVisible,
    dockAppIds,
    togglePinToDock,
    reorderDockApps,
    resetDockToDefault,
    dockCustomizerOpen,
    setDockCustomizerOpen,
    folders,
    openFolderId,
    setOpenFolderId,
    renamingFolderId,
    setRenamingFolderId,
    createFolder,
    renameFolder,
    recolorFolder,
    moveAppsToFolder,
    setFolderApps,
    removeAppFromFolder,
    dissolveFolder,
    widgetsVisible,
    setWidgetsVisible,
    enabledWidgets,
    toggleWidgetItem,
    widgetPositions,
    updateWidgetPosition,
    widgetSizes,
    updateWidgetSize,
    widgetUserPrefs,
    updateWidgetUserPrefs,
    resetSingleWidgetPrefs,
    resetWidgetPositions,
    optimizeWidgetLayout,
    windowAnimation,
    windowControlsSide,
    setWindowControlsSide,
    windowOpenMode,
    setWindowOpenMode,
    fixedWindowSize,
    setFixedWindowSize,
    windowHeaderColorMode,
    setWindowHeaderColorMode,
    windowMinimizeAnimation,
    setWindowMinimizeAnimation,
    windowAnimationIntensity,
    setWindowAnimationIntensity,
    windowSnapEnabled,
    setWindowSnapEnabled,
    iconBgStyle,
    iconBgColor,
    iconGradColor1,
    iconGradColor2,
    iconColor,
    iconSizePx,
    iconGlyphScale,
    setIconGlyphScale,
    iconLabelScale,
    iconSlots,
    setIconSlots,
    selectedAppIds,
    setSelectedAppIds,
    searchQuery,
    setSearchQuery,
    categoryFilter,
    setCategoryFilter,
    arrangeMenuOpen,
    setArrangeMenuOpen,
    contextMenu,
    setContextMenu,
    itemContextMenu,
    setItemContextMenu,
    iconPickerFolderId,
    setIconPickerFolderId,
    updateFolderIcon,
    mobileOpenAppId,
    setMobileOpenAppId,
    sharedStudioProps,
    ...windowMgr,
  };
}
