/**
 * ============================================================================
 * uxiGL DESIGN SYSTEM — LIFO BACK-NAVIGATION & OVERLAY HISTORY ENGINE
 * ============================================================================
 * Ensures hardware/gesture Back buttons on mobile (Android/iOS/PWA) and desktop
 * browser Back buttons dismiss the topmost transient UI layer (nested Modal ->
 * Modal -> Drawer -> Tab Step -> Dropdown -> Mobile OS App Sheet) instead of
 * closing the entire window or jumping away from the current screen.
 */

export interface BackStackEntry {
  id: string;
  onBack: () => void;
  stateToken: string;
  pushedHistory: boolean;
}

export interface BackStackPushOptions {
  /** Optional target URL (`pathname + search + hash`) recorded in `history.pushState`. */
  url?: string;
}

class BackStackManager {
  private entries: BackStackEntry[] = [];
  private listenerAttached = false;
  private programmaticUnwindCount = 0;
  private unwindSafetyTimer: ReturnType<typeof setTimeout> | null = null;
  private tokenSeq = 0;

  private armUnwindSafetyReset(): void {
    if (this.unwindSafetyTimer !== null) {
      clearTimeout(this.unwindSafetyTimer);
    }
    this.unwindSafetyTimer = setTimeout(() => {
      this.programmaticUnwindCount = 0;
      this.unwindSafetyTimer = null;
    }, 120);
  }

  private readonly handlePopState = (event: PopStateEvent): void => {
    if (this.programmaticUnwindCount > 0) {
      this.programmaticUnwindCount -= 1;
      if (this.programmaticUnwindCount === 0 && this.unwindSafetyTimer !== null) {
        clearTimeout(this.unwindSafetyTimer);
        this.unwindSafetyTimer = null;
      }
      event.stopImmediatePropagation();
      return;
    }

    if (this.entries.length === 0) {
      return;
    }

    const top = this.entries.pop();
    if (!top) return;

    // Prevent underlying route/tab popstate listeners from firing on the same Back press
    event.stopImmediatePropagation();
    top.onBack();
  };

  private ensureListener(): void {
    if (this.listenerAttached || typeof window === 'undefined') return;
    window.addEventListener('popstate', this.handlePopState, true);
    this.listenerAttached = true;
  }

  /**
   * Registers or updates an active transient overlay or tab step in the LIFO back stack.
   * Idempotent for identical `id` (safe under React 19 StrictMode double-effects).
   */
  public push(id: string, onBack: () => void, options?: BackStackPushOptions): void {
    if (typeof window === 'undefined' || !id) return;
    this.ensureListener();

    const existing = this.entries.find((item) => item.id === id);
    if (existing) {
      existing.onBack = onBack;
      if (options?.url) {
        try {
          window.history.replaceState(window.history.state, '', options.url);
        } catch {
          // Ignore sandboxed history errors
        }
      }
      return;
    }

    this.tokenSeq += 1;
    const stateToken = `uxu-back-${id}-${Date.now()}-${this.tokenSeq}`;
    let pushedHistory = false;

    try {
      const prevState =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as Record<string, unknown>)
          : {};
      const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      const targetUrl = options?.url || currentHref || '/';
      window.history.pushState(
        {
          ...prevState,
          __uxuBackToken: stateToken,
          __uxuDepth: this.entries.length + 1,
        },
        '',
        targetUrl
      );
      pushedHistory = true;
    } catch {
      // Degrade gracefully in restricted iframe/sandboxed history environments
    }

    this.entries.push({ id, onBack, stateToken, pushedHistory });
  }

  /**
   * Removes an entry when dismissed programmatically (close button, Escape, backdrop).
   * Unwinds its synthetic history record silently without triggering `onBack` again.
   */
  public remove(id: string): void {
    if (typeof window === 'undefined' || !id) return;
    const idx = this.entries.findIndex((item) => item.id === id);
    if (idx === -1) return;

    const [removed] = this.entries.splice(idx, 1);
    if (!removed.pushedHistory) return;

    try {
      this.programmaticUnwindCount += 1;
      this.armUnwindSafetyReset();
      window.history.back();
    } catch {
      this.programmaticUnwindCount = Math.max(0, this.programmaticUnwindCount - 1);
    }
  }

  /**
   * Atomically removes all entries whose `id` starts with `prefix` in a single
   * `history.go(-count)` traversal (ideal when closing a parent sheet/drawer with inner tab trail).
   */
  public removePrefix(prefix: string): number {
    if (typeof window === 'undefined' || !prefix) return 0;
    let pushedCount = 0;
    let removedTotal = 0;
    const kept: BackStackEntry[] = [];
    for (const item of this.entries) {
      if (item.id.startsWith(prefix)) {
        removedTotal += 1;
        if (item.pushedHistory) pushedCount += 1;
      } else {
        kept.push(item);
      }
    }
    if (removedTotal === 0) return 0;
    this.entries = kept;

    if (pushedCount > 0) {
      try {
        this.programmaticUnwindCount += 1;
        this.armUnwindSafetyReset();
        if (pushedCount === 1) {
          window.history.back();
        } else {
          window.history.go(-pushedCount);
        }
      } catch {
        this.programmaticUnwindCount = Math.max(0, this.programmaticUnwindCount - 1);
      }
    }
    return removedTotal;
  }

  /** Returns current active overlay depth. */
  public getDepth(): number {
    return this.entries.length;
  }

  /** Returns true when `id` is currently registered on the stack. */
  public has(id: string): boolean {
    return this.entries.some((item) => item.id === id);
  }

  /** Resets stack state (primarily for isolated unit test suites). */
  public resetForTests(): void {
    this.entries = [];
    this.programmaticUnwindCount = 0;
    if (this.unwindSafetyTimer !== null) {
      clearTimeout(this.unwindSafetyTimer);
      this.unwindSafetyTimer = null;
    }
  }
}

export const BackStackService = new BackStackManager();
