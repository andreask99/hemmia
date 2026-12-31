import { afterEach, describe, expect, it, vi } from 'vitest';
import type { FastifyInstance } from 'fastify';
import { AdminModelsResponse, StreamEvent } from '@hemmia/shared';
import { type App, buildApp } from '../app.ts';
import { loadConfig } from '../config/load.ts';
import { createChatRepo } from '../db/chats.ts';
import { openDatabase } from '../db/database.ts';
import type { ChatRequest, LlmClient } from '../llm/types.ts';
import { createModelRegistry } from '../models/registry.ts';

const ORIGIN = 'http://localhost:5173';
let app: FastifyInstance | null = null;

afterEach(async () => {
  await app?.close();
  app = null;
});

/** The real app and config/models.json (family default gemma4-26b) with a fake Ollama. */
async function setup(o: { loaded?: { model: string; memoryGiB: number }[] } = {}) {
  const requests: ChatRequest[] = [];
  const loaded = [...(o.loaded ?? [])];
  /** Set: loading waits until it is called (or the request is aborted). */
  const gate: { hold: boolean; open: () => void } = { hold: false, open: () => undefined };
  const llm: LlmClient = {
    async *chat(req) {
      requests.push(req);
      if (req.maxOutputTokens === 1 && gate.hold) {
        await new Promise<void>((resolve, reject) => {
          gate.open = resolve;
          req.signal.addEventListener('abort', () => {
            reject(new Error('aborted'));
          });
        });
      }
      if (!loaded.some((m) => m.model === req.model))
        loaded.push({ model: req.model, memoryGiB: 8 });
      if (req.messages.length > 0) yield { type: 'content', text: 'Hi' };
      yield { type: 'done', promptTokens: 0, outputTokens: 0, loadMs: 0 };
    },
    loaded: () => Promise.resolve(loaded),
    unload: (model) => {
      loaded.splice(0, loaded.length, ...loaded.filter((m) => m.model !== model));
      return Promise.resolve();
    },
    capabilities: () => Promise.resolve({ vision: false, thinking: false, tools: false }),
    installed: () => Promise.resolve([]),
  };
  const config = loadConfig({ NODE_ENV: 'test' });
  const built: App = await buildApp(config, {
    db: openDatabase(':memory:'),
    kdfParams: { m: 1024, t: 1, p: 1 },
    llm,
    registryFactory: (overrides) =>
      createModelRegistry({ models: config.models, llm, overrides: () => overrides.get() }),
  });
  app = built.app;

  const call = (
    method: 'GET' | 'POST' | 'PUT' | 'PATCH',
    url: string,
    cookie = '',
    body?: unknown,
  ) =>
    built.app.inject({
      method,
      url,
      headers: { origin: ORIGIN, cookie, ...(body ? { 'content-type': 'application/json' } : {}) },
      ...(body ? { payload: JSON.stringify(body) } : {}),
    });
  const signUp = async (username: string, role: 'admin' | 'member') => {
    const invite = built.auth.createInvite({ role, restricted: false, createdBy: null });
    const res = await call('POST', '/api/auth/invite/accept', '', {
      code: invite.code,
      username,
      password: 'blue tractor sings loudly',
    });
    return String(res.headers['set-cookie']).split(';')[0] ?? '';
  };
  const open = async (cookie: string) => {
    expect((await call('POST', '/api/models/preload', cookie)).statusCode).toBe(204);
    await new Promise((r) => setTimeout(r, 20));
  };
  const chatWith = (cookie: string, modelId: string) => {
    const session = built.auth.resolveSession(cookie.split('=')[1] ?? '');
    if (!session) throw new Error('no session');
    return createChatRepo(built.db).createChat(session, modelId).id;
  };
  return { requests, gate, call, signUp, open, chatWith };
}

const events = (body: string): StreamEvent[] =>
  body
    .split('\n\n')
    .filter((b) => b.includes('data: '))
    .map((b) => StreamEvent.parse(JSON.parse(b.slice(b.indexOf('data: ') + 6))));

describe('POST /api/models/preload', () => {
  it('loads the family default, or the person\u2019s own, and has it write one word', async () => {
    const { requests, call, signUp, open } = await setup();
    const anna = await signUp('anna', 'member');
    await open(anna);
    expect(requests.map((r) => [r.model, r.messages.length, r.keepAliveSeconds])).toEqual([
      ['gemma4:26b', 1, 900],
    ]);
    // Opened again while it is loaded: only its time in memory starts again.
    await open(anna);
    expect(requests.at(-1)?.messages).toEqual([]);
    requests.length = 1;
    const ben = await signUp('ben', 'member');
    expect((await call('PATCH', '/api/me', ben, { defaultModelId: 'gemma4-12b' })).statusCode).toBe(
      200,
    );
    // Gemma 26B is in memory and both don't fit: nothing is pushed out.
    await open(ben);
    expect(requests).toHaveLength(1);
  });

  it('replaces a model that was only loaded ahead for someone else, or not used for 5 minutes', async () => {
    // Before the app is built: its parts keep the clock they find.
    const real = Date.now;
    let ahead = 0;
    const clock = vi.spyOn(Date, 'now').mockImplementation(() => real() + ahead);
    const { requests, call, signUp, open, chatWith } = await setup();
    const anna = await signUp('anna', 'member');
    const ben = await signUp('ben', 'member');
    await call('PATCH', '/api/me', ben, { defaultModelId: 'gemma4-12b' });
    const last = () => requests.at(-1)?.model;
    try {
      await open(anna);
      // Anna may be typing her first message.
      ahead = 4 * 60_000;
      await open(ben);
      expect(last()).toBe('gemma4:26b');
      ahead = 6 * 60_000;
      await open(ben);
      expect(last()).toBe('gemma4:12b');
      // Used for a message: five minutes from then.
      const chatId = chatWith(ben, 'gemma4-12b');
      ahead = 10 * 60_000;
      await call('POST', `/api/chats/${chatId}/messages`, ben, { content: 'Hello' });
      ahead = 13 * 60_000;
      await open(anna);
      expect(last()).toBe('gemma4:12b');
      ahead = 16 * 60_000;
      await open(anna);
      expect(last()).toBe('gemma4:26b');
    } finally {
      clock.mockRestore();
    }
  });

  it('needs a session', async () => {
    const { requests, call } = await setup();
    expect((await call('POST', '/api/models/preload')).statusCode).toBe(401);
    expect(requests).toHaveLength(0);
  });

  it('is on by default; only an admin can switch it off', async () => {
    const { requests, call, signUp, open } = await setup();
    const boss = await signUp('boss', 'admin');
    const anna = await signUp('anna', 'member');
    const state = async () =>
      AdminModelsResponse.parse((await call('GET', '/api/admin/models', boss)).json()).preload;
    expect(await state()).toBe(true);
    expect((await call('PUT', '/api/admin/preload', anna, { on: false })).statusCode).toBe(403);
    expect((await call('PUT', '/api/admin/preload', boss, { on: false })).json()).toEqual({
      on: false,
    });
    expect(await state()).toBe(false);
    await open(anna);
    expect(requests).toHaveLength(0);
  });

  it('loads nothing while paused', async () => {
    const { requests, call, signUp, open } = await setup();
    const boss = await signUp('boss', 'admin');
    await call('PUT', '/api/admin/pause', boss, { paused: true });
    await open(boss);
    expect(requests).toHaveLength(0);
  });

  it('shows a message sent meanwhile the loading bar, not a queue', async () => {
    const { requests, gate, call, signUp, open, chatWith } = await setup();
    const anna = await signUp('anna', 'member');
    const chatId = chatWith(anna, 'gemma4-26b');
    gate.hold = true;
    await open(anna);
    const reply = call('POST', `/api/chats/${chatId}/messages`, anna, { content: 'Hello' });
    await new Promise((r) => setTimeout(r, 20));
    gate.open();
    const seen = events((await reply).body);
    expect(seen.some((e) => e.type === 'loading' && e.modelId === 'gemma4-26b')).toBe(true);
    expect(seen.some((e) => e.type === 'queued')).toBe(false);
    expect(seen.at(-1)?.type).toBe('done');
    expect(requests.filter((r) => r.maxOutputTokens === 1)).toHaveLength(1);
  });

  it('gives way to a message for another model', async () => {
    const { requests, gate, call, signUp, open, chatWith } = await setup();
    const anna = await signUp('anna', 'member');
    const chatId = chatWith(anna, 'gemma4-12b');
    gate.hold = true;
    await open(anna);
    const res = await call('POST', `/api/chats/${chatId}/messages`, anna, { content: 'Hello' });
    expect(events(res.body).at(-1)?.type).toBe('done');
    expect(requests[0]?.signal.aborted).toBe(true);
  });
});

describe('POST /api/ideas', () => {
  it('needs a session and a known language, and answers at once', async () => {
    const { call, signUp } = await setup();
    const body = { language: 'en', more: false };
    expect((await call('POST', '/api/ideas', '', body)).statusCode).toBe(401);
    const anna = await signUp('anna', 'member');
    expect((await call('POST', '/api/ideas', anna, { language: 'xx' })).statusCode).toBe(400);
    expect((await call('POST', '/api/ideas', anna, body)).json()).toEqual({
      ideas: [],
      pending: true,
    });
  });
});
