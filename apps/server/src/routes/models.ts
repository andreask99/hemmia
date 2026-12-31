import type { FastifyInstance } from 'fastify';
import { IdeasRequest, type IdeasResponse, type ModelsResponse } from '@hemmia/shared';
import type { LlmClient } from '../llm/types.ts';
import type { ModelRegistry } from '../models/types.ts';
import type { Ideas } from '../chat/ideas.ts';
import type { Preload } from '../chat/preload.ts';
import { LlmError } from '../llm/types.ts';
import { currentUser, requireUser } from '../security/http.ts';

export function registerModelRoutes(
  app: FastifyInstance,
  deps: {
    registry: ModelRegistry;
    llm?: Pick<LlmClient, 'loaded'>;
    preload?: Preload;
    ideas?: Ideas;
  },
): void {
  app.get('/api/models', { preHandler: requireUser }, async (req): Promise<ModelsResponse> => {
    const list = await deps.registry.list(currentUser(req));
    // Which of these models are in memory now, so the picker can mark them "Ready".
    const inMemory = new Set(
      ((await deps.llm?.loaded().catch(() => [])) ?? []).map((m) => m.model),
    );
    return {
      ...list,
      loaded: list.chatModels.filter((m) => inMemory.has(m.engineModel)).map((m) => m.id),
    };
  });

  // The app was opened: load this person's default model in the background. Always 204, at
  // once: the answer says nothing about whether it was loaded or what the Mac is doing.
  app.post('/api/models/preload', { preHandler: requireUser }, async (req, reply) => {
    const user = currentUser(req);
    void deps
      .preload?.({
        userId: user.userId,
        restricted: user.restricted,
        defaultModelId: user.defaultModelId,
      })
      .catch((err: unknown) => {
        // Ollama not running (or not installed yet) is normal here.
        if (err instanceof LlmError && err.code === 'unavailable') return;
        app.log.error({ err }, 'loading the default model ahead failed');
      });
    return reply.code(204).send();
  });

  // Ideas for the start screen (chat/ideas.ts). Answers at once with those there are; asking
  // may have the model write more, which a later call returns.
  app.post('/api/ideas', { preHandler: requireUser }, (req): IdeasResponse => {
    const user = currentUser(req);
    const request = IdeasRequest.parse(req.body);
    const res = deps.ideas?.(
      {
        userId: user.userId,
        restricted: user.restricted,
        defaultModelId: user.defaultModelId,
      },
      request,
    );
    res?.written.catch((err: unknown) => {
      if (err instanceof LlmError && err.code === 'unavailable') return;
      app.log.error({ err }, 'writing start-screen ideas failed');
    });
    return { ideas: res?.ideas ?? [], pending: res?.pending ?? false };
  });
}
