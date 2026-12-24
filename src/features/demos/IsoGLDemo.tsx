import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTheme } from '../../providers/ThemeProvider';
import { LiquidGlassProvider } from '../../providers/LiquidGlassContext';
import './isogl/styles/isogl.tokens.css';
import './isogl/styles/isogl.layout.css';
import './isogl/styles/isogl.hud.css';
import './isogl/styles/isogl.windows.css';
import './isogl/styles/isogl.responsive.css';
import {
  listBuiltinBlueprints,
  resolveBlueprint,
} from './isogl/domain/blueprintRegistry';
import type {
  IsoFacility,
  IsoGLDemoProps,
  IsoGridCoord,
  IsoToolMode,
} from './isogl/domain/types';
import { useIsoWorldState } from './isogl/hooks/useIsoWorldState';
import { useIsoWindowManager } from './isogl/hooks/useIsoWindowManager';
import { useIsoEngine } from './isogl/hooks/useIsoEngine';
import { IsoLoginGate } from './isogl/components/IsoLoginGate';
import { IsoTopHud } from './isogl/components/IsoTopHud';
import { IsoBuildDock } from './isogl/components/IsoBuildDock';
import { IsoMiniMap } from './isogl/components/IsoMiniMap';
import { IsoGameWindowHost } from './isogl/components/IsoGameWindowHost';
import { IsoViewportCanvas } from './isogl/components/IsoViewportCanvas';

export type { IsoGLDemoProps };

/**
 * ============================================================================
 * IsoGL — DOMAIN-DRIVEN WEBGL ISOMETRIC MODULAR DESKTOP DEMO
 * ============================================================================
 * Props-first shell: accepts any custom `blueprint` + `renderModuleContent`
 * or defaults to switchable Industrial ERP & Education Campus blueprints.
 */
export const IsoGLDemo: React.FC<IsoGLDemoProps> = ({
  blueprint: customBlueprint,
  initialBlueprintId,
  skipLogin = false,
  renderModuleContent,
}) => {
  const { preferences, resolvedMode, toggleMode, setMode } = useTheme();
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
      'industrial-erp',
  );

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

  const availableBlueprints = useMemo(
    () => (customBlueprint ? [customBlueprint] : listBuiltinBlueprints()),
    [customBlueprint],
  );

  const activeBlueprint = useMemo(
    () => customBlueprint ?? resolveBlueprint(selectedBlueprintId),
    [customBlueprint, selectedBlueprintId],
  );

  const world = useIsoWorldState(activeBlueprint);
  const winMgr = useIsoWindowManager();

  const handleSelectBlueprint = useCallback(
    (id: string) => {
      setSelectedBlueprintId(id);
      winMgr.closeAllWindows();
    },
    [winMgr],
  );

  const handleFacilityInteraction = useCallback(
    (facility: IsoFacility) => {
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

      winMgr.openFacilityWindow(facility);
    },
    [world, winMgr],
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
    gridRadius: activeBlueprint.gridRadius,
    facilities: world.facilities,
    links: world.links,
    isDark,
    reducedMotion: Boolean(preferences.reducedMotion),
    toolMode: world.toolMode,
    activeTemplate: world.activeTemplate,
    selectedFacilityId: world.selectedFacilityId,
    connectSourceId: world.connectSourceId,
    onFacilityClick: handleFacilityInteraction,
    onMoveFacility: world.moveFacility,
    onBuildAtTile: handleBuildAtTile,
  });

  const handleEnter = useCallback(() => {
    setEntered(true);
    engine.focusCenter(1.04);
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

  const connectSourceLabel = useMemo(() => {
    if (!world.connectSourceId) return null;
    return (
      world.facilities.find((f) => f.id === world.connectSourceId)?.label ?? null
    );
  }, [world.connectSourceId, world.facilities]);

  const minimizedWindows = useMemo(
    () => winMgr.windows.filter((w) => w.minimized),
    [winMgr.windows],
  );

  return (
    <LiquidGlassProvider
      active={Boolean(preferences.webglEnabled && !preferences.reducedMotion)}
    >
      <div
        className="iso-demo-root"
        data-iso-theme={isDark ? 'dark' : 'light'}
        data-testid="isogl-demo"
      >
        <IsoViewportCanvas
          canvasRef={engine.canvasRef}
          facilities={world.facilities}
          camera={engine.cameraSnapshot}
          viewport={engine.viewportSnapshot}
          toolMode={world.toolMode}
          selectedFacilityId={world.selectedFacilityId}
          connectSourceId={world.connectSourceId}
          showLabels={entered}
          onFacilityLabelClick={handleFacilityInteraction}
        />

        {!entered ? (
          <IsoLoginGate
            blueprints={availableBlueprints}
            activeBlueprint={activeBlueprint}
            onSelectBlueprint={handleSelectBlueprint}
            onEnter={handleEnter}
          />
        ) : (
          <>
            <IsoTopHud
              blueprints={availableBlueprints}
              activeBlueprint={activeBlueprint}
              facilityCount={world.facilities.length}
              linkCount={world.links.length}
              isDark={isDark}
              isWebGL={engine.isWebGL}
              onSelectBlueprint={handleSelectBlueprint}
              onToggleTheme={toggleMode}
              onFocusCenter={() => engine.focusCenter(1.02)}
              onResetWorld={() => {
                world.resetWorld();
                winMgr.closeAllWindows();
              }}
              onLock={() => {
                winMgr.closeAllWindows();
                setEntered(false);
              }}
            />

            <IsoGameWindowHost
              windows={winMgr.windows}
              facilities={world.facilities}
              links={world.links}
              onFocus={winMgr.focusWindow}
              onClose={winMgr.closeWindow}
              onMinimize={winMgr.toggleMinimize}
              onMaximize={winMgr.toggleMaximize}
              onMove={winMgr.moveWindow}
              onSelectModule={winMgr.setActiveModule}
              onOpenFacility={(f) => {
                world.setSelectedFacilityId(f.id);
                engine.focusGrid(f.grid.gx, f.grid.gy, 1.08);
                winMgr.openFacilityWindow(f);
              }}
              onRemoveFacility={world.removeFacility}
              renderModuleContent={renderModuleContent}
            />

            <IsoMiniMap
              gridRadius={activeBlueprint.gridRadius}
              facilities={world.facilities}
              links={world.links}
              selectedFacilityId={world.selectedFacilityId}
              onFocusFacility={(f) => {
                world.setSelectedFacilityId(f.id);
                engine.focusGrid(f.grid.gx, f.grid.gy, 1.1);
              }}
            />

            <IsoBuildDock
              toolMode={world.toolMode}
              onChangeToolMode={handleChangeTool}
              buildCatalog={activeBlueprint.buildCatalog}
              selectedTemplateId={world.selectedTemplateId}
              onSelectTemplate={world.setSelectedTemplateId}
              connectSourceLabel={connectSourceLabel}
              minimizedWindows={minimizedWindows}
              facilities={world.facilities}
              onRestoreWindow={winMgr.focusWindow}
              onZoomIn={() => engine.zoomStep(1.18)}
              onZoomOut={() => engine.zoomStep(0.84)}
            />
          </>
        )}
      </div>
    </LiquidGlassProvider>
  );
};
