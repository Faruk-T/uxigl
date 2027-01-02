// @vitest-environment jsdom
import React, { StrictMode, useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { BackStackManager, BackStackService } from '../src/core/services/BackStackService';
import { useBackStackEntry } from '../src/hooks/useBackStackEntry';

interface SimulatedHistoryRecord {
  state: unknown;
  url: string;
}

/**
 * Installs a realistic stateful browser history stack over jsdom where `pushState` /
 * `replaceState` mutate the stack synchronously and `history.back()` queues an async
 * traversal + `PopStateEvent` (matching Chromium/WebKit behavior).
 */
function createSimulatedBrowserHistory(initialUrls: readonly string[]) {
  const origPushState = window.history.pushState.bind(window.history);
  const origReplaceState = window.history.replaceState.bind(window.history);
  const stack: SimulatedHistoryRecord[] = initialUrls.map((url) => ({ state: null, url }));
  let index = stack.length - 1;
  origReplaceState(null, '', stack[index]?.url ?? '/');

  const pushStateSpy = vi
    .spyOn(window.history, 'pushState')
    .mockImplementation((data: unknown, unused: string, url?: string | URL | null) => {
      const resolvedUrl = url ? String(url) : `${window.location.pathname}${window.location.search}${window.location.hash}`;
      stack.splice(index + 1);
      stack.push({ state: data, url: resolvedUrl });
      index = stack.length - 1;
      origPushState(data, unused, resolvedUrl);
    });

  const replaceStateSpy = vi
    .spyOn(window.history, 'replaceState')
    .mockImplementation((data: unknown, unused: string, url?: string | URL | null) => {
      const resolvedUrl = url ? String(url) : stack[index]?.url ?? '/';
      stack[index] = { state: data, url: resolvedUrl };
      origReplaceState(data, unused, resolvedUrl);
    });

  const pendingNavigations: Promise<void>[] = [];
  const backSpy = vi.spyOn(window.history, 'back').mockImplementation(() => {
    const task = new Promise<void>((resolve) => {
      setTimeout(() => {
        if (index > 0) {
          index -= 1;
          const target = stack[index]!;
          origReplaceState(target.state, '', target.url);
          window.dispatchEvent(new PopStateEvent('popstate', { state: target.state }));
        }
        resolve();
      }, 0);
    });
    pendingNavigations.push(task);
  });

  return {
    pushStateSpy,
    replaceStateSpy,
    backSpy,
    getStack: () => ({ stack: [...stack], index }),
    flushHistoryTasks: async () => {
      await Promise.resolve();
      await Promise.all(pendingNavigations.splice(0));
    },
    restore: () => {
      pushStateSpy.mockRestore();
      replaceStateSpy.mockRestore();
      backSpy.mockRestore();
    },
  };
}

describe('BackStackService & useBackStackEntry', () => {
  beforeEach(() => {
    BackStackService.resetForTests();
    window.history.replaceState(null, '', '/test-screen?tab=overview');
  });

  afterEach(() => {
    BackStackService.resetForTests();
  });

  it('dismisses overlays and tab steps strictly in LIFO order with URL sync', () => {
    const closedOrder: string[] = [];
    const underlyingRouteListener = vi.fn();
    window.addEventListener('popstate', underlyingRouteListener);

    try {
      BackStackService.push('sheet-1', () => closedOrder.push('sheet-1'));
      BackStackService.push('tab-step-1', () => closedOrder.push('tab-step-1'), {
        url: '/test-screen?tab=security',
      });
      expect(window.location.search).toBe('?tab=security');
      BackStackService.push('modal-1', () => closedOrder.push('modal-1'));
      BackStackService.push('confirm-1', () => closedOrder.push('confirm-1'));

      expect(BackStackService.getDepth()).toBe(4);

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1']);

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1', 'modal-1']);

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1', 'modal-1', 'tab-step-1']);

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1', 'modal-1', 'tab-step-1', 'sheet-1']);
      expect(BackStackService.getDepth()).toBe(0);
      expect(underlyingRouteListener).not.toHaveBeenCalled();

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(underlyingRouteListener).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener('popstate', underlyingRouteListener);
    }
  });

  it('is idempotent for duplicate push ids and cleans up via useBackStackEntry & removePrefix', async () => {
    const onBack = vi.fn();
    const backSpy = vi.spyOn(window.history, 'back');
    const goSpy = vi.spyOn(window.history, 'go');

    const { rerender, unmount } = renderHook(
      ({ open }) =>
        useBackStackEntry({
          id: 'profile-modal',
          active: open,
          onBack,
        }),
      { initialProps: { open: true } }
    );

    expect(BackStackService.has('profile-modal')).toBe(true);
    expect(BackStackService.getDepth()).toBe(1);

    await act(async () => {
      rerender({ open: false });
      await Promise.resolve();
    });

    expect(BackStackService.has('profile-modal')).toBe(false);
    expect(BackStackService.getDepth()).toBe(0);
    expect(backSpy).toHaveBeenCalledTimes(1);
    expect(onBack).not.toHaveBeenCalled();

    BackStackService.push('tabs:1', () => {});
    BackStackService.push('tabs:2', () => {});
    BackStackService.push('tabs:3', () => {});
    expect(BackStackService.removePrefix('tabs:')).toBe(3);
    expect(goSpy).toHaveBeenCalledWith(-3);
    expect(BackStackService.getDepth()).toBe(0);

    backSpy.mockRestore();
    goSpy.mockRestore();
    unmount();
  });

  it('cancels pending history.back() on same-tick push->remove->push and preserves ?sub= tab URL under React 19 StrictMode', async () => {
    const sim = createSimulatedBrowserHistory([
      '/ornek-kurum/finans?sub=faturalar',
      '/ornek-kurum/finans?sub=kasalar',
    ]);
    const routedTabPopState = vi.fn();
    window.addEventListener('popstate', routedTabPopState);

    try {
      // 1. Direct synchronous cycle: push(id) -> remove(id) -> same-tick push(id) -> real remove(id)
      const latestOnBack = vi.fn();
      BackStackService.push('cash-modal', () => {});
      BackStackService.remove('cash-modal');
      BackStackService.push('cash-modal', latestOnBack);

      await sim.flushHistoryTasks();
      expect(sim.pushStateSpy).toHaveBeenCalledTimes(1);
      expect(sim.backSpy).toHaveBeenCalledTimes(0);
      expect(BackStackService.has('cash-modal')).toBe(true);
      expect(BackStackService.getDepth()).toBe(1);
      expect(window.location.search).toBe('?sub=kasalar');

      // Real programmatic dismissal ("Vazgeç")
      BackStackService.remove('cash-modal');
      expect(BackStackService.has('cash-modal')).toBe(false);
      await sim.flushHistoryTasks();

      expect(sim.backSpy).toHaveBeenCalledTimes(1);
      expect(window.location.search).toBe('?sub=kasalar');
      expect(routedTabPopState).not.toHaveBeenCalled();
      expect(latestOnBack).not.toHaveBeenCalled();

      // 2. Real React 19 <StrictMode> mount + "Vazgeç" button close integration
      function StrictModeModalFixture() {
        const [open, setOpen] = useState(true);
        useBackStackEntry({
          id: 'strict-kasa-modal',
          active: open,
          onBack: () => setOpen(false),
        });
        if (!open) {
          return React.createElement('span', { 'data-testid': 'closed-state' }, 'Closed');
        }
        return React.createElement(
          'button',
          { type: 'button', onClick: () => setOpen(false) },
          'Vazgeç'
        );
      }

      render(React.createElement(StrictMode, null, React.createElement(StrictModeModalFixture)));

      await act(async () => {
        await sim.flushHistoryTasks();
      });

      // StrictMode double-effect produced only 1 additional pushState and 0 premature history.back()
      expect(sim.pushStateSpy).toHaveBeenCalledTimes(2);
      expect(sim.backSpy).toHaveBeenCalledTimes(1);
      expect(BackStackService.has('strict-kasa-modal')).toBe(true);
      expect(window.location.search).toBe('?sub=kasalar');

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Vazgeç' }));
        await sim.flushHistoryTasks();
      });

      expect(screen.getByTestId('closed-state')).toBeTruthy();
      expect(sim.backSpy).toHaveBeenCalledTimes(2);
      expect(window.location.search).toBe('?sub=kasalar');
      expect(routedTabPopState).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener('popstate', routedTabPopState);
      sim.restore();
    }
  });

  it('registers capture-phase popstate listener eagerly on service creation ahead of downstream tab/router listeners', () => {
    const addListenerSpy = vi.spyOn(window, 'addEventListener');
    const isolatedManager = new BackStackManager();
    try {
      expect(addListenerSpy).toHaveBeenCalledWith('popstate', expect.any(Function), true);
    } finally {
      isolatedManager.detachListenerForTests();
      addListenerSpy.mockRestore();
    }

    // Register downstream capture AND bubble listeners BEFORE pushing any overlay onto BackStackService
    const callOrder: string[] = [];
    const childCaptureTabListener = vi.fn(() => callOrder.push('child-capture'));
    const childBubbleTabListener = vi.fn(() => callOrder.push('child-bubble'));
    window.addEventListener('popstate', childCaptureTabListener, true);
    window.addEventListener('popstate', childBubbleTabListener, false);

    try {
      BackStackService.push('early-priority-modal', () => {
        callOrder.push('backstack-lifo');
      });

      window.dispatchEvent(new PopStateEvent('popstate'));

      expect(callOrder).toEqual(['backstack-lifo']);
      expect(childCaptureTabListener).not.toHaveBeenCalled();
      expect(childBubbleTabListener).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener('popstate', childCaptureTabListener, true);
      window.removeEventListener('popstate', childBubbleTabListener, false);
    }
  });
});
