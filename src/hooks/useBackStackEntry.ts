import { useEffect, useId, useRef } from 'react';
import { BackStackService } from '../core/services/BackStackService';

export interface UseBackStackEntryOptions {
  /** Optional deterministic identifier; defaults to React `useId()`. */
  id?: string;
  /** Whether the overlay/sheet/step is currently open and should intercept Back. */
  active: boolean;
  /** Optional feature toggle (defaults to `true`). */
  enabled?: boolean;
  /** Optional URL (`pathname + search + hash`) synced with `history.pushState`. */
  url?: string;
  /** Callback invoked when the user triggers browser/hardware Back while this entry is topmost. */
  onBack: () => void;
}

/**
 * Registers an open overlay, modal, drawer, popover, tab step, or mobile sheet into
 * {@link BackStackService} so hardware/gesture Back dismisses it cleanly in LIFO order.
 */
export function useBackStackEntry({
  id,
  active,
  enabled = true,
  url,
  onBack,
}: UseBackStackEntryOptions): void {
  const reactId = useId();
  const entryId = id ?? `uxu-layer-${reactId}`;
  const onBackRef = useRef(onBack);
  onBackRef.current = onBack;
  const urlRef = useRef(url);
  urlRef.current = url;

  const shouldRegister = Boolean(active && enabled);

  useEffect(() => {
    if (!shouldRegister) return;
    BackStackService.push(
      entryId,
      () => {
        onBackRef.current();
      },
      urlRef.current ? { url: urlRef.current } : undefined
    );
    return () => {
      BackStackService.remove(entryId);
    };
  }, [entryId, shouldRegister]);
}
