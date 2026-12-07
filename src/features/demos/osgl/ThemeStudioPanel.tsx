import type {
  FontFamilyPreset,
  FontFamilyPresetDefinition,
  GoogleIconStyle,
  SeedPaletteDefinition,
  SeedPaletteId,
  ThemeMode,
  ThemePreferences,
  WorkspaceShellPreset,
} from '../../../core/contracts/ThemeContract';
import { useTheme } from '../../../providers/ThemeProvider';
import { OSThemeStudioPanel } from '../../osgl/OSThemeStudioPanel';
import type { OSWallpaperId as CoreOSWallpaperId } from '../../osgl/osglEngine';
import type { OSWallpaperId } from '../OSGLEngine';
import type {
  BgMode,
  FixedWindowSize,
  IconBgStyle,
  QualityMode,
  WindowControlsSide,
  WindowHeaderColorMode,
  WindowMinimizeAnimation,
  WindowOpenMode,
} from './types';

export interface ThemeStudioPanelProps {
  wallpaper: OSWallpaperId;
  setWallpaper: (wp: OSWallpaperId) => void;
  bgMode: BgMode;
  setBgMode: (m: BgMode) => void;
  solidBgColor: string;
  setSolidBgColor: (c: string) => void;
  bgGradColor1: string;
  setBgGradColor1: (c: string) => void;
  bgGradColor2: string;
  setBgGradColor2: (c: string) => void;
  customBgUrl: string;
  setCustomBgUrl: (url: string) => void;
  uploadedBgDataUrl: string;
  setUploadedBgDataUrl: (url: string) => void;
  qualityMode: QualityMode;
  setQualityMode: (q: QualityMode) => void;
  dockVisible: boolean;
  setDockVisible: (v: boolean) => void;
  widgetsVisible?: boolean;
  setWidgetsVisible?: (v: boolean) => void;
  windowAnimation: boolean;
  setWindowAnimation: (v: boolean) => void;
  windowControlsSide?: WindowControlsSide;
  setWindowControlsSide?: (side: WindowControlsSide) => void;
  windowOpenMode?: WindowOpenMode;
  setWindowOpenMode?: (mode: WindowOpenMode) => void;
  fixedWindowSize?: FixedWindowSize;
  setFixedWindowSize?: (size: FixedWindowSize) => void;
  windowHeaderColorMode?: WindowHeaderColorMode;
  setWindowHeaderColorMode?: (mode: WindowHeaderColorMode) => void;
  windowMinimizeAnimation?: WindowMinimizeAnimation;
  setWindowMinimizeAnimation?: (anim: WindowMinimizeAnimation) => void;
  windowAnimationIntensity?: number;
  setWindowAnimationIntensity?: (pct: number) => void;
  windowSnapEnabled?: boolean;
  setWindowSnapEnabled?: (enabled: boolean) => void;
  iconBgStyle: IconBgStyle;
  setIconBgStyle: (s: IconBgStyle) => void;
  iconBgColor: string;
  setIconBgColor: (c: string) => void;
  iconGradColor1: string;
  setIconGradColor1: (c: string) => void;
  iconGradColor2: string;
  setIconGradColor2: (c: string) => void;
  iconColor: string;
  setIconColor: (c: string) => void;
  iconSizePx: number;
  setIconSizePx: (px: number) => void;
  iconGlyphScale?: number;
  setIconGlyphScale?: (pct: number) => void;
  iconLabelScale: number;
  setIconLabelScale: (scale: number) => void;
  preferences: ThemePreferences;
  availablePalettes: SeedPaletteDefinition[];
  availableFontPresets: FontFamilyPresetDefinition[];
  setMode: (m: ThemeMode) => void;
  setSeedPalette: (id: SeedPaletteId) => void;
  setFontFamilyPreset: (preset: FontFamilyPreset) => void;
  setFontScale: (scale: number) => void;
  setGlassIntensity: (v: number) => void;
  setIconStyle: (s: GoogleIconStyle) => void;
  setIconFilled: (f: boolean) => void;
  setCustomRadiusPx: (px: number) => void;
  setWorkspaceShell?: (shell: WorkspaceShellPreset) => void;
  onCreateFolder?: () => void;
  onOpenDockCustomizer?: () => void;
  onResetDock?: () => void;
  resetPreferences: () => void;
  onThemePreviewChange?: () => void;
  onSaveThemeChanges?: () => void;
  onDiscardThemeChanges?: () => void;
}

/**
 * OSGLDemo içindeki Tema Stüdyosu penceresini, çekirdek OSThemeStudioPanel ile
 * %100 aynı standartta birleştiren adaptör bileşeni.
 */
export function ThemeStudioPanel(props: ThemeStudioPanelProps) {
  const theme = useTheme();

  return (
    <OSThemeStudioPanel
      theme={theme}
      wallpaper={props.wallpaper as CoreOSWallpaperId}
      setWallpaper={(wp) => props.setWallpaper(wp as OSWallpaperId)}
      bgMode={props.bgMode}
      setBgMode={props.setBgMode}
      solidBgColor={props.solidBgColor}
      setSolidBgColor={props.setSolidBgColor}
      bgGradColor1={props.bgGradColor1}
      setBgGradColor1={props.setBgGradColor1}
      bgGradColor2={props.bgGradColor2}
      setBgGradColor2={props.setBgGradColor2}
      customBgUrl={props.customBgUrl}
      setCustomBgUrl={props.setCustomBgUrl}
      uploadedBgDataUrl={props.uploadedBgDataUrl}
      setUploadedBgDataUrl={props.setUploadedBgDataUrl}
      qualityMode={props.qualityMode}
      setQualityMode={props.setQualityMode}
      dockVisible={props.dockVisible}
      setDockVisible={props.setDockVisible}
      widgetsVisible={props.widgetsVisible ?? true}
      setWidgetsVisible={props.setWidgetsVisible ?? (() => {})}
      windowAnimation={props.windowAnimation}
      setWindowAnimation={props.setWindowAnimation}
      windowControlsSide={props.windowControlsSide}
      setWindowControlsSide={props.setWindowControlsSide}
      windowOpenMode={props.windowOpenMode}
      setWindowOpenMode={props.setWindowOpenMode}
      fixedWindowSize={props.fixedWindowSize}
      setFixedWindowSize={props.setFixedWindowSize}
      windowHeaderColorMode={props.windowHeaderColorMode}
      setWindowHeaderColorMode={props.setWindowHeaderColorMode}
      windowMinimizeAnimation={props.windowMinimizeAnimation}
      setWindowMinimizeAnimation={props.setWindowMinimizeAnimation}
      windowAnimationIntensity={props.windowAnimationIntensity}
      setWindowAnimationIntensity={props.setWindowAnimationIntensity}
      windowSnapEnabled={props.windowSnapEnabled}
      setWindowSnapEnabled={props.setWindowSnapEnabled}
      iconBgStyle={props.iconBgStyle}
      setIconBgStyle={props.setIconBgStyle}
      iconBgColor={props.iconBgColor}
      setIconBgColor={props.setIconBgColor}
      iconGradColor1={props.iconGradColor1}
      setIconGradColor1={props.setIconGradColor1}
      iconGradColor2={props.iconGradColor2}
      setIconGradColor2={props.setIconGradColor2}
      iconColor={props.iconColor}
      setIconColor={props.setIconColor}
      iconSizePx={props.iconSizePx}
      setIconSizePx={props.setIconSizePx}
      iconGlyphScale={props.iconGlyphScale}
      setIconGlyphScale={props.setIconGlyphScale}
      onCreateFolder={props.onCreateFolder}
      onOpenDockCustomizer={props.onOpenDockCustomizer}
      onResetDock={props.onResetDock}
      onThemePreviewChange={props.onThemePreviewChange}
      onSaveThemeChanges={props.onSaveThemeChanges}
      onDiscardThemeChanges={props.onDiscardThemeChanges}
    />
  );
}
