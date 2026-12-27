import { useEffect } from 'react';
import type { AgoraStepCard } from './agoraTypes';

const STEP_DURATION_MS = 2800;

export function advanceQueueSteps(steps: readonly AgoraStepCard[]): AgoraStepCard[] {
  const runningIdx = steps.findIndex((s) => s.statusState === 'running');
  if (runningIdx >= 0) {
    const nextQueuedIdx = steps.findIndex(
      (s, idx) => idx > runningIdx && s.statusState === 'queued',
    );
    const fallbackQueuedIdx =
      nextQueuedIdx >= 0
        ? nextQueuedIdx
        : steps.findIndex((s) => s.statusState === 'queued');

    return steps.map((step, idx) => {
      if (idx === runningIdx) {
        return {
          ...step,
          tone: step.tone === 'amber' ? 'emerald' : step.tone,
          statusState: 'completed',
          statusLabel: 'Completed (3s)',
          footerHint: 'Step completed cleanly',
          footerLoading: false,
        };
      }
      if (idx === fallbackQueuedIdx) {
        return {
          ...step,
          tone: 'amber',
          statusState: 'running',
          statusLabel: 'Running...',
          footerHint: 'Executing queued instruction...',
          footerLoading: true,
        };
      }
      return step;
    });
  }

  const firstQueuedIdx = steps.findIndex((s) => s.statusState === 'queued');
  if (firstQueuedIdx < 0) return steps as AgoraStepCard[];

  return steps.map((step, idx) =>
    idx === firstQueuedIdx
      ? {
          ...step,
          tone: 'amber',
          statusState: 'running',
          statusLabel: 'Running...',
          footerHint: 'Executing queued instruction...',
          footerLoading: true,
        }
      : step,
  );
}

/**
 * Simulates sequential step & queue execution while active. Automatically
 * pauses when stopped and stops completely once no running/queued steps remain
 * (zero idle load).
 */
export function useAgoraQueueSimulation(
  steps: readonly AgoraStepCard[],
  isStopped: boolean,
  onAdvance: () => void,
): void {
  const hasWork = steps.some(
    (s) => s.statusState === 'running' || s.statusState === 'queued',
  );

  useEffect(() => {
    if (isStopped || !hasWork) return undefined;
    const timer = window.setTimeout(onAdvance, STEP_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [isStopped, hasWork, steps, onAdvance]);
}
