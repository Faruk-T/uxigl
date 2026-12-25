import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { LiquidGlassProvider } from '../../providers/LiquidGlassContext';
import { GlassSurfaceProvider } from '../../components/liquid-glass/glass-surface';
import { FloatingWindows } from '../osgl/FloatingWindows';
import { MobileActiveSheet } from '../osgl/MobileActiveSheet';
import { useWindowManager } from '../osgl/useWindowManager';
import { DesktopWidgets } from './osgl/DesktopWidgets';
import {
  DEFAULT_WIDGET_SIZES,
  getDefaultWidgetPositions,
  type DesktopWidgetId,
  type QualityMode,
  type WidgetPosition,
  type WidgetSize,
} from './osgl/types';
import './isogl/styles/isogl.tokens.css';
import './isogl/styles/isogl.layout.css';
import './isogl/styles/isogl.hud.css';
import './isogl/styles/isogl.dock.css';
import './isogl/styles/isogl.glass.css';
import './isogl/styles/isogl.login.css';
import './isogl/styles/isogl.settings.css';
import './isogl/styles/isogl.windows.css';
import './isogl/styles/isogl.responsive.css';
import {
  listBuiltinBlueprints,
  resolveBlueprint,
} from './isogl/domain/blueprintRegistry';
import type {
  IsoBrandLogoConfig,
  IsoFacility,
  IsoGLDemoProps,
  IsoGridCoord,
  IsoToolMode,
} from './isogl/domain/types';
import { resolveBrandLogoUrl } from './isogl/engine/IsoTextureLoader';
import {
  adaptFacilitiesToOSApps,
  createIsoSettingsOSApp,
  ISOGL_SETTINGS_APP_ID,
} from './isogl/adapters/facilityToOSApp';
import { useIsoWorldState } from './isogl/hooks/useIsoWorldState';
import { useIsoEngine } from './isogl/hooks/useIsoEngine';
import { useIsoPreferences } from './isogl/hooks/useIsoPreferences';
import { IsoLoginGate } from './isogl/components/IsoLoginGate';
import { IsoTopHud } from './isogl/components/IsoTopHud';
import { IsoSettingsPopover } from './isogl/components/IsoSettingsPopover';
import { IsoLockScreen } from './isogl/components/IsoLockScreen';
import { IsoBuildDock } from './isogl/components/IsoBuildDock';
import { IsoMiniMap } from './isogl/components/IsoMiniMap';
import { IsoFacilityWindowBody } from './isogl/components/IsoFacilityWindowBody';
import { IsoOSModuleContent } from './isogl/components/IsoOSModuleContent';
import {
  IsoContextMenu,
  type IsoContextMenuState,
} from './isogl/components/IsoContextMenu';
import { IsoViewportCanvas } from './isogl/components/IsoViewportCanvas';

export type { IsoGLDemoProps };

const NOOP_NOTIFY = () => {};

const DEFAULT_ISO_WIDGETS: Record<DesktopWidgetId, boolean> = {
  clock: true,
  kpi: true,
  timer: false,
  todo: false,
  notes: false,
  system: true,
  timeline: false,
};

/**
 * ============================================================================
 * IsoGL — ISOMETRIC OSGL (WebGL Isometric Desktop + Real OSGL Windows & Widgets)
 * ============================================================================
 */
export const IsoGLDemo: React.FC<IsoGLDemoProps> = ({
  blueprint: customBlueprint,
  initialBlueprintId,
  brandLogo,
  skipLogin = false,
  defaultLabelVisibility = 'hover',
  renderModuleContent,
}) => {
  const { preferences, resolvedMode, activePalette, toggleMode, setMode } =
    useTheme();

  const urlParams =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search)
      : null;

  const [entered, setEntered] = useState(
    () => skipLogin || urlParams?.get('enter') === '1',
  );
  const [selectedBlueprintId, setSelectedBlueprintId] = useState(
    () =>
      customBlueprint?.id ??
      urlParams?.get('blueprint') ??
      initialBlueprintId ??
      'uxigl-os',
  );
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 680,
  );
  const [mobileOpenAppId, setMobileOpenAppId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<IsoContextMenuState | null>(
    null,
  );
  const [widgetsVisible, setWidgetsVisible] = useState(false);
  const [minimapVisible, setMinimapVisible] = useState(true);
  const [locked, setLocked] = useState(false);
  const {
    labelVisibility,
    setLabelVisibility,
    linkVisibility,
    setLinkVisibility,
    windowPrefs,
    updateWindowPrefs,
  } = useIsoPreferences(defaultLabelVisibility);
  const [widgetPositions, setWidgetPositions] = useState<
    Record<DesktopWidgetId, WidgetPosition>
  >(() =>
    getDefaultWidgetPositions(
      typeof window !== 'undefined' ? window.innerWidth : 1366,
    ),
  );
  const [widgetSizes, setWidgetSizes] = useState<
    Record<DesktopWidgetId, WidgetSize>
  >(() => ({ ...DEFAULT_WIDGET_SIZES }));
  const [qualityOverride, setQualityOverride] = useState<QualityMode | null>(
    null,
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onResize = () => setIsMobile(window.innerWidth <= 680);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const forcedTheme = urlParams?.get('theme') ?? null;

  useEffect(() => {
    if (
      (forcedTheme === 'light' || forcedTheme === 'dark') &&
      resolvedMode !== forcedTheme
    ) {
      setMode(forcedTheme);
    }
  }, [forcedTheme, resolvedMode, setMode]);

  const isDark =
    forcedTheme === 'dark'
      ? true
      : forcedTheme === 'light'
      ? false
      : resolvedMode === 'dark';

  const paletteTokens = isDark ? activePalette.dark : activePalette.light;
  const qualityMode: QualityMode =
    qualityOverride ?? (preferences.reducedMotion ? 'performance' : 'quality');

  const availableBlueprints = useMemo(
    () => (customBlueprint ? [customBlueprint] : listBuiltinBlueprints()),
    [customBlueprint],
  );

  const activeBlueprint = useMemo(
    () => customBlueprint ?? resolveBlueprint(selectedBlueprintId),
    [customBlueprint, selectedBlueprintId],
  );

  const world = useIsoWorldState(activeBlueprint);
  const { removeFacility } = world;

  const renderedFacilities = useMemo(() => {
    if (!brandLogo) return world.facilities;
    const customLogoUrl = resolveBrandLogoUrl(brandLogo);
    return world.facilities.map((f) =>
      f.isNexus
        ? {
            ...f,
            label: brandLogo.name ?? f.label,
            spriteKey: brandLogo.spriteKey ?? f.spriteKey,
            spriteSrc: customLogoUrl,
          }
        : f,
    );
  }, [world.facilities, brandLogo]);

  const handleRemoveFacility = useCallback(
    (facilityId: string) => {
      removeFacility(facilityId);
      setMobileOpenAppId((cur) => (cur === facilityId ? null : cur));
    },
    [removeFacility],
  );

  const osApps = useMemo(
    () => [
      ...adaptFacilitiesToOSApps(renderedFacilities),
      createIsoSettingsOSApp(),
    ],
    [renderedFacilities],
  );

  const osWin = useWindowManager({
    apps: osApps,
    savedState: null,
    scopeKey: activeBlueprint.id,
    showMobileLayout: isMobile,
    setMobileOpenAppId,
    windowAnimation: !preferences.reducedMotion,
    windowMinimizeAnimation: 'scale',
    qualityMode,
    dockVisible: true,
    windowOpenMode: windowPrefs.windowOpenMode,
    fixedWindowSize: windowPrefs.fixedWindowSize,
    notify: NOOP_NOTIFY,
  });

  const handleSelectBlueprint = useCallback(
    (id: string) => {
      setSelectedBlueprintId(id);
      osWin.setWindows([]);
      setMobileOpenAppId(null);
      setContextMenu(null);
    },
    [osWin],
  );

  const handleFacilityInteraction = useCallback(
    (facility: IsoFacility) => {
      setContextMenu(null);
      world.setSelectedFacilityId(facility.id);

      if (world.toolMode === 'connect') {
        if (!world.connectSourceId) {
          world.setConnectSourceId(facility.id);
          return;
        }
        if (world.connectSourceId === facility.id) {
          world.setConnectSourceId(null);
          return;
        }
        world.toggleLinkBetween(world.connectSourceId, facility.id);
        world.setConnectSourceId(null);
        return;
      }

      osWin.openApp(facility.id);
    },
    [world, osWin],
  );

  const handleBuildAtTile = useCallback(
    (coord: IsoGridCoord) => {
      if (!world.activeTemplate) return;
      const created = world.placeFacility(world.activeTemplate, coord);
      if (created) {
        world.setSelectedFacilityId(created.id);
        world.setToolMode('select');
      }
    },
    [world],
  );

  const engine = useIsoEngine({
    gridRadius: world.gridRadius,
    facilities: renderedFacilities,
    links: world.links,
    linkVisibility,
    isDark,
    reducedMotion: Boolean(preferences.reducedMotion),
    toolMode: world.toolMode,
    activeTemplate: world.activeTemplate,
    selectedFacilityId: world.selectedFacilityId,
    connectSourceId: world.connectSourceId,
    connectWaypoints: world.connectWaypoints,
    onFacilityClick: handleFacilityInteraction,
    onMoveFacility: world.moveFacility,
    onBuildAtTile: handleBuildAtTile,
    onConnectTileClick: world.addConnectWaypoint,
    onContextMenu: ({ clientX, clientY, facility }) => {
      setContextMenu({ x: clientX, y: clientY, facility });
    },
  });

  const handleEnter = useCallback(() => {
    setEntered(true);
    engine.focusCenter(0.95);
  }, [engine]);

  const handleChangeTool = useCallback(
    (mode: IsoToolMode) => {
      world.setToolMode(mode);
      if (mode !== 'connect') {
        world.setConnectSourceId(null);
      }
    },
    [world],
  );

  const settingsOpen = isMobile
    ? mobileOpenAppId === ISOGL_SETTINGS_APP_ID
    : osWin.windows.some(
        (w) => w.appId === ISOGL_SETTINGS_APP_ID && !w.minimized,
      );

  const handleToggleSettings = useCallback(() => {
    if (isMobile) {
      setMobileOpenAppId((cur) =>
        cur === ISOGL_SETTINGS_APP_ID ? null : ISOGL_SETTINGS_APP_ID,
      );
      return;
    }
    const existing = osWin.windows.find(
      (w) => w.appId === ISOGL_SETTINGS_APP_ID,
    );
    if (existing && !existing.minimized) {
      osWin.closeWindow(existing.id);
    } else {
      osWin.openApp(ISOGL_SETTINGS_APP_ID);
    }
  }, [isMobile, osWin]);

  const renderFacilityBody = useCallback(
    (appId: string) => {
      if (appId === ISOGL_SETTINGS_APP_ID) {
        return (
          <IsoSettingsPopover
            embedded
            labelVisibility={labelVisibility}
            onChangeLabelVisibility={setLabelVisibility}
            linkVisibility={linkVisibility}
            onChangeLinkVisibility={setLinkVisibility}
            linkCount={world.links.length}
            onClearAllLinks={world.clearAllLinks}
            widgetsVisible={widgetsVisible}
            onToggleWidgets={() => setWidgetsVisible((v) => !v)}
            minimapVisible={minimapVisible}
            onToggleMinimap={() => setMinimapVisible((v) => !v)}
            isDark={isDark}
            onToggleTheme={toggleMode}
            qualityMode={qualityMode}
            onChangeQualityMode={setQualityOverride}
            gridRadius={world.gridRadius}
            onResizeGrid={world.resizeGrid}
            windowPrefs={windowPrefs}
            onUpdateWindowPrefs={updateWindowPrefs}
          />
        );
      }

      const facility = world.facilities.find((f) => f.id === appId);
      if (!facility) return null;

      if (facility.osglAppId && !renderModuleContent) {
        return <IsoOSModuleContent osglAppId={facility.osglAppId} />;
      }

      return (
        <IsoFacilityWindowBody
          facility={facility}
          allFacilities={world.facilities}
          links={world.links}
          onOpenConnected={(target) => {
            world.setSelectedFacilityId(target.id);
            engine.focusGrid(target.grid.gx, target.grid.gy, 1.08);
            osWin.openApp(target.id);
          }}
          renderModuleContent={renderModuleContent}
        />
      );
    },
    [
      world,
      engine,
      osWin,
      renderModuleContent,
      labelVisibility,
      setLabelVisibility,
      linkVisibility,
      setLinkVisibility,
      windowPrefs,
      updateWindowPrefs,
      widgetsVisible,
      minimapVisible,
      isDark,
      toggleMode,
      qualityMode,
    ],
  );

  const connectSourceLabel = useMemo(() => {
    if (!world.connectSourceId) return null;
    return (
      world.facilities.find((f) => f.id === world.connectSourceId)?.label ?? null
    );
  }, [world.connectSourceId, world.facilities]);

  const minimizedWindows = useMemo(
    () => osWin.windows.filter((w) => w.minimized),
    [osWin.windows],
  );

  const activeMobileApp = useMemo(
    () =>
      mobileOpenAppId
        ? osApps.find((a) => a.id === mobileOpenAppId) ?? null
        : null,
    [mobileOpenAppId, osApps],
  );

  return (
    <LiquidGlassProvider active={qualityMode === 'quality'}>
      <GlassSurfaceProvider surface="hybrid">
      <div
        className="iso-demo-root"
        data-liquid-glass-root=""
        data-theme={isDark ? 'dark' : 'light'}
        data-iso-theme={isDark ? 'dark' : 'light'}
        data-iso-quality={qualityMode}
        data-testid="isogl-demo"
      >
        <IsoViewportCanvas
          canvasRef={engine.canvasRef}
          facilities={renderedFacilities}
          camera={engine.cameraSnapshot}
          viewport={engine.viewportSnapshot}
          toolMode={world.toolMode}
          hoveredFacilityId={engine.hoveredFacilityId}
          selectedFacilityId={world.selectedFacilityId}
          connectSourceId={world.connectSourceId}
          showLabels={entered}
          labelVisibility={labelVisibility}
          onFacilityLabelClick={handleFacilityInteraction}
          onFacilityContextMenu={(facility, clientX, clientY) =>
            setContextMenu({ x: clientX, y: clientY, facility })
          }
        />

        {!entered ? (
          <IsoLoginGate
            brandLogo={brandLogo}
            isDark={isDark}
            isWebGL={engine.isWebGL}
            qualityMode={qualityMode}
            onChangeQualityMode={setQualityOverride}
            onToggleTheme={toggleMode}
            onEnter={handleEnter}
          />
        ) : (
          <>
            <IsoTopHud
              blueprints={availableBlueprints}
              activeBlueprint={activeBlueprint}
              brandLogo={brandLogo}
              facilityCount={renderedFacilities.length}
              linkCount={world.links.length}
              isDark={isDark}
              isWebGL={engine.isWebGL}
              widgetsVisible={widgetsVisible}
              settingsOpen={settingsOpen}
              qualityMode={qualityMode}
              onChangeQualityMode={setQualityOverride}
              onToggleWidgets={() => setWidgetsVisible((v) => !v)}
              onToggleSettings={handleToggleSettings}
              onSelectBlueprint={handleSelectBlueprint}
              onToggleTheme={toggleMode}
              onFocusCenter={() => engine.focusCenter(0.95)}
              onResetWorld={() => {
                world.resetWorld();
                osWin.setWindows([]);
                setMobileOpenAppId(null);
              }}
              onLockScreen={() => {
                setLocked(true);
              }}
              onLock={() => {
                osWin.setWindows([]);
                setMobileOpenAppId(null);
                setEntered(false);
              }}
            />

            {locked && (
              <IsoLockScreen
                brandName={brandLogo?.name}
                logoSrc={brandLogo?.src}
                onUnlock={() => setLocked(false)}
              />
            )}

            {widgetsVisible && !isMobile && (
              <div className="iso-widgets-layer" data-testid="isogl-widgets-layer">
                <DesktopWidgets
                  locale="tr"
                  isDark={isDark}
                  glassOpacity={0.82}
                  glassBlur={16}
                  primaryColor={paletteTokens.primary}
                  qualityMode={qualityMode}
                  setQualityMode={setQualityOverride}
                  openWindowCount={osWin.windows.filter((w) => !w.minimized).length}
                  enabledWidgets={DEFAULT_ISO_WIDGETS}
                  widgetPositions={widgetPositions}
                  onMoveWidget={(id, pos) =>
                    setWidgetPositions((prev) => ({ ...prev, [id]: pos }))
                  }
                  widgetSizes={widgetSizes}
                  onResizeWidget={(id, size) =>
                    setWidgetSizes((prev) => ({ ...prev, [id]: size }))
                  }
                  viewportSize={{
                    w: engine.viewportSnapshot.width,
                    h: Math.max(300, engine.viewportSnapshot.height - 126),
                  }}
                  onOpenApp={(appId) => {
                    const match = world.facilities.find(
                      (f) => f.id === appId || f.osglAppId === appId,
                    );
                    if (match) osWin.openApp(match.id);
                  }}
                />
              </div>
            )}

            {!isMobile && (
              <div className="iso-osgl-window-layer">
                <FloatingWindows
                  apps={osApps}
                  windows={osWin.windows}
                  setWindows={osWin.setWindows}
                  closingWindowIds={osWin.closingWindowIds}
                  minimizingWindowIds={osWin.minimizingWindowIds}
                  highlightedWindowId={osWin.highlightedWindowId}
                  windowAnimation={!preferences.reducedMotion}
                  windowMinimizeAnimation="scale"
                  windowSnapEnabled={windowPrefs.windowSnapEnabled}
                  windowControlsSide={windowPrefs.windowControlsSide}
                  windowHeaderColorMode={windowPrefs.windowHeaderColorMode}
                  isDark={isDark}
                  qualityMode={qualityMode}
                  glassOpacity={0.88}
                  glassBlur={16}
                  customRadiusPx={14}
                  paletteTokens={{
                    primary: paletteTokens.primary,
                    bgElevated: paletteTokens.bgElevated,
                    borderStrong: paletteTokens.borderStrong,
                    borderSubtle: paletteTokens.borderSubtle,
                    surfaceTonal: paletteTokens.surfaceTonal,
                    textPrimary: paletteTokens.textPrimary,
                  }}
                  dockVisible
                  onFocus={osWin.focusWindow}
                  onClose={osWin.closeWindow}
                  onMinimize={osWin.toggleMinimize}
                  onMaximize={osWin.toggleMaximize}
                  onFullscreen={osWin.toggleFullscreen}
                  onSnapWindow={osWin.snapWindow}
                  renderWindowContent={renderFacilityBody}
                  renderThemeStudio={() => null}
                />
              </div>
            )}

            {isMobile && activeMobileApp && (
              <MobileActiveSheet
                app={activeMobileApp}
                onClose={() => setMobileOpenAppId(null)}
                renderWindowContent={renderFacilityBody}
                renderThemeStudio={() => null}
              />
            )}

            {minimapVisible && (
              <IsoMiniMap
                gridRadius={world.gridRadius}
                facilities={world.facilities}
                links={world.links}
                selectedFacilityId={world.selectedFacilityId}
                camera={engine.cameraSnapshot}
                viewport={engine.viewportSnapshot}
                onPanToGrid={(gx, gy) =>
                  engine.focusGrid(gx, gy, engine.cameraSnapshot.zoom)
                }
                onZoomIn={() => engine.zoomStep(1.2)}
                onZoomOut={() => engine.zoomStep(1 / 1.2)}
                onFocusFacility={(f) => {
                  world.setSelectedFacilityId(f.id);
                  engine.focusGrid(f.grid.gx, f.grid.gy, 1.1);
                }}
              />
            )}

            <IsoBuildDock
              toolMode={world.toolMode}
              onChangeToolMode={handleChangeTool}
              buildCatalog={activeBlueprint.buildCatalog}
              selectedTemplateId={world.selectedTemplateId}
              onSelectTemplate={world.setSelectedTemplateId}
              connectSourceLabel={connectSourceLabel}
              minimizedWindows={minimizedWindows}
              facilities={world.facilities}
              qualityMode={qualityMode}
              onRestoreWindow={(winId) => osWin.focusWindow(winId)}
            />

            {contextMenu && (
              <IsoContextMenu
                menu={contextMenu}
                gridRadius={world.gridRadius}
                widgetsVisible={widgetsVisible}
                onClose={() => setContextMenu(null)}
                onOpenFacility={(f) => osWin.openApp(f.id)}
                onResizeSpan={(id, span) => world.resizeFacilitySpan(id, span)}
                onStartConnect={(f) => {
                  world.setToolMode('connect');
                  world.setConnectSourceId(f.id);
                }}
                onFocusFacility={(f) =>
                  engine.focusGrid(f.grid.gx, f.grid.gy, 1.12)
                }
                onRemoveFacility={handleRemoveFacility}
                onResizeGrid={world.resizeGrid}
                onToggleWidgets={() => setWidgetsVisible((v) => !v)}
                onEnterBuildMode={() => world.setToolMode('build')}
                onFocusCenter={() => engine.focusCenter(0.95)}
                onResetWorld={() => {
                  world.resetWorld();
                  osWin.setWindows([]);
                }}
              />
            )}
          </>
        )}
      </div>
      </GlassSurfaceProvider>
    </LiquidGlassProvider>
  );
};
