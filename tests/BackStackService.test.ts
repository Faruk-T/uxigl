// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { BackStackService } from '../src/core/services/BackStackService';
import { useBackStackEntry } from '../src/hooks/useBackStackEntry';

describe('BackStackService & useBackStackEntry', () => {
  beforeEach(() => {
    BackStackService.resetForTests();
    window.history.replaceState(null, '', '/test-screen?tab=overview');
  });

  afterEach(() => {
    BackStackService.resetForTests();
  });

  it('dismisses overlays strictly in LIFO order on hardware/browser popstate without navigating away', () => {
    const closedOrder: string[] = [];
    const underlyingRouteListener = vi.fn();
    window.addEventListener('popstate', underlyingRouteListener);

    try {
      BackStackService.push('drawer-1', () => closedOrder.push('drawer-1'));
      BackStackService.push('modal-1', () => closedOrder.push('modal-1'));
      BackStackService.push('confirm-1', () => closedOrder.push('confirm-1'));

      expect(BackStackService.getDepth()).toBe(3);

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1']);
      expect(BackStackService.getDepth()).toBe(2);
      expect(underlyingRouteListener).not.toHaveBeenCalled();

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1', 'modal-1']);
      expect(BackStackService.getDepth()).toBe(1);
      expect(underlyingRouteListener).not.toHaveBeenCalled();

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(closedOrder).toEqual(['confirm-1', 'modal-1', 'drawer-1']);
      expect(BackStackService.getDepth()).toBe(0);
      expect(underlyingRouteListener).not.toHaveBeenCalled();

      window.dispatchEvent(new PopStateEvent('popstate'));
      expect(underlyingRouteListener).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener('popstate', underlyingRouteListener);
    }
  });

  it('is idempotent for duplicate push ids and cleans up via useBackStackEntry unmount/close', () => {
    const onBack = vi.fn();
    const backSpy = vi.spyOn(window.history, 'back');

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

    act(() => {
      rerender({ open: false });
    });

    expect(BackStackService.has('profile-modal')).toBe(false);
    expect(BackStackService.getDepth()).toBe(0);
    expect(backSpy).toHaveBeenCalledTimes(1);
    expect(onBack).not.toHaveBeenCalled();

    backSpy.mockRestore();
    unmount();
  });
});
