import React, { useEffect, useMemo, useState } from 'react';
import {
  CommandPalette,
  type CommandActionItem,
} from '../../components/composites/CommandPalette/CommandPalette';
import { GoogleIcon } from '../../components/primitives';
import { LiquidGlassProvider } from '../../providers/LiquidGlassContext';
import type { OSWallpaperId } from './OSGLEngine';
import {
  DEFAULT_WIDGET_SIZES,
  ENTERPRISE_APPS,
  type DesktopWidgetId,
  type IconBgStyle,
} from './osgl/types';
import { useDesktopState } from './osgl/useDesktopState';
import { TopMenuBar } from './osgl/TopMenuBar';
import { MobileLauncher } from './osgl/MobileLauncher';
import { DesktopGrid } from './osgl/DesktopGrid';
import { FloatingWindows } from './osgl/FloatingWindows';
import { ContextMenu } from './osgl/ContextMenu';
import { DesktopWidgets } from './osgl/DesktopWidgets';
import { Dock } from './osgl/Dock';
import { DesktopFolderPopoverModal } from '../osgl/DesktopFolderPopoverModal';
import { FolderIconPickerModal } from '../osgl/FolderIconPickerModal';
import { ItemContextMenu } from '../osgl/ItemContextMenu';
import { DockCustomizerPopover } from '../osgl/DockCustomizerPopover';
import { OSGLApp } from '../osgl/OSGLApp';
import type { OSWorkspaceApp } from '../osgl/types';
import { WIDGET_LABELS } from './osgl/widgets/renderWidgetCard';
import { DEMO_WIDGET_CUSTOM_FIELDS } from './osgl/widgets/widgetCustomization';
import { WidgetCustomizePopover } from './osgl/widgets/WidgetCustomizePopover';

export type { IconBgStyle, OSWallpaperId };

export interface OSGLDemoProps {
  onNavigate?: (sectionId: string, subItemId?: string) => void;
  onOpenThemeStudio?: () => void;
  initialWallpaper?: OSWallpaperId;
  renderWindowContent?: (appId: string) => React.ReactNode;
  /** When provided, delegates to the full parametric v4 OSGLApp engine */
  apps?: OSWorkspaceApp[];
}

export function OSGLDemo({
  onNavigate,
  onOpenThemeStudio,
  initialWallpaper = 'sequoia',
  renderWindowContent,
  apps,
}: OSGLDemoProps) {
  if (apps && apps.length > 0) {
    return (
      <OSGLApp
        apps={apps}
        initialWallpaper={initialWallpaper}
        renderWindowContent={renderWindowContent}
        onOpenGlobalThemeStudio={onOpenThemeStudio}
      />
    );
  }
  const os = useDesktopState(initialWallpaper);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [customizingWidget, setCustomizingWidget] = useState<{
    id: DesktopWidgetId;
    x: number;
    y: number;
  } | null>(null);
  const activeCustomWidgetLabel = customizingWidget
    ? WIDGET_LABELS.find((w) => w.id === customizingWidget.id) ?? null
    : null;
  const activeOpenFolder = useMemo(
    () => os.folders.find((f) => f.id === os.openFolderId) ?? null,
    [os.folders, os.openFolderId]
  );
  const topActiveWindow = useMemo(() => {
    const visible = os.windows.filter((w) => !w.minimized);
    return visible.length === 0 ? null : visible.reduce((best, cur) => (cur.zIndex >= best.zIndex ? cur : best));
  }, [os.windows]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        e.stopImmediatePropagation();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, []);

  const spotlightActions = useMemo<CommandActionItem[]>(() => {
    const appActions: CommandActionItem[] = ENTERPRISE_APPS.map((app) => ({
      id: `os-app-${app.id}`,
      title: app.label,
      subtitle: os.locale === 'tr' ? 'Uygulama penceresini aç' : 'Open application window',
      category: app.category,
      icon: <GoogleIcon name={app.googleIcon} size={18} />,
      onSelect: () => os.openApp(app.id),
    }));

    return [
      ...appActions,
      {
        id: 'os-arrange-grid',
        title: os.locale === 'tr' ? 'Pencereleri Izgara Diz' : 'Tile Windows (Grid)',
        subtitle: os.locale === 'tr' ? 'Açık pencereleri düzenli ızgaraya yerleştir' : 'Arrange open windows in a grid',
        category: os.locale === 'tr' ? 'Pencere' : 'Window',
        onSelect: () => os.arrangeWindows('grid'),
      },
      {
        id: 'os-arrange-cascade',
        title: os.locale === 'tr' ? 'Pencereleri Kademeli Diz' : 'Cascade Windows',
        subtitle: os.locale === 'tr' ? 'Açık pencereleri üst üste sırala' : 'Cascade open windows',
        category: os.locale === 'tr' ? 'Pencere' : 'Window',
        onSelect: () => os.arrangeWindows('cascade'),
      },
    ];
  }, [os]);

  return (
    <LiquidGlassProvider active={os.qualityMode === 'quality'}>
    <div
      data-osgl-root="true"
      onContextMenu={(e) => {
        const target = e.target as HTMLElement | null;
        if (
          os.showMobileLayout ||
          target?.closest('[data-macos-window="true"], [data-osgl-folder-id], [data-osgl-app-id]')
        ) {
          return;
        }
        e.preventDefault();
        os.setArrangeMenuOpen(false);
        os.setItemContextMenu(null);
        os.setContextMenu({
          x: Math.min(e.clientX, (typeof window !== 'undefined' ? window.innerWidth : 1200) - 240),
          y: Math.min(e.clientY, (typeof window !== 'undefined' ? window.innerHeight : 800) - 310),
        });
      }}
      onClick={() => {
        if (os.itemContextMenu) os.setItemContextMenu(null);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        background: os.desktopBackground,
        color: os.barTextColor,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display', 'Inter', system-ui, sans-serif",
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',
        overflow: 'clip',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <style>{`
        html:has([data-osgl-root="true"]),
        body:has([data-osgl-root="true"]) {
          overflow: hidden !important;
          height: 100% !important;
          max-height: 100% !important;
          margin: 0 !important;
          padding: 0 !important;
          overscroll-behavior: none !important;
        }
        .macosgl-scroll::-webkit-scrollbar { width: 12px; height: 12px; }
        .macosgl-scroll::-webkit-scrollbar-track { background: transparent; margin: 10px 0; }
        .macosgl-scroll::-webkit-scrollbar-thumb {
          background-color: transparent;
          border-radius: 999px;
          border: 4px solid transparent;
          background-clip: content-box;
          transition: background-color 220ms ease;
        }
        .macosgl-scroll[data-scrolling="true"]::-webkit-scrollbar-thumb,
        .macosgl-scroll::-webkit-scrollbar-thumb:active {
          background-color: rgba(148, 163, 184, 0.55);
        }
        .macosgl-scroll[data-scrolling="true"]::-webkit-scrollbar-thumb:hover {
          background-color: rgba(100, 116, 139, 0.72);
        }
        @supports not selector(::-webkit-scrollbar) {
          .macosgl-scroll { scrollbar-width: thin; scrollbar-color: transparent transparent; }
          .macosgl-scroll[data-scrolling="true"] { scrollbar-color: rgba(148, 163, 184, 0.5) transparent; }
        }
        .macosgl-app-btn { outline: none; }
        .macosgl-app-icon-box:not([data-glass-host]) { transition: transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.16s ease; }
        .macosgl-app-btn:hover .macosgl-app-icon-box:not([data-glass-host]) { transform: translateY(-3px) scale(1.05); }
        .macosgl-app-btn:active .macosgl-app-icon-box:not([data-glass-host]) { transform: translateY(0) scale(0.96); }
        [data-glass-host][data-osgl-auto-color="true"][data-glass-tone="dark"] { color: #ffffff !important; }
        [data-glass-host][data-osgl-auto-color="true"][data-glass-tone="light"] { color: #0f172a !important; }
        .macosgl-resize-handle { opacity: 0; transition: opacity 0.15s ease; }
        .macosgl-resize-handle:hover { opacity: 0.55; }
        .macosgl-fullbleed,
        .macosgl-fullbleed > div,
        .macosgl-fullbleed .uxu-filemangl-host,
        .macosgl-fullbleed .uxu-sheetgl-host {
          height: 100% !important; width: 100% !important; flex: 1 1 auto !important;
          min-height: 0 !important; display: flex !important; flex-direction: column !important;
        }
        .osgl-win-container { container-type: inline-size; container-name: osgl-win; }
        @container osgl-win (max-width: 620px) {
          .osgl-demo-studio-root { flex-direction: column !important; }
          .osgl-demo-studio-aside { width: 100% !important; flex-direction: row !important; overflow-x: auto !important; border-right: none !important; border-bottom: 1px solid var(--uxu-border-subtle) !important; padding-bottom: 8px !important; }
        }
        @keyframes macosglWinOpen {
          from { opacity: 0; filter: brightness(0.92); }
          to { opacity: 1; filter: brightness(1); }
        }
        .macosgl-win-anim-open { animation: macosglWinOpen 0.18s cubic-bezier(0.22, 1, 0.36, 1); }
        .macosgl-win-anim-close { opacity: 0 !important; transition: opacity 0.15s ease-out !important; }
        @keyframes macosglWinMinimizeGenie {
          0% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
          48% { opacity: 0.9; transform: translate3d(calc(var(--osgl-dock-dx, 0px) * 0.45), calc(var(--osgl-dock-dy, 180px) * 0.42), 0) scale(0.56); }
          100% { opacity: 0; transform: translate3d(var(--osgl-dock-dx, 0px), var(--osgl-dock-dy, 180px), 0) scale(0.08); }
        }
        @keyframes macosglWinMinimizeScale {
          0% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
          100% { opacity: 0; transform: translate3d(calc(var(--osgl-dock-dx, 0px) * 0.65), calc(var(--osgl-dock-dy, 160px) * 0.65), 0) scale(0.18); }
        }
        @keyframes macosglWinMinimizeSlide {
          0% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
          100% { opacity: 0; transform: translate3d(calc(var(--osgl-dock-dx, 0px) * 0.35), var(--osgl-dock-dy, 180px), 0) scale(0.82); }
        }
        @keyframes macosglWinMinimizeSuck {
          0% { opacity: 1; transform: translate3d(0, 0, 0) scale(1) skewX(0deg); }
          100% { opacity: 0; transform: translate3d(var(--osgl-dock-dx, 0px), var(--osgl-dock-dy, 180px), 0) scale(0.06) skewX(-6deg); }
        }
        .macosgl-win-anim-minimize-genie {
          animation: macosglWinMinimizeGenie var(--osgl-win-anim-dur, 200ms) cubic-bezier(0.32, 0.72, 0, 1) forwards !important;
          transform-origin: center center;
          pointer-events: none !important;
          will-change: transform, opacity;
        }
        .macosgl-win-anim-minimize-scale {
          animation: macosglWinMinimizeScale var(--osgl-win-anim-dur, 200ms) cubic-bezier(0.22, 1, 0.36, 1) forwards !important;
          transform-origin: center center;
          pointer-events: none !important;
          will-change: transform, opacity;
        }
        .macosgl-win-anim-minimize-slide {
          animation: macosglWinMinimizeSlide var(--osgl-win-anim-dur, 200ms) cubic-bezier(0.4, 0, 0.2, 1) forwards !important;
          transform-origin: center center;
          pointer-events: none !important;
          will-change: transform, opacity;
        }
        .macosgl-win-anim-minimize-suck {
          animation: macosglWinMinimizeSuck var(--osgl-win-anim-dur, 200ms) cubic-bezier(0.32, 0.72, 0, 1) forwards !important;
          transform-origin: center center;
          pointer-events: none !important;
          will-change: transform, opacity;
        }
        @keyframes osglWinPreloaderFade {
          0% { opacity: 1; transform: scale(1); }
          68% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.03); }
        }
        @keyframes osglWinPreloaderBar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }
        .osgl-win-preloader {
          animation: osglWinPreloaderFade var(--osgl-win-preloader-dur, 460ms) cubic-bezier(0.22, 1, 0.36, 1) forwards;
          will-change: transform, opacity;
        }
        .osgl-win-preloader-bar {
          animation: osglWinPreloaderBar 0.75s ease-in-out infinite;
        }
        @keyframes osglWinPulse {
          0%, 100% { transform: scale(1); }
          40% { transform: scale(1.006); }
        }
        .osgl-win-highlight { animation: osglWinPulse 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
        .osgl-mobile-compact .uxu-card { padding: 8px !important; border-radius: 12px !important; }
        .osgl-mobile-compact .uxu-card:has(.uxu-sheetgl-wrapper) { padding: 0 !important; border: none !important; background: transparent !important; box-shadow: none !important; }
        .osgl-mobile-compact .uxu-card__header { padding: 0 0 6px 0 !important; margin-bottom: 6px !important; gap: 6px !important; }
        .osgl-mobile-compact .uxu-card__header:not(:has(.uxu-card__header-action)) { display: none !important; }
        .osgl-mobile-compact .uxu-card__eyebrow,
        .osgl-mobile-compact .uxu-card__subtitle,
        .osgl-mobile-compact .uxu-card__header-icon { display: none !important; }
        .osgl-mobile-compact .uxu-card__title { font-size: 13px !important; line-height: 1.2 !important; }
        .osgl-mobile-compact .uxu-card__body { padding: 0 !important; }
        .osgl-mobile-compact .uxu-stat-card { padding: 10px 12px !important; }
        .osgl-mobile-compact .uxu-stat-card__value { font-size: 1.15rem !important; }
        .osgl-mobile-compact .uxu-stat-card__subtitle { display: none !important; }
        .osgl-mobile-compact .uxu-sheetgl-toolbar,
        .osgl-mobile-compact .uxu-sheetgl-statusbar,
        .osgl-mobile-compact .sg-toolbar,
        .osgl-mobile-compact .sg-formula-bar { display: none !important; }
      `}</style>

      {os.useWebGLAurora && (
        <canvas
          ref={os.canvasRef}
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}
        />
      )}

      <TopMenuBar
        onNavigate={onNavigate}
        locale={os.locale}
        setLocale={os.setLocale}
        showMobileLayout={os.showMobileLayout}
        isMobileViewport={os.isMobileViewport}
        previewDevice={os.previewDevice}
        setPreviewDevice={os.setPreviewDevice}
        arrangeMenuOpen={os.arrangeMenuOpen}
        setArrangeMenuOpen={os.setArrangeMenuOpen}
        arrangeWindows={os.arrangeWindows}
        onSnapActiveWindow={topActiveWindow ? (zone) => os.snapWindow(topActiveWindow.id, zone) : undefined}
        onFullscreenActive={topActiveWindow ? () => os.toggleFullscreen(topActiveWindow.id) : undefined}
        closeAllWindows={() => os.setWindows([])}
        dockVisible={os.dockVisible}
        onToggleDock={() => os.setDockVisible((v) => !v)}
        widgetsVisible={os.widgetsVisible}
        onToggleWidgets={() => os.setWidgetsVisible((v) => !v)}
        enabledWidgets={os.enabledWidgets}
        onToggleWidgetItem={os.toggleWidgetItem}
        onCustomizeWidget={(id, x, y) => {
          if (!os.enabledWidgets[id]) os.toggleWidgetItem(id);
          if (!os.widgetsVisible) os.setWidgetsVisible(true);
          setCustomizingWidget({ id, x, y });
        }}
        onOptimizeWidgets={os.optimizeWidgetLayout}
        onResetWidgetPositions={os.resetWidgetPositions}
        onResetIcons={() => {
          const reset: Record<string, number> = {};
          ENTERPRISE_APPS.forEach((app, idx) => { reset[app.id] = idx; });
          os.setIconSlots(reset);
        }}
        onOpenApp={os.openApp}
        onOpenThemeStudio={() => os.openApp('os-theme-studio')}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        sharedStudioProps={os.sharedStudioProps}
        isDark={os.isDark}
        effectiveIsLightBg={os.effectiveIsLightBg}
      />

      {os.showMobileLayout ? (
        <MobileLauncher
          isMobileViewport={os.isMobileViewport}
          viewportWidth={os.viewportSize.w}
          desktopBackground={os.desktopBackground}
          isDark={os.isDark}
          chromePillBg={os.chromePillBg}
          chromeBorder={os.chromeBorder}
          chromeText={os.chromeText}
          glassBlur={os.glassBlur}
          barTextColor={os.barTextColor}
          effectiveIsLightBg={os.effectiveIsLightBg}
          paletteTokens={os.paletteTokens}
          iconBgStyle={os.iconBgStyle}
          iconBgColor={os.iconBgColor}
          iconGradColor1={os.iconGradColor1}
          iconGradColor2={os.iconGradColor2}
          iconColor={os.iconColor}
          searchQuery={os.searchQuery}
          setSearchQuery={os.setSearchQuery}
          mobileOpenAppId={os.mobileOpenAppId}
          setMobileOpenAppId={os.setMobileOpenAppId}
          dockVisible={os.dockVisible}
          onOpenApp={os.openApp}
          renderWindowContent={renderWindowContent}
          sharedStudioProps={os.sharedStudioProps}
          locale={os.locale}
          glassOpacity={os.glassOpacity}
          qualityMode={os.qualityMode}
          setQualityMode={os.sharedStudioProps.setQualityMode}
          openWindowCount={os.windows.length}
          widgetsVisible={os.widgetsVisible}
          onToggleWidgets={() => os.setWidgetsVisible((v) => !v)}
          enabledWidgets={os.enabledWidgets}
          onToggleWidgetItem={os.toggleWidgetItem}
        />
      ) : (
        <DesktopGrid
          isDark={os.isDark}
          barTextColor={os.barTextColor}
          effectiveIsLightBg={os.effectiveIsLightBg}
          primaryColor={os.paletteTokens.primary}
          iconBgStyle={os.iconBgStyle}
          iconBgColor={os.iconBgColor}
          iconGradColor1={os.iconGradColor1}
          iconGradColor2={os.iconGradColor2}
          iconColor={os.iconColor}
          iconSizePx={os.iconSizePx}
          iconGlyphScale={os.iconGlyphScale}
          iconLabelScale={os.iconLabelScale}
          viewportSize={os.viewportSize}
          iconSlots={os.iconSlots}
          setIconSlots={os.setIconSlots}
          selectedAppIds={os.selectedAppIds}
          setSelectedAppIds={os.setSelectedAppIds}
          windows={os.windows}
          onOpenApp={os.openApp}
          folders={os.folders}
          renamingFolderId={os.renamingFolderId}
          onOpenFolder={(folderId) => os.setOpenFolderId(folderId)}
          onCommitRenameFolder={os.renameFolder}
          onDropAppsIntoFolder={os.moveAppsToFolder}
          onOpenItemContextMenu={(e, kind, targetId) => {
            os.setContextMenu(null);
            os.setArrangeMenuOpen(false);
            os.setItemContextMenu({ x: e.clientX, y: e.clientY, kind, targetId });
          }}
        >
          {os.widgetsVisible && (
            <DesktopWidgets
              locale={os.locale}
              isDark={os.isDark}
              glassOpacity={os.glassOpacity}
              glassBlur={os.glassBlur}
              primaryColor={os.paletteTokens.primary}
              qualityMode={os.qualityMode}
              setQualityMode={os.sharedStudioProps.setQualityMode}
              openWindowCount={os.windows.length}
              enabledWidgets={os.enabledWidgets}
              widgetPositions={os.widgetPositions}
              onMoveWidget={os.updateWidgetPosition}
              widgetSizes={os.widgetSizes}
              onResizeWidget={os.updateWidgetSize}
              widgetUserPrefs={os.widgetUserPrefs}
              onOpenCustomize={(id, x, y) => setCustomizingWidget({ id, x, y })}
              viewportSize={os.viewportSize}
              onOpenApp={os.openApp}
            />
          )}

          <FloatingWindows
            windows={os.windows}
            setWindows={os.setWindows}
            closingWindowIds={os.closingWindowIds}
            minimizingWindowIds={os.minimizingWindowIds}
            highlightedWindowId={os.highlightedWindowId}
            windowAnimation={os.windowAnimation}
            windowMinimizeAnimation={os.windowMinimizeAnimation}
            windowAnimationIntensity={os.windowAnimationIntensity}
            windowSnapEnabled={os.windowSnapEnabled}
            windowControlsSide={os.windowControlsSide}
            windowHeaderColorMode={os.windowHeaderColorMode}
            iconBgStyle={os.iconBgStyle}
            iconBgColor={os.iconBgColor}
            iconGradColor1={os.iconGradColor1}
            iconGradColor2={os.iconGradColor2}
            iconColor={os.iconColor}
            iconGlyphScale={os.iconGlyphScale}
            isDark={os.isDark}
            qualityMode={os.qualityMode}
            glassOpacity={os.glassOpacity}
            glassBlur={os.glassBlur}
            customRadiusPx={os.preferences.customRadiusPx}
            paletteTokens={os.paletteTokens}
            dockVisible={os.dockVisible}
            onFocus={os.focusWindow}
            onClose={os.closeWindow}
            onMinimize={os.toggleMinimize}
            onMaximize={os.toggleMaximize}
            onFullscreen={os.toggleFullscreen}
            onSnapWindow={os.snapWindow}
            renderWindowContent={renderWindowContent}
            sharedStudioProps={os.sharedStudioProps}
          />

          {os.itemContextMenu && (
            <ItemContextMenu
              menu={os.itemContextMenu}
              isDark={os.isDark}
              allApps={ENTERPRISE_APPS}
              folders={os.folders}
              windows={os.windows}
              effectiveDockIds={os.dockAppIds}
              selectedAppIds={os.selectedAppIds}
              onOpenApp={os.openApp}
              onMinimizeWindow={os.toggleMinimize}
              onCloseWindow={os.closeWindow}
              onOpenFolder={(folderId) => os.setOpenFolderId(folderId)}
              onStartRenameFolder={(folderId) => os.setRenamingFolderId(folderId)}
              onOpenFolderIconPicker={(folderId) => os.setIconPickerFolderId(folderId)}
              onDissolveFolder={os.dissolveFolder}
              onTogglePinToDock={os.togglePinToDock}
              onOpenDockCustomizer={() => os.setDockCustomizerOpen(true)}
              onMoveAppsToFolder={(fId, ids) => {
                os.moveAppsToFolder(fId, ids);
                os.setSelectedAppIds([]);
              }}
              onCreateFolderWithApps={(ids) => {
                os.createFolder({ initialAppIds: ids });
                os.setSelectedAppIds([]);
              }}
              onCloseMenu={() => os.setItemContextMenu(null)}
            />
          )}

          {os.contextMenu && (
            <ContextMenu
              position={os.contextMenu}
              isDark={os.isDark}
              wallpaper={os.wallpaper}
              selectedAppIds={os.selectedAppIds}
              dockVisible={os.dockVisible}
              dockAppIds={os.dockAppIds}
              onOpenApp={os.openApp}
              onCreateFolder={(ids) => {
                os.createFolder({ initialAppIds: ids });
                os.setSelectedAppIds([]);
              }}
              onOpenDockCustomizer={() => os.setDockCustomizerOpen(true)}
              onArrange={os.arrangeWindows}
              onSelectWallpaper={(wpId) => {
                os.setCustomBgUrl('');
                os.setWallpaper(wpId);
              }}
              onToggleDock={() => os.setDockVisible((v) => !v)}
              onTogglePinToDock={os.togglePinToDock}
              onResetIcons={() => {
                const reset: Record<string, number> = {};
                ENTERPRISE_APPS.forEach((app, idx) => { reset[app.id] = idx; });
                os.setIconSlots(reset);
              }}
              onCloseAll={() => os.setWindows([])}
              onCloseMenu={() => os.setContextMenu(null)}
            />
          )}

          {os.dockVisible && (
            <Dock
              isDark={os.isDark}
              glassBlur={os.glassBlur}
              windows={os.windows}
              dockAppIds={os.dockAppIds}
              onTogglePinToDock={os.togglePinToDock}
              onReorderDockApps={os.reorderDockApps}
              locale={os.locale}
              iconBgStyle={os.iconBgStyle}
              iconBgColor={os.iconBgColor}
              iconGradColor1={os.iconGradColor1}
              iconGradColor2={os.iconGradColor2}
              iconColor={os.iconColor}
              primaryColor={os.paletteTokens.primary}
              onOpenApp={os.openApp}
              onMinimizeApp={os.toggleMinimize}
              onCloseApp={(appId) => {
                const win = os.windows.find((w) => w.appId === appId);
                if (win) os.closeWindow(win.id);
              }}
              onOpenDockCustomizer={() => os.setDockCustomizerOpen(true)}
              onArrangeGrid={() => os.arrangeWindows('grid')}
              onResetWindows={() =>
                os.setWindows([
                  {
                    id: `win-overview-${Date.now()}`,
                    appId: 'overview',
                    x: 320,
                    y: 62,
                    width: 680,
                    height: 480,
                    zIndex: os.topZ + 1,
                    minimized: false,
                    maximized: false,
                  },
                ])
              }
              onCloseAll={() => os.setWindows([])}
            />
          )}
        </DesktopGrid>
      )}

      <DesktopFolderPopoverModal
        folder={activeOpenFolder}
        allDesktopApps={ENTERPRISE_APPS}
        isDark={os.isDark}
        primaryColor={os.paletteTokens.primary}
        iconBgStyle={os.iconBgStyle}
        iconBgColor={os.iconBgColor}
        iconGradColor1={os.iconGradColor1}
        iconGradColor2={os.iconGradColor2}
        iconColor={os.iconColor}
        onClose={() => os.setOpenFolderId(null)}
        onOpenApp={os.openApp}
        onRenameFolder={os.renameFolder}
        onRecolorFolder={os.recolorFolder}
        onOpenIconPicker={(folderId) => {
          os.setOpenFolderId(null);
          os.setIconPickerFolderId(folderId);
        }}
        onSetFolderApps={os.setFolderApps}
        onRemoveAppFromFolder={os.removeAppFromFolder}
        onDissolveFolder={os.dissolveFolder}
      />

      {(() => {
        const iconPickerFolder = os.iconPickerFolderId
          ? os.folders.find((f) => f.id === os.iconPickerFolderId) ?? null
          : null;
        const iconPickerApps = iconPickerFolder
          ? iconPickerFolder.appIds
              .map((id) => ENTERPRISE_APPS.find((a) => a.id === id))
              .filter((a): a is (typeof ENTERPRISE_APPS)[number] => Boolean(a))
          : [];
        return (
          <FolderIconPickerModal
            folder={iconPickerFolder}
            folderApps={iconPickerApps}
            isDark={os.isDark}
            primaryColor={os.paletteTokens.primary}
            iconBgStyle={os.iconBgStyle}
            iconBgColor={os.iconBgColor}
            iconGradColor1={os.iconGradColor1}
            iconGradColor2={os.iconGradColor2}
            iconColor={os.iconColor}
            onSave={os.updateFolderIcon}
            onClose={() => os.setIconPickerFolderId(null)}
          />
        );
      })()}

      <DockCustomizerPopover
        open={os.dockCustomizerOpen}
        allDesktopApps={ENTERPRISE_APPS}
        effectiveDockIds={os.dockAppIds}
        isDark={os.isDark}
        primaryColor={os.paletteTokens.primary}
        iconBgStyle={os.iconBgStyle}
        iconBgColor={os.iconBgColor}
        iconGradColor1={os.iconGradColor1}
        iconGradColor2={os.iconGradColor2}
        iconColor={os.iconColor}
        onTogglePinToDock={os.togglePinToDock}
        onReorderDock={(fromId, toId) => os.reorderDockApps(fromId, toId, 'before')}
        onResetDockToDefault={os.resetDockToDefault}
        onClose={() => os.setDockCustomizerOpen(false)}
      />

      {customizingWidget && activeCustomWidgetLabel && (
        <WidgetCustomizePopover
          target={{ x: customizingWidget.x, y: customizingWidget.y }}
          title={os.locale === 'tr' ? activeCustomWidgetLabel.tr : activeCustomWidgetLabel.en}
          defaultSize={DEFAULT_WIDGET_SIZES[customizingWidget.id]}
          customFields={DEMO_WIDGET_CUSTOM_FIELDS[customizingWidget.id]}
          currentSize={os.widgetSizes[customizingWidget.id] ?? DEFAULT_WIDGET_SIZES[customizingWidget.id]}
          prefs={os.widgetUserPrefs[customizingWidget.id] ?? {}}
          locale={os.locale}
          isDark={os.isDark}
          primaryColor={os.paletteTokens.primary}
          onUpdatePrefs={(patch) => os.updateWidgetUserPrefs(customizingWidget.id, patch)}
          onResize={(sz) => os.updateWidgetSize(customizingWidget.id, sz)}
          onHideWidget={() => os.toggleWidgetItem(customizingWidget.id)}
          onResetWidget={() => os.resetSingleWidgetPrefs(customizingWidget.id)}
          onClose={() => setCustomizingWidget(null)}
        />
      )}

      <CommandPalette
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        actions={spotlightActions}
        placeholder={
          os.locale === 'tr'
            ? 'Uygulama, pencere veya komut ara...'
            : 'Search apps, windows or commands...'
        }
      />
    </div>
    </LiquidGlassProvider>
  );
}

export default OSGLDemo;
