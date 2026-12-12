export function getDisplayScale(): number {
  if (typeof document === 'undefined') return 1;
  const raw = document.documentElement.style.getPropertyValue('--uxu-display-scale');
  const parsed = parseFloat(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) return 1;
  return Math.max(0.75, Math.min(1.5, parsed));
}

export function getLogicalViewportSize(scale = getDisplayScale()): { w: number; h: number } {
  if (typeof window === 'undefined') return { w: 1366, h: 860 };
  const s = scale > 0 ? scale : 1;
  return {
    w: Math.max(320, Math.round(window.innerWidth / s)),
    h: Math.max(320, Math.round(window.innerHeight / s)),
  };
}

export function toLogicalPoint(
  clientX: number,
  clientY: number,
  scale = getDisplayScale()
): { x: number; y: number } {
  const s = scale > 0 ? scale : 1;
  return {
    x: clientX / s,
    y: clientY / s,
  };
}
