/**
 * ============================================================================
 * uxiGL DESIGN SYSTEM — LIFO BACK-NAVIGATION & OVERLAY HISTORY ENGINE
 * ============================================================================
 * Ensures hardware/gesture Back buttons on mobile (Android/iOS/PWA) and desktop
 * browser Back buttons dismiss the topmost transient UI layer (nested Modal ->
 * Modal -> Drawer -> CommandPalette -> Dropdown -> Mobile OS App Sheet) instead
 * of closing the entire window or jumping away from the current screen.
 */

export interface BackStackEntry {
  id: string;
  onBack: () => void;
  stateToken: string;
}

class BackStackManager {
  private entries: BackStackEntry[] = [];
  private listenerAttached = false;
  private programmaticUnwindCount = 0;
  private tokenSeq = 0;

  private readonly handlePopState = (event: PopStateEvent): void => {
    if (this.programmaticUnwindCount > 0) {
      this.programmaticUnwindCount -= 1;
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
   * Registers or updates an active transient overlay in the LIFO back stack.
   * Idempotent for identical `id` (safe under React 19 StrictMode double-effects).
   */
  public push(id: string, onBack: () => void): void {
    if (typeof window === 'undefined' || !id) return;
    this.ensureListener();

    const existing = this.entries.find((item) => item.id === id);
    if (existing) {
      existing.onBack = onBack;
      return;
    }

    this.tokenSeq += 1;
    const stateToken = `uxu-back-${id}-${Date.now()}-${this.tokenSeq}`;
    this.entries.push({ id, onBack, stateToken });

    try {
      const prevState =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as Record<string, unknown>)
          : {};
      const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      window.history.pushState(
        {
          ...prevState,
          __uxuBackToken: stateToken,
          __uxuDepth: this.entries.length,
        },
        '',
        currentHref || '/'
      );
    } catch {
      // Degrade gracefully in restricted iframe/sandboxed history environments
    }
  }

  /**
   * Removes an entry when dismissed programmatically (close button, Escape, backdrop).
   * If the entry is still on the stack and its synthetic history token is active,
   * unwinds one history step silently without triggering `onBack` again.
   */
  public remove(id: string): void {
    if (typeof window === 'undefined' || !id) return;
    const idx = this.entries.findIndex((item) => item.id === id);
    if (idx === -1) return;

    const [removed] = this.entries.splice(idx, 1);
    try {
      const currentToken =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as Record<string, unknown>).__uxuBackToken
          : undefined;
      if (currentToken === removed.stateToken) {
        this.programmaticUnwindCount += 1;
        window.history.back();
      }
    } catch {
      this.programmaticUnwindCount = Math.max(0, this.programmaticUnwindCount - 1);
    }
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
  }
}

export const BackStackService = new BackStackManager();
