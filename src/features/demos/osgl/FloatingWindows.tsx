import React, { useMemo } from 'react';
import { GlassLayer, type GlassOptics } from '../../../components/liquid-glass';
import { GoogleIcon } from '../../../components/primitives';
import { useFloatingWindowPointer } from '../../osgl/useFloatingWindowPointer';
import {
  computeSnapBounds,
  RESIZE_HANDLE_SPECS,
  type SnapZone,
} from '../../osgl/windowGeometry';
import {
  ENTERPRISE_APPS,
  type FloatingWindowState,
  type IconBgStyle,
  type QualityMode,
  type WindowControlsSide,
  type WindowHeaderColorMode,
  type WindowMinimizeAnimation,
} from './types';
import { resolveWindowHeaderStyle, shouldUseTrafficLightPill } from '../../osgl/windowHeaderStyle';
import { computeDockGlideVector, useWindowLaunchPreloader, WindowLaunchPreloader } from '../../osgl/WindowLaunchPreloader';
import { WebGLWindowFxCanvas } from '../../osgl/WebGLWindowFxCanvas';
import { PersistedWindowBody } from '../../osgl/useWindowBodyPersistence';
import { resolveIconSurface, type OSWorkspaceApp } from '../../osgl/types';
import { TrafficLights } from './WindowChrome';
import { WindowContent } from './WindowContent';
import { FULLBLEED_APP_IDS } from './useWindowManager';

export function FloatingWindows({
  windows,
  setWindows,
  closingWindowIds,
  minimizingWindowIds = [],
  highlightedWindowId,
  windowAnimation,
  windowMinimizeAnimation = 'scale',
  windowAnimationIntensity = 100,
  windowSnapEnabled = true,
  windowControlsSide = 'right',
  windowHeaderColorMode = 'full',
  iconBgStyle = 'vivid',
  iconBgColor = '',
  iconGradColor1 = '',
  iconGradColor2 = '',
  iconColor = '',
  iconGlyphScale = 100,
  isDark = false,
  qualityMode,
  glassOpacity,
  glassBlur,
  customRadiusPx,
  paletteTokens,
  dockVisible = true,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  onFullscreen,
  onSnapWindow,
  renderWindowContent,
  sharedStudioProps,
}: {
  windows: FloatingWindowState[];
  setWindows: React.Dispatch<React.SetStateAction<FloatingWindowState[]>>;
  closingWindowIds: string[];
  minimizingWindowIds?: string[];
  highlightedWindowId: string | null;
  windowAnimation: boolean;
  windowMinimizeAnimation?: WindowMinimizeAnimation;
  windowAnimationIntensity?: number;
  windowSnapEnabled?: boolean;
  windowControlsSide?: WindowControlsSide;
  windowHeaderColorMode?: WindowHeaderColorMode;
  iconBgStyle?: IconBgStyle;
  iconBgColor?: string;
  iconGradColor1?: string;
  iconGradColor2?: string;
  iconColor?: string;
  iconGlyphScale?: number;
  isDark?: boolean;
  qualityMode: QualityMode;
  glassOpacity: number;
  glassBlur: number;
  customRadiusPx?: number;
  paletteTokens: {
    primary: string;
    bgElevated: string;
    borderStrong: string;
    borderSubtle: string;
    surfaceTonal: string;
    textPrimary: string;
  };
  dockVisible?: boolean;
  onFocus: (id: string) => void;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onMaximize: (id: string) => void;
  onFullscreen?: (id: string) => void;
  onSnapWindow?: (id: string, zone: Exclude<SnapZone, null>) => void;
  renderWindowContent?: (appId: string) => React.ReactNode;
  sharedStudioProps: Omit<
    React.ComponentProps<typeof WindowContent>,
    'app' | 'contentWidth' | 'renderWindowContent'
  >;
}) {
  const ptr = useFloatingWindowPointer({
    windows,
    dockVisible,
    windowSnapEnabled,
    setWindows,
    onFocus,
    onSnapWindow: onSnapWindow ?? ((id) => onMaximize(id)),
  });

  const visibleWindows = windows.filter((w) => !w.minimized);
  const { launchingWindowIds, preloaderDurMs } = useWindowLaunchPreloader({
    allWindows: windows,
    visibleWindows,
    windowAnimation,
    qualityMode,
    windowAnimationIntensity,
  });
  const vwNow = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vhNow = typeof window !== 'undefined' ? window.innerHeight : 800;
  const bgElevated = paletteTokens.bgElevated;
  // Large window glass: a frosted, theme-tinted face so the content stays readable over anything
  // (a clear face shows other windows through it), with the slider thumb's water-drop rim: a thin
  // bevel that bends and splits colour at the very edge, lit by a white rim shine.
  const windowTint = Math.min(0.92, Math.max(0.55, glassOpacity));
  const windowBlur = Math.max(14, glassBlur);
  const windowGlassOptics = useMemo<GlassOptics>(
    () => ({
      bendMode: 'bezel',
      tintColor: bgElevated,
      bendDepth: 0.08,
      refraction: 0,
      dispersion: 0,
      zoom: 1,
      rimShine: 0,
      frostMix: 1,
      frostEdge: 0.6,
      saturation: 1.4,
      borderColor: '#ffffff',
      borderAlpha: 0.4,
      borderWidth: 1,
      outlineColor: '#000000',
      outlineAlpha: 0.1,
      outlineWidth: 0.5,
      light: 0,
      mirror: 0,
      cursorLight: false,
      shadow: 0,
      dark: { tintColor: bgElevated, tint: windowTint, borderColor: '#ffffff', borderAlpha: 0.28, outlineColor: '#000000', outlineAlpha: 0.22 },
    }),
    [windowTint, bgElevated]
  );
  const snapRect = ptr.snapPreview ? computeSnapBounds(ptr.snapPreview, vwNow, vhNow, dockVisible) : null;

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
        const app = ENTERPRISE_APPS.find((m) => m.id === win.appId);
        if (!app) return null;
        const isFullBleed = FULLBLEED_APP_IDS.has(app.id);
        const isFullscreen = Boolean(win.fullscreen);
        const isMaximized = Boolean(win.maximized) && !isFullscreen;
        const isClosing = closingWindowIds.includes(win.id);
        const isMinimizing = minimizingWindowIds.includes(win.id);
        const isHighlighted = highlightedWindowId === win.id;
        const animDurMs = Math.max(90, Math.min(340, Math.round(180 * (windowAnimationIntensity / 100))));
        const animTravel = Math.max(0.35, Math.min(1.5, windowAnimationIntensity / 100));
        const radius = isFullscreen ? 0 : customRadiusPx ? customRadiusPx + 6 : 18;
        const maxBottomReserve = dockVisible ? 104 : 20;
        const dockVec = isMinimizing
          ? computeDockGlideVector(
              {
                left: isFullscreen ? 0 : isMaximized ? 14 : win.x,
                top: isFullscreen ? 0 : isMaximized ? 12 : win.y,
                width: isFullscreen ? vwNow : isMaximized ? vwNow - 28 : win.width,
                height: isFullscreen ? vhNow : isMaximized ? vhNow - maxBottomReserve : win.height,
              },
              app.id
            )
          : { dx: 0, dy: 180 };

        const winAnimClass = [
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

        return (
          <div
            key={win.id}
            data-macos-window="true"
            data-osgl-window-app={app.id}
            data-osgl-window-maximized={isMaximized ? 'true' : 'false'}
            data-osgl-window-fullscreen={isFullscreen ? 'true' : 'false'}
            data-glass-host={qualityMode !== 'performance' ? '' : undefined}
            className={winAnimClass}
            ref={(el) => {
              ptr.windowRefs.current[win.id] = el;
            }}
            onMouseDown={() => onFocus(win.id)}
            style={
              {
                '--osgl-win-w': `${win.width}px`,
                '--osgl-win-anim-dur': `${animDurMs}ms`,
                '--osgl-win-anim-travel': String(animTravel),
                '--osgl-dock-dx': `${dockVec.dx}px`,
                '--osgl-dock-dy': `${dockVec.dy}px`,
                '--osgl-win-body-h': isFullscreen
                  ? 'calc(100dvh - 44px)'
                  : `${Math.max(180, win.height - 44)}px`,
                position: isFullscreen ? 'fixed' : 'absolute',
                left: isFullscreen ? 0 : isMaximized ? 14 : win.x,
                top: isFullscreen ? 0 : isMaximized ? 12 : win.y,
                width: isFullscreen ? '100vw' : isMaximized ? 'calc(100% - 28px)' : win.width,
                height: isFullscreen
                  ? '100dvh'
                  : isMaximized
                    ? `calc(100% - ${maxBottomReserve}px)`
                    : win.height,
                maxWidth: isFullscreen ? '100vw' : 'calc(100% - 24px)',
                maxHeight: isFullscreen ? '100dvh' : `calc(100% - ${maxBottomReserve}px)`,
                zIndex: isFullscreen ? 3100 + (win.zIndex % 200) : win.zIndex,
                borderRadius: radius,
                border: isFullscreen
                  ? 'none'
                  : isHighlighted
                    ? `2px solid ${paletteTokens.primary}`
                    : `1px solid ${paletteTokens.borderStrong}`,
                boxShadow: isFullscreen
                  ? 'none'
                  : isHighlighted
                    ? `0 0 0 4px color-mix(in srgb, ${paletteTokens.primary} 32%, transparent), 0 28px 80px color-mix(in srgb, ${paletteTokens.primary} 45%, rgba(0,0,0,0.45))`
                    : `0 28px 70px rgba(0, 0, 0, 0.34), inset 0 1px 0 ${paletteTokens.surfaceTonal}`,
                transition: 'border-color 0.18s ease, box-shadow 0.22s ease',
                display: 'flex',
                flexDirection: 'column',
                color: paletteTokens.textPrimary,
              } as React.CSSProperties
            }
          >
            {/* While dragged/resized the glass is swapped for a flat tint: re-reading the page behind it every frame made it stutter. */}
            {/* GlassCard methodology: WebGL2 GlassLayer (first child of the data-glass-host) in quality mode; CSS frost fallback otherwise */}
            {qualityMode !== 'performance' && ptr.movingWinId !== win.id ? (
              <GlassLayer material="clear" tint={windowTint} blur={windowBlur} live={false} swell={false} optics={windowGlassOptics} />
            ) : (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: radius,
                  backgroundColor: `color-mix(in srgb, ${paletteTokens.bgElevated} ${Math.round(glassOpacity * 100)}%, transparent)`,
                  pointerEvents: 'none',
                  zIndex: 0,
                }}
              />
            )}
            {(() => {
              const iconSurf = resolveIconSurface(
                app as unknown as OSWorkspaceApp,
                iconBgStyle,
                paletteTokens.primary,
                isDark,
                iconColor,
                iconBgColor,
                iconGradColor1,
                iconGradColor2
              );
              const titleGlyphSize = Math.max(11, Math.min(20, Math.round(14 * (iconGlyphScale / 100))));
              const isFocused = visibleWindows.length === 0 || win.zIndex >= Math.max(...visibleWindows.map((w) => w.zIndex));
              const headerStyle = resolveWindowHeaderStyle({
                mode: windowHeaderColorMode,
                app: app as unknown as OSWorkspaceApp,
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
                    if (isFullscreen && onFullscreen) onFullscreen(win.id);
                    else onMaximize(win.id);
                  }}
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    height: 44,
                    padding: '0 14px',
                    borderTopLeftRadius: radius,
                    borderTopRightRadius: radius,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    ...(headerStyle.background
                      ? { background: headerStyle.background }
                      : { backgroundColor: headerStyle.backgroundColor }),
                    color: headerStyle.textColor,
                    borderBottom: headerStyle.borderBottom,
                    cursor: isFullscreen ? 'default' : 'grab',
                    userSelect: 'none',
                    flexShrink: 0,
                  }}
                >
                  {windowControlsSide === 'left' && (
                    <TrafficLights
                      maximized={isMaximized}
                      fullscreen={isFullscreen}
                      focused={isFocused}
                      controlsSide="left"
                      pill={shouldUseTrafficLightPill(windowHeaderColorMode, 'left')}
                      onClose={() => onClose(win.id)}
                      onMinimize={() => onMinimize(win.id)}
                      onMaximize={() => onMaximize(win.id)}
                      onFullscreen={onFullscreen ? () => onFullscreen(win.id) : undefined}
                    />
                  )}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      minWidth: 0,
                      flex: 1,
                    }}
                  >
                    <div
                      style={{
                        margin: '0 4px',
                        width: 24,
                        height: 24,
                        borderRadius: 7,
                        background: iconSurf.background,
                        color: iconSurf.color,
                        border: iconSurf.border ?? '1px solid rgba(255, 255, 255, 0.28)',
                        boxShadow: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <GoogleIcon name={app.googleIcon} size={titleGlyphSize} />
                    </div>
                    <span style={{ fontSize: 13.5, fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{app.label}</span>
                  </div>
                  {windowControlsSide !== 'left' && (
                    <TrafficLights
                      maximized={isMaximized}
                      fullscreen={isFullscreen}
                      focused={isFocused}
                      controlsSide="right"
                      pill={shouldUseTrafficLightPill(windowHeaderColorMode, 'right')}
                      onClose={() => onClose(win.id)}
                      onMinimize={() => onMinimize(win.id)}
                      onMaximize={() => onMaximize(win.id)}
                      onFullscreen={onFullscreen ? () => onFullscreen(win.id) : undefined}
                    />
                  )}
                </div>
              );
            })()}

            <PersistedWindowBody
              appId={app.id}
              className="macosgl-scroll osgl-win-container"
              style={{
                position: 'relative',
                zIndex: 1,
                flex: 1,
                minHeight: 0,
                borderBottomLeftRadius: radius,
                borderBottomRightRadius: radius,
                display: 'flex',
                flexDirection: 'column',
                padding: isFullBleed ? 0 : 20,
                overflowY: isFullBleed ? 'hidden' : 'auto',
                overflowX: 'hidden',
              }}
            >
              <WindowContent
                app={app}
                contentWidth={
                  isFullscreen
                    ? vwNow
                    : isMaximized
                      ? vwNow - 28
                      : win.width
                }
                renderWindowContent={renderWindowContent}
                {...sharedStudioProps}
              />
            </PersistedWindowBody>

            {launchingWindowIds.includes(win.id) && (
              <WindowLaunchPreloader
                app={app as unknown as OSWorkspaceApp}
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
                app={app as unknown as OSWorkspaceApp}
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

            {!isFullscreen &&
              !isMaximized &&
              RESIZE_HANDLE_SPECS.map((spec) => (
                <div
                  key={spec.dir}
                  data-osgl-resize={spec.dir}
                  aria-label={spec.label}
                  title={spec.dir === 'se' ? 'Boyutlandır' : undefined}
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
                        width: 8,
                        height: 8,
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
