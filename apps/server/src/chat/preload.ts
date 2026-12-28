/**
 * Loads a person's default model when they open the app, so the first answer doesn't wait for
 * it. Best effort and never at someone else's cost: only while the Mac is idle, only when the
 * model fits without unloading another one, and a real message always goes first (see
 * "background" in jobs/scheduler.ts). Admins can switch it off (Settings → Models). Needs no
 * user key: only the clear default model and restricted flag.
 */
import type { MemoryManager } from '../jobs/memory.ts';
import { BusyError, type Scheduler } from '../jobs/scheduler.ts';
import type { LlmClient } from '../llm/types.ts';
import { isCloud, type ModelRegistry, type ModelViewer } from '../models/types.ts';
import { briefingModelId } from './briefings.ts';
import { recordLoad } from './loadTimes.ts';
import { KEEP_ALIVE_SECONDS } from './reply.ts';
import { loadModel } from './warm.ts';

/** The scheduler's user for these jobs: one at a time, and nobody's own turn is used up. */
const PRELOAD_JOB_USER = 'system:preload';

export type Preload = (viewer: ModelViewer & { defaultModelId: string | null }) => Promise<boolean>;

export function createPreload(deps: {
  registry: ModelRegistry;
  llm: LlmClient;
  scheduler: Scheduler;
  memory: Pick<MemoryManager, 'fits'>;
  /** The admin's switch, and not paused. */
  enabled: () => boolean;
}): Preload {
  /** Resolves with true once the model is in memory, false when nothing was loaded. */
  return async (viewer) => {
    if (!deps.enabled() || !deps.scheduler.idle()) return false;
    // The model a new chat starts with (routes/chats.ts).
    const id =
      (await briefingModelId(deps.registry, viewer)) ??
      (await deps.registry.list(viewer)).defaultChatModel;
    const model = id === null ? null : await deps.registry.chatModel(id, viewer);
    // Cloud models need no loading; admin-added servers manage their own memory.
    if (!model || isCloud(model) || model.engine !== 'ollama') return false;
    const need = { engine: 'ollama', model: model.ollamaModel, memoryGiB: model.memoryGiB };
    if (!(await deps.memory.fits(need))) return false;
    try {
      const handle = deps.scheduler.submit({
        userId: PRELOAD_JOB_USER,
        kind: 'chat',
        background: true,
        need,
        timeoutMs: 5 * 60_000,
        run: async ({ signal }) => {
          const start = Date.now();
          // Already loaded: this only starts its keep-alive time again.
          await loadModel(deps.llm, model, KEEP_ALIVE_SECONDS, signal);
          if (!signal.aborted) recordLoad(model.ollamaModel, Date.now() - start);
        },
      });
      return (await handle.finished) === 'done';
    } catch (err) {
      if (err instanceof BusyError) return false;
      throw err;
    }
  };
}
