/**
 * truncgil-uxigl/liquid-glass — WebGL2 Liquid Glass layer & controls.
 * Requires optional peer dependencies: `@ui-sdk/core`, `@ui-sdk/react`.
 */
import '../styles/liquid-glass.css';

export * from '../components/liquid-glass';
export {
  LiquidGlassProvider,
  useLiquidGlassActive,
  supportsWebGL2,
  type LiquidGlassProviderProps,
} from '../providers/LiquidGlassContext';
