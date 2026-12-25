import type { IsoCameraState } from './isoMath';

/**
 * ============================================================================
 * IsoGL — SMOOTH CAMERA CONTROLLER (Pan, Pinch-Zoom, Inertia, Fly-In)
 * ============================================================================
 */

export const ISO_MIN_ZOOM = 0.48;
export const ISO_MAX_ZOOM = 2.15;
const PAN_BOUND = 760;

interface FlyTarget {
  startX: number;
  startY: number;
  startZoom: number;
  endX: number;
  endY: number;
  endZoom: number;
  startTime: number;
  durationMs: number;
}

export class IsoCamera {
  x = 0;
  y = -10;
  zoom = 1;
  private vx = 0;
  private vy = 0;
  private fly: FlyTarget | null = null;

  getState(): IsoCameraState {
    return { x: this.x, y: this.y, zoom: this.zoom };
  }

  private clamp(): void {
    this.x = Math.max(-PAN_BOUND, Math.min(PAN_BOUND, this.x));
    this.y = Math.max(-PAN_BOUND * 0.7, Math.min(PAN_BOUND * 0.7, this.y));
    this.zoom = Math.max(ISO_MIN_ZOOM, Math.min(ISO_MAX_ZOOM, this.zoom));
  }

  panByScreen(dx: number, dy: number): void {
    this.fly = null;
    this.x -= dx / this.zoom;
    this.y -= dy / this.zoom;
    this.vx = (-dx / this.zoom) * 0.45;
    this.vy = (-dy / this.zoom) * 0.45;
    this.clamp();
  }

  stopInertia(): void {
    this.vx = 0;
    this.vy = 0;
  }

  zoomAtScreenPoint(
    factor: number,
    sx: number,
    sy: number,
    viewportW: number,
    viewportH: number,
  ): void {
    this.fly = null;
    const prevZoom = this.zoom;
    const nextZoom = Math.max(
      ISO_MIN_ZOOM,
      Math.min(ISO_MAX_ZOOM, prevZoom * factor),
    );
    if (Math.abs(nextZoom - prevZoom) < 0.0001) return;

    const wxBefore = (sx - viewportW * 0.5) / prevZoom + this.x;
    const wyBefore = (sy - viewportH * 0.5) / prevZoom + this.y;

    this.zoom = nextZoom;
    this.x = wxBefore - (sx - viewportW * 0.5) / nextZoom;
    this.y = wyBefore - (sy - viewportH * 0.5) / nextZoom;
    this.clamp();
  }

  flyTo(targetX: number, targetY: number, targetZoom: number, durationMs = 520): void {
    this.stopInertia();
    this.fly = {
      startX: this.x,
      startY: this.y,
      startZoom: this.zoom,
      endX: Math.max(-PAN_BOUND, Math.min(PAN_BOUND, targetX)),
      endY: Math.max(-PAN_BOUND * 0.7, Math.min(PAN_BOUND * 0.7, targetY)),
      endZoom: Math.max(ISO_MIN_ZOOM, Math.min(ISO_MAX_ZOOM, targetZoom)),
      startTime: performance.now(),
      durationMs,
    };
  }

  /** Advances fly-in or inertia; returns true if camera moved this frame. */
  tick(now: number): boolean {
    if (this.fly) {
      const elapsed = now - this.fly.startTime;
      const t = Math.min(1, Math.max(0, elapsed / this.fly.durationMs));
      const ease = 1 - Math.pow(1 - t, 3);
      this.x = this.fly.startX + (this.fly.endX - this.fly.startX) * ease;
      this.y = this.fly.startY + (this.fly.endY - this.fly.startY) * ease;
      this.zoom =
        this.fly.startZoom + (this.fly.endZoom - this.fly.startZoom) * ease;
      if (t >= 1) {
        this.fly = null;
      }
      this.clamp();
      return true;
    }

    if (Math.abs(this.vx) > 0.12 || Math.abs(this.vy) > 0.12) {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.88;
      this.vy *= 0.88;
      this.clamp();
      return true;
    }

    this.vx = 0;
    this.vy = 0;
    return false;
  }

  isAnimating(): boolean {
    return (
      this.fly !== null ||
      Math.abs(this.vx) > 0.12 ||
      Math.abs(this.vy) > 0.12
    );
  }
}
