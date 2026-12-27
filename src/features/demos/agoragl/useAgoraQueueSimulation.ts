import { useEffect } from 'react';
import type { AgoraPipelineStage, AgoraStepCard } from './agoraTypes';

const STEP_DURATION_MS = 2800;

function formatStageLabel(label: string, state: AgoraPipelineStage['state']): string {
  if (state === 'done') {
    return label
      .replace(/\s*\(Pending\)/i, ' (Done)')
      .replace(/\s*\(Running\.\.\.\)/i, ' (Done)')
      .replace(/\.\.\./g, '');
  }
  if (state === 'running') {
    return label.replace(/\s*\(Pending\)/i, ' (Running...)');
  }
  return label;
}

/**
 * Derives live pipeline stage states and labels from the current step cards so
 * the top stepper stays synchronized with the queue execution simulation.
 */
export function derivePipelineStages(
  stages: readonly AgoraPipelineStage[],
  steps: readonly AgoraStepCard[],
): AgoraPipelineStage[] {
  if (stages.length === 0 || steps.length === 0) return stages as AgoraPipelineStage[];

  const hasWork = steps.some(
    (s) => s.statusState === 'running' || s.statusState === 'queued',
  );
  if (!hasWork) {
    return stages.map((stage) => ({
      ...stage,
      state: 'done',
      label: formatStageLabel(stage.label, 'done'),
    }));
  }

  const lastStageIdx = stages.length - 1;
  const offset = stages.length - steps.length;

  return stages.map((stage, idx) => {
    if (offset < 0 && idx === lastStageIdx) {
      const tailSteps = steps.slice(lastStageIdx);
      const anyRunning = tailSteps.some((s) => s.statusState === 'running');
      const allDone = tailSteps.every((s) => s.statusState === 'completed');
      const state: AgoraPipelineStage['state'] = allDone
        ? 'done'
        : anyRunning
          ? 'running'
          : 'pending';
      return {
        ...stage,
        state,
        label: formatStageLabel(stage.label, state),
      };
    }

    const stepIdx = offset >= 0 ? idx - offset : idx;
    const step = stepIdx >= 0 ? steps[stepIdx] : undefined;
    if (!step) return stage;

    const state: AgoraPipelineStage['state'] =
      step.statusState === 'completed'
        ? 'done'
        : step.statusState === 'running'
          ? 'running'
          : 'pending';

    return {
      ...stage,
      state,
      label: formatStageLabel(stage.label, state),
    };
  });
}

/**
 * Resets all steps so the simulation replays cleanly from step 01.
 */
export function resetQueueFromStart(
  steps: readonly AgoraStepCard[],
): AgoraStepCard[] {
  return steps.map((step, idx) =>
    idx === 0
      ? {
          ...step,
          tone: 'amber',
          statusState: 'running',
          statusLabel: 'Running...',
          footerHint: 'Executing step...',
          footerLoading: true,
        }
      : {
          ...step,
          tone: 'slate',
          statusState: 'queued',
          statusLabel: 'Queued',
          footerHint: undefined,
          footerLoading: false,
        },
  );
}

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
