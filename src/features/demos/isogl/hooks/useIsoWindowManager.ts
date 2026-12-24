import { useCallback, useState } from 'react';
import type { IsoFacility, IsoGameWindowState } from '../domain/types';

/**
 * ============================================================================
 * IsoGL — MULTI-WINDOW GAME WINDOW MANAGER
 * ============================================================================
 * Manages draggable, focusable, minimizable strategy-game style floating
 * windows over the live isometric WebGL map.
 */

const DEFAULT_WIN_W = 390;
const DEFAULT_WIN_H = 380;

export function useIsoWindowManager() {
  const [windows, setWindows] = useState<IsoGameWindowState[]>([]);
  const [topZ, setTopZ] = useState(30);

  const openFacilityWindow = useCallback((facility: IsoFacility) => {
    setTopZ((z) => {
      const nextZ = z + 1;
      setWindows((prev) => {
        const existing = prev.find((w) => w.facilityId === facility.id);
        if (existing) {
          return prev.map((w) =>
            w.id === existing.id
              ? { ...w, minimized: false, zIndex: nextZ }
              : w,
          );
        }
        const offset = (prev.length % 5) * 28;
        const win: IsoGameWindowState = {
          id: `isowin-${facility.id}`,
          facilityId: facility.id,
          activeModuleId: facility.modules[0]?.id ?? 'default',
          x: 72 + offset,
          y: 78 + offset,
          width: DEFAULT_WIN_W,
          height: DEFAULT_WIN_H,
          zIndex: nextZ,
          minimized: false,
          maximized: false,
        };
        return [...prev, win];
      });
      return nextZ;
    });
  }, []);

  const focusWindow = useCallback((windowId: string) => {
    setTopZ((z) => {
      const nextZ = z + 1;
      setWindows((prev) =>
        prev.map((w) =>
          w.id === windowId ? { ...w, zIndex: nextZ, minimized: false } : w,
        ),
      );
      return nextZ;
    });
  }, []);

  const closeWindow = useCallback((windowId: string) => {
    setWindows((prev) => prev.filter((w) => w.id !== windowId));
  }, []);

  const toggleMinimize = useCallback((windowId: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, minimized: !w.minimized } : w,
      ),
    );
  }, []);

  const toggleMaximize = useCallback((windowId: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, maximized: !w.maximized } : w,
      ),
    );
  }, []);

  const moveWindow = useCallback((windowId: string, x: number, y: number) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === windowId ? { ...w, x, y } : w)),
    );
  }, []);

  const setActiveModule = useCallback((windowId: string, moduleId: string) => {
    setWindows((prev) =>
      prev.map((w) =>
        w.id === windowId ? { ...w, activeModuleId: moduleId } : w,
      ),
    );
  }, []);

  const closeAllWindows = useCallback(() => {
    setWindows([]);
  }, []);

  return {
    windows,
    openFacilityWindow,
    focusWindow,
    closeWindow,
    toggleMinimize,
    toggleMaximize,
    moveWindow,
    setActiveModule,
    closeAllWindows,
  };
}
