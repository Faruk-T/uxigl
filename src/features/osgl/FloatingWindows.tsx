import React, { useLayoutEffect, useMemo } from 'react';
import { Badge } from '../../components/primitives';
import { GoogleIcon } from '../../components/primitives';
import { GlassLayer, type GlassOptics } from '../../components/liquid-glass';
import { TrafficLights } from './WindowChrome';
import {
  OS_THEME_STUDIO_APP_ID,
  resolveIconSurface,
  type FloatingWindowState,
  type IconBgStyle,
  type OSWorkspaceApp,
  type QualityMode,
  type WindowControlsSide,
  type WindowHeaderColorMode,
  type WindowMinimizeAnimation,
} from './types';
import { resolveWindowHeaderStyle, shouldUseTrafficLightPill } from './windowHeaderStyle';
import { computeDockGlideVector, useWindowLaunchPreloader, WindowLaunchPreloader } from './WindowLaunchPreloader';
import { WebGLWindowFxCanvas } from './WebGLWindowFxCanvas';
import { PersistedWindowBody } from './useWindowBodyPersistence';
import { useFloatingWindowPointer } from './useFloatingWindowPointer';
import { getLogicalViewportSize } from './displayScaleUtils';
import { computeSnapBounds, RESIZE_HANDLE_SPECS, type SnapZone } from './windowGeometry';
import { WINDOW_Z_MAX } from './windowStateReducers';

export function FloatingWindows({
  apps, windows, setWindows, closingWindowIds, minimizingWindowIds = [], highlightedWindowId,
  windowAnimation, windowMinimizeAnimation = 'scale', windowAnimationIntensity = 100, windowSnapEnabled = true,
  windowControlsSide = 'right', windowHeaderColorMode = 'full',
  iconBgStyle = 'vivid', iconBgColor = '', iconGradColor1 = '', iconGradColor2 = '', iconColor = '', iconGlyphScale = 100, isDark = false,
  qualityMode, glassOpacity, glassBlur,
  customRadiusPx, paletteTokens, dockVisible = true,
  onFocus, onClose, onMinimize, onMaximize, onFullscreen, onSnapWindow,
  renderWindowContent, renderThemeStudio,
}: {
  apps: OSWorkspaceApp[]; windows: FloatingWindowState[];
  setWindows: React.Dispatch<React.SetStateAction<FloatingWindowState[]>>;
  closingWindowIds: string[]; minimizingWindowIds?: string[]; highlightedWindowId: string | null;
  windowAnimation: boolean; windowMinimizeAnimation?: WindowMinimizeAnimation; windowAnimationIntensity?: number; windowSnapEnabled?: boolean;
  windowControlsSide?: WindowControlsSide; windowHeaderColorMode?: WindowHeaderColorMode;
  iconBgStyle?: IconBgStyle; iconBgColor?: string; iconGradColor1?: string; iconGradColor2?: string; iconColor?: string; iconGlyphScale?: number; isDark?: boolean;
  qualityMode: QualityMode;
  glassOpacity: number; glassBlur: number; customRadiusPx?: number;
  paletteTokens: {
    primary: string; bgElevated: string; borderStrong: string;
    borderSubtle: string; surfaceTonal: string; textPrimary: string;
  };
  dockVisible?: boolean;
  onFocus: (id: string) => void; onClose: (id: string) => void; onMinimize: (id: string) => void;
  onMaximize: (id: string) => void; onFullscreen: (id: string) => void;
  onSnapWindow: (id: string, zone: Exclude<SnapZone, null>) => void;
  renderWindowContent: (appId: string) => React.ReactNode;
  renderThemeStudio: () => React.ReactNode;
}) {
  const ptr = useFloatingWindowPointer({ windows, dockVisible, windowSnapEnabled, setWindows, onFocus, onSnapWindow });

  useLayoutEffect(() => {
    for (const win of windows) {
      const el = ptr.windowRefs.current[win.id];
      if (!el || win.minimized || win.maximized || win.fullscreen) continue;
      el.style.left = `${win.x}px`;
      el.style.top = `${win.y}px`;
      el.style.width = `${win.width}px`;
      el.style.height = `${win.height}px`;
    }
  }, [windows, ptr.windowRefs]);

  const visibleWindows = windows.filter((w) => !w.minimized);
  const { launchingWindowIds, preloaderDurMs } = useWindowLaunchPreloader({
    allWindows: windows,
    visibleWindows,
    windowAnimation,
    qualityMode,
    windowAnimationIntensity,
  });
  const topmostWinId =
    visibleWindows.length > 0
      ? visibleWindows.reduce((best, cur) => (cur.zIndex >= best.zIndex ? cur : best)).id
      : null;

  const { w: vwNow, h: vhNow } = getLogicalViewportSize();
  const snapRect = ptr.snapPreview ? computeSnapBounds(ptr.snapPreview, vwNow, vhNow, dockVisible) : null;

  const windowGlassOptics = useMemo<GlassOptics>(
    () => ({
      bendMode: 'radial',
      borderColor: '#000000',
      borderAlpha: 0,
      borderWidth: 0.95,
      outlineColor: '#000000',
      outlineAlpha: 0,
      outlineWidth: 0.1,
      frostMix: 1,
      frostEdge: 1,
      saturation: 1.5,
      refraction: 1,
      bendDepth: 0.7,
      bendCurve: 12,
      dispersion: 0,
      magnify: 0,
      light: 0,
      cursorLight: false,
      shadow: 0,
      dark: {
        tintColor: '#282828',
        tint: glassOpacity,
        borderColor: '#ffffff',
        borderAlpha: 0.45,
        outlineColor: '#000000',
        outlineAlpha: 0.17,
      },
    }),
    [glassOpacity]
  );

  return (
    <>
      {ptr.magneticGuides.map((g, idx) => (
        <div
          key={`${g.orientation}-${g.pos}-${idx}`}
          data-osgl-window-guide={g.kind}
          aria-hidden="true"
          style={
            g.orientation === 'vertical'
              ? {
                position: 'absolute',
                left: g.pos,
                top: g.start,
                width: 0,
                height: Math.max(24, g.end - g.start),
                borderLeft: `1.5px ${g.kind === 'margin' ? 'dashed' : 'solid'} ${paletteTokens.primary}`,
                boxShadow: `0 0 8px ${paletteTokens.primary}`,
                opacity: 0.9,
                pointerEvents: 'none',
                zIndex: 1945,
              }
              : {
                position: 'absolute',
                left: g.start,
                top: g.pos,
                width: Math.max(24, g.end - g.start),
                height: 0,
                borderTop: `1.5px ${g.kind === 'margin' ? 'dashed' : 'solid'} ${paletteTokens.primary}`,
                boxShadow: `0 0 8px ${paletteTokens.primary}`,
                opacity: 0.9,
                pointerEvents: 'none',
                zIndex: 1945,
              }
          }
        />
      ))}

      {snapRect && (
        <div
          data-osgl-snap-preview={ptr.snapPreview ?? undefined}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: snapRect.x + 6,
            top: snapRect.y + 6,
            width: Math.max(120, snapRect.width - 12),
            height: Math.max(120, snapRect.height - 12),
            borderRadius: 14,
            border: `2px dashed ${paletteTokens.primary}`,
            backgroundColor: `color-mix(in srgb, ${paletteTokens.primary} 16%, transparent)`,
            backdropFilter: 'blur(8px)',
            pointerEvents: 'none',
            zIndex: 1940,
            transition: 'all 0.12s ease-out',
          }}
        />
      )}

      {visibleWindows.map((win) => {
        const app = apps.find((m) => m.id === win.appId);
        if (!app) return null;
        const isFocused = win.id === topmostWinId;
        const isFullBleed = Boolean(app.fullBleed);
        const isFullscreen = Boolean(win.fullscreen);
        const isMaximized = Boolean(win.maximized) && !isFullscreen;
        const isTallOrExpanded = isFullscreen || isMaximized || win.height >= 680;
        const isClosing = closingWindowIds.includes(win.id);
        const isMinimizing = minimizingWindowIds.includes(win.id);
        const isHighlighted = highlightedWindowId === win.id;
        const animDurMs = Math.max(90, Math.min(340, Math.round(180 * (windowAnimationIntensity / 100))));
        const animTravel = Math.max(0.35, Math.min(1.5, windowAnimationIntensity / 100));
        const dockVec = isMinimizing
          ? computeDockGlideVector(
              {
                left: isFullscreen ? 0 : isMaximized ? 14 : win.x,
                top: isFullscreen ? 0 : isMaximized ? 10 : win.y,
                width: isFullscreen ? 1280 : win.width,
                height: isFullscreen ? 800 : win.height,
              },
              app.id
            )
          : { dx: 0, dy: 180 };
        const radius = isFullscreen ? 0 : customRadiusPx ? customRadiusPx + 6 : isMaximized ? 18 : 16;
        const maxBottomReserve = dockVisible ? 102 : 20;

        const winClasses = [
          'osgl-window-shell',
          windowAnimation && qualityMode === 'quality'
            ? isClosing
              ? 'macosgl-win-anim-close'
              : isMinimizing && windowMinimizeAnimation !== 'none' && windowAnimationIntensity > 0
                ? `macosgl-win-anim-minimize-${windowMinimizeAnimation}`
                : 'macosgl-win-anim-open'
            : '',
          isHighlighted ? 'osgl-win-highlight' : '',
        ]
          .filter(Boolean)
          .join(' ');

        const bodyHeightVar = isFullscreen
          ? 'calc(100dvh - 38px)'
          : isMaximized
            ? `calc(100dvh - ${44 + maxBottomReserve + 38}px)`
            : `${Math.max(220, win.height - 38)}px`;

        return (
          <div
            key={win.id}
            data-macos-window="true"
            data-osgl-window-app={app.id}
            data-osgl-window-focused={isFocused ? 'true' : 'false'}
            data-osgl-window-maximized={isMaximized ? 'true' : 'false'}
            data-osgl-window-fullscreen={isFullscreen ? 'true' : 'false'}
            data-glass-host={qualityMode !== 'performance' ? '' : undefined}
            className={winClasses}
            ref={(el) => {
              ptr.windowRefs.current[win.id] = el;
            }}
            onMouseDown={() => onFocus(win.id)}
            style={
              {
                '--osgl-win-body-h': bodyHeightVar,
                '--osgl-win-anim-dur': `${animDurMs}ms`,
                '--osgl-win-anim-travel': String(animTravel),
                '--osgl-dock-dx': `${dockVec.dx}px`,
                '--osgl-dock-dy': `${dockVec.dy}px`,
                position: isFullscreen ? 'fixed' : 'absolute',
                left: isFullscreen ? 0 : isMaximized ? 14 : win.x,
                top: isFullscreen ? 0 : isMaximized ? 10 : win.y,
                width: isFullscreen ? '100vw' : isMaximized ? 'calc(100% - 28px)' : win.width,
                height: isFullscreen ? '100dvh' : isMaximized ? `calc(100% - ${maxBottomReserve}px)` : win.height,
                maxWidth: isFullscreen ? '100vw' : isMaximized ? 'calc(100% - 24px)' : '100%',
                maxHeight: isFullscreen ? '100dvh' : isMaximized ? `calc(100% - ${maxBottomReserve}px)` : '100%',
                zIndex: isFullscreen ? 3100 + (win.zIndex % 200) : Math.min(win.zIndex, WINDOW_Z_MAX),
                borderRadius: radius,
                border: isFullscreen
                  ? 'none'
                  : isHighlighted
                    ? `2px solid ${paletteTokens.primary}`
                    : isFocused
                      ? `1px solid color-mix(in srgb, ${paletteTokens.primary} 22%, ${paletteTokens.borderSubtle})`
                      : `1px solid ${paletteTokens.borderSubtle}`,
                boxShadow: isFullscreen
                  ? 'none'
                  : isHighlighted
                    ? `0 0 0 3px color-mix(in srgb, ${paletteTokens.primary} 28%, transparent), 0 28px 80px rgba(0,0,0,0.48)`
                    : isFocused
                      ? `0 28px 70px rgba(0, 0, 0, 0.45), 0 8px 24px rgba(0, 0, 0, 0.24), inset 0 1px 0 ${paletteTokens.surfaceTonal}`
                      : `0 16px 40px rgba(0, 0, 0, 0.28), 0 4px 12px rgba(0, 0, 0, 0.14)`,
                transition: 'border-color 0.18s ease, box-shadow 0.22s ease',
                contain: 'layout style',
                display: 'flex',
                flexDirection: 'column',
                color: paletteTokens.textPrimary,
              } as React.CSSProperties
            }
          >
            {/* GlassCard methodology: WebGL2 GlassLayer as the host's first child */}
            {qualityMode !== 'performance' ? (
              <GlassLayer
                material="clear"
                tint={glassOpacity}
                blur={glassBlur}
                live={false}
                swell={false}
                optics={windowGlassOptics}
              />
            ) : (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: radius,
                  backgroundColor: isDark
                    ? `rgba(40, 40, 40, ${glassOpacity.toFixed(2)})`
                    : `rgba(255, 255, 255, ${glassOpacity.toFixed(2)})`,
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
            )}

            {(() => {
              const iconSurf = resolveIconSurface(
                app,
                iconBgStyle,
                paletteTokens.primary,
                isDark,
                iconColor,
                iconBgColor,
                iconGradColor1,
                iconGradColor2
              );
              const titleGlyphSize = Math.max(11, Math.min(20, Math.round(14 * (iconGlyphScale / 100))));
              const headerStyle = resolveWindowHeaderStyle({
                mode: windowHeaderColorMode,
                app,
                iconBgStyle,
                primaryColor: paletteTokens.primary,
                isDark,
                iconBgColor,
                iconGradColor1,
                iconGradColor2,
                iconColor,
                isFocused,
                paletteTokens,
              });
              return (
                <div
                  data-osgl-window-titlebar="true"
                  data-osgl-window-header-mode={windowHeaderColorMode}
                  onPointerDown={(e) => ptr.handlePointerDownTitle(e, win)}
                  onPointerMove={ptr.handlePointerMoveTitle}
                  onPointerUp={ptr.finishDragTitle}
                  onPointerCancel={ptr.finishDragTitle}
                  onDoubleClick={() => {
                    if (isFullscreen) onFullscreen(win.id);
                    else onMaximize(win.id);
                  }}
                  style={{
                    position: 'relative', zIndex: 2, height: 38, padding: '0 14px',
                    borderTopLeftRadius: radius, borderTopRightRadius: radius,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
                    ...(headerStyle.background
                      ? { background: headerStyle.background }
                      : { backgroundColor: headerStyle.backgroundColor }),
                    color: headerStyle.textColor,
                    borderBottom: headerStyle.borderBottom,
                    cursor: isFullscreen ? 'default' : 'grab',
                    userSelect: 'none', flexShrink: 0,
                  }}
                >
                  {windowControlsSide === 'left' && (
                    <TrafficLights
                      side="left"
                      pill={shouldUseTrafficLightPill(windowHeaderColorMode, 'left')}
                      maximized={isMaximized}
                      fullscreen={isFullscreen}
                      focused={isFocused}
                      onClose={() => onClose(win.id)}
                      onMinimize={() => onMinimize(win.id)}
                      onMaximize={() => onMaximize(win.id)}
                      onFullscreen={() => onFullscreen(win.id)}
                    />
                  )}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1, justifyContent: windowControlsSide === 'left' ? 'flex-start' : undefined }}>
                    <span
                      className="osgl-window-titlebar-icon"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        background: iconSurf.background,
                        color: iconSurf.color,
                        border: iconSurf.border ?? '1px solid rgba(255, 255, 255, 0.28)',
                        boxShadow: 'none',
                        flexShrink: 0,
                        overflow: 'hidden',
                      }}
                    >
                      {app.iconNode ?? <GoogleIcon name={app.googleIcon} size={titleGlyphSize} />}
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0, overflow: 'hidden' }}>
                      {app.category && (
                        <>
                          <span style={{ fontSize: 12, fontWeight: 500, color: headerStyle.mutedTextColor, opacity: headerStyle.isVibrant ? 0.9 : 0.62, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {app.category}
                          </span>
                          <span style={{ fontSize: 12, color: headerStyle.mutedTextColor, opacity: headerStyle.isVibrant ? 0.65 : 0.4, flexShrink: 0 }} aria-hidden="true">/</span>
                        </>
                      )}
                      <span style={{ fontSize: 13, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {app.label}
                      </span>
                    </div>
                  </div>
                  {app.headerActions && (
                    <div
                      onPointerDown={(e) => e.stopPropagation()}
                      onDoubleClick={(e) => e.stopPropagation()}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}
                    >
                      {app.headerActions}
                    </div>
                  )}
                  {windowControlsSide !== 'left' && (
                    <TrafficLights
                      side="right"
                      pill={shouldUseTrafficLightPill(windowHeaderColorMode, 'right')}
                      maximized={isMaximized}
                      fullscreen={isFullscreen}
                      focused={isFocused}
                      onClose={() => onClose(win.id)}
                      onMinimize={() => onMinimize(win.id)}
                      onMaximize={() => onMaximize(win.id)}
                      onFullscreen={() => onFullscreen(win.id)}
                    />
                  )}
                </div>
              );
            })()}

            <PersistedWindowBody
              appId={app.id}
              className={`macosgl-scroll osgl-window-body ${isTallOrExpanded ? 'osgl-window-body--expanded' : ''}`}
              style={{
                position: 'relative', zIndex: 1, flex: 1, minHeight: 0,
                borderBottomLeftRadius: radius, borderBottomRightRadius: radius,
                display: 'flex', flexDirection: 'column',
                padding: isFullBleed ? 0 : 12,
                overflowY: isFullBleed ? 'hidden' : 'auto',
                overflowX: 'hidden',
                background: 'transparent',
                color: 'var(--text)',
              }}
            >
              {app.id === OS_THEME_STUDIO_APP_ID ? renderThemeStudio() : renderWindowContent(app.id)}
            </PersistedWindowBody>

            {launchingWindowIds.includes(win.id) && (
              <WindowLaunchPreloader
                app={app}
                iconBgStyle={iconBgStyle}
                primaryColor={paletteTokens.primary}
                isDark={isDark}
                iconColor={iconColor}
                iconBgColor={iconBgColor}
                iconGradColor1={iconGradColor1}
                iconGradColor2={iconGradColor2}
                preloaderDurMs={preloaderDurMs}
                intensity={windowAnimationIntensity}
                radius={radius}
              />
            )}

            {isMinimizing && windowAnimation && qualityMode === 'quality' && windowMinimizeAnimation !== 'none' && windowAnimationIntensity > 0 && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none', borderRadius: radius }}>
                <WebGLWindowFxCanvas
                  mode="minimize"
                  variant={windowMinimizeAnimation}
                  gradient={app.gradient}
                  fallbackColor={paletteTokens.primary}
                  durationMs={animDurMs}
                  intensity={windowAnimationIntensity}
                  borderRadius={radius}
                />
              </div>
            )}

            {launchingWindowIds.includes(win.id) && (
              <WindowLaunchPreloader
                app={app}
                iconBgStyle={iconBgStyle}
                primaryColor={paletteTokens.primary}
                isDark={isDark}
                iconColor={iconColor}
                iconBgColor={iconBgColor}
                iconGradColor1={iconGradColor1}
                iconGradColor2={iconGradColor2}
                preloaderDurMs={preloaderDurMs}
                radius={radius}
              />
            )}

            {isMinimizing && windowAnimation && qualityMode === 'quality' && windowMinimizeAnimation !== 'none' && windowAnimationIntensity > 0 && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 25, pointerEvents: 'none', borderRadius: radius }}>
                <WebGLWindowFxCanvas
                  mode="minimize"
                  variant={windowMinimizeAnimation}
                  gradient={app.gradient}
                  fallbackColor={paletteTokens.primary}
                  durationMs={animDurMs}
                  intensity={windowAnimationIntensity}
                  borderRadius={radius}
                />
              </div>
            )}

            {!isFullscreen && !isMaximized &&
              RESIZE_HANDLE_SPECS.map((spec) => (
                <div
                  key={spec.dir}
                  data-osgl-resize={spec.dir}
                  aria-label={spec.label}
                  title={spec.dir === 'se' ? 'Pencereyi Boyutlandır' : undefined}
                  className={spec.dir === 'se' ? 'macosgl-resize-handle' : undefined}
                  onPointerDown={(e) => ptr.handlePointerDownResize(e, win, spec.dir)}
                  onPointerMove={ptr.handlePointerMoveResize}
                  onPointerUp={ptr.finishResize}
                  onPointerCancel={ptr.finishResize}
                  style={{ ...spec.style, cursor: spec.cursor, touchAction: 'none' }}
                >
                  {spec.dir === 'se' && (
                    <div
                      style={{
                        width: 8, height: 8,
                        borderRight: '2px solid currentColor',
                        borderBottom: '2px solid currentColor',
                        borderRadius: 1,
                      }}
                    />
                  )}
                </div>
              ))}
          </div>
        );
      })}
    </>
  );
}
