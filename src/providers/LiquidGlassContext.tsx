import React, { Suspense, createContext, lazy, useContext, useMemo } from 'react';

const LazyGlassStyles = lazy(() =>
  import('../components/liquid-glass/glass-layer').then((mod) => ({
    default: mod.GlassStyles,
  }))
);

let cachedWebGL2Support: boolean | null = null;

/**
 * Checks once whether the current environment supports WebGL2.
 * Returns `false` in SSR, jsdom test environments, or browsers without WebGL2.
 */
export function supportsWebGL2(): boolean {
  if (cachedWebGL2Support !== null) {
    return cachedWebGL2Support;
  }
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    cachedWebGL2Support = false;
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    cachedWebGL2Support = Boolean(gl);
  } catch {
    cachedWebGL2Support = false;
  }
  return cachedWebGL2Support;
}

const LiquidGlassContext = createContext<boolean>(false);

export interface LiquidGlassProviderProps {
  /** When false, WebGL2 liquid-glass effects are completely disabled (zero overhead). */
  active: boolean;
  children: React.ReactNode;
}

export const LiquidGlassProvider: React.FC<LiquidGlassProviderProps> = ({
  active,
  children,
}) => {
  const isActive = useMemo(() => Boolean(active && supportsWebGL2()), [active]);

  return (
    <LiquidGlassContext.Provider value={isActive}>
      {isActive && (
        <Suspense fallback={null}>
          <LazyGlassStyles />
        </Suspense>
      )}
      {children}
    </LiquidGlassContext.Provider>
  );
};

/**
 * Returns `true` only when Liquid Glass WebGL2 mode is explicitly active
 * (e.g., Theme Studio "Kalite Modu (WebGL Aurora + Liquid Glass)" or `webglEnabled`)
 * and the runtime supports WebGL2.
 */
export function useLiquidGlassActive(): boolean {
  return useContext(LiquidGlassContext);
}
