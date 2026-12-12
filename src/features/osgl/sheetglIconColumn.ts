import {
  ColumnTypeRegistry,
  ensureMaterialSymbolsLoaded,
  type CellPaintContext,
  type IColumnTypePlugin,
} from 'sheetgl';

let iconColumnRegistered = false;

export const IconColumnPlugin: IColumnTypePlugin<string> = {
  type: 'icon',
  capabilities: {
    isInteractiveOnly: true,
    groupable: false,
  },
  paint(context: CellPaintContext<string>) {
    const { ctx, value, x, y, width, height, theme, onRequestRender } = context;
    if (!value) return;

    ensureMaterialSymbolsLoaded();

    const cx = x + width / 2;
    const cy = y + height / 2;
    const iconSize = Math.min(24, Math.max(16, Math.floor(height * 0.56)));

    ctx.save();
    ctx.font = `400 ${iconSize}px "Material Symbols Rounded", "Material Symbols Outlined", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const themeColors = theme as unknown as {
      textPrimary?: string;
      cellTextColor?: string;
      textColor?: string;
    };
    ctx.fillStyle =
      themeColors.cellTextColor ||
      themeColors.textPrimary ||
      themeColors.textColor ||
      '#0f172a';
    ctx.fillText(String(value), cx, cy);
    ctx.restore();

    if (
      typeof document !== 'undefined' &&
      'fonts' in document &&
      document.fonts &&
      !document.fonts.check(`${iconSize}px "Material Symbols Rounded"`)
    ) {
      document.fonts.ready.then(() => {
        onRequestRender?.();
      });
    }
  },
};

export function ensureSheetGLIconColumnRegistered(): void {
  if (iconColumnRegistered) return;
  if (typeof ColumnTypeRegistry?.register === 'function') {
    if (!ColumnTypeRegistry.has?.('icon')) {
      ColumnTypeRegistry.register(IconColumnPlugin);
    }
    iconColumnRegistered = true;
  }
}
