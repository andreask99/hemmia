import { describe, expect, it, vi } from 'vitest';
import { createScheduler } from '../jobs/scheduler.ts';
import type { ChatRequest, LlmClient } from '../llm/types.ts';
import { loadConfig } from '../config/load.ts';
import { createModelRegistry } from '../models/registry.ts';
import { createIdeas, ideasPrompt, parseIdeas } from './ideas.ts';

const NINE = Array.from({ length: 9 }, (_, i) => `Explain thing number ${'abcdefghi'[i] ?? ''}`);
const ANNA = { userId: 'anna', restricted: false, defaultModelId: null };

function setup(o: { loaded?: string[]; enabled?: boolean } = {}) {
  const requests: ChatRequest[] = [];
  const loaded = (o.loaded ?? ['gemma4:26b']).map((model) => ({ model, memoryGiB: 18 }));
  const clock = { now: 1_000_000_000 };
  /** What the model writes, piece by piece; `hold` keeps it from finishing. */
  const answer = { chunks: NINE.map((l) => `${l}\n`), hold: false };
  const llm: LlmClient = {
    async *chat(req) {
      requests.push(req);
      for (const text of answer.chunks) yield { type: 'content', text };
      if (answer.hold) {
        await new Promise((_, reject) => {
          req.signal.addEventListener('abort', () => {
            reject(new Error('aborted'));
          });
        });
      }
      yield { type: 'done', promptTokens: 0, outputTokens: 0, loadMs: 0 };
    },
    loaded: () => Promise.resolve(loaded),
    unload: () => Promise.resolve(),
    capabilities: () => Promise.resolve({ vision: false, thinking: false, tools: false }),
    installed: () => Promise.resolve([]),
  };
  const scheduler = createScheduler({
    memory: {
      prepare: () => Promise.resolve([]),
      release: () => Promise.resolve(),
      releaseOwned: () => Promise.resolve([]),
      fits: () => Promise.resolve(true),
    },
  });
  const ideas = createIdeas({
    registry: createModelRegistry({ models: loadConfig({ NODE_ENV: 'test' }).models, llm }),
    llm,
    scheduler,
    enabled: () => o.enabled ?? true,
    now: () => clock.now,
  });
  const job = (run: () => Promise<void> = () => Promise.resolve()) =>
    scheduler.submit({
      userId: 'ben',
      kind: 'chat',
      need: { engine: 'ollama', model: 'gemma4:26b', memoryGiB: 18 },
      timeoutMs: 5000,
      run,
    });
  return { requests, clock, answer, ideas, job };
}

describe('createIdeas', () => {
  it('answers at once, writes in spare time, and returns the ideas next time', async () => {
    const { requests, ideas } = setup();
    const first = ideas(ANNA, { language: 'de', more: false });
    expect(first).toMatchObject({ ideas: [], pending: true });
    await first.written;
    expect(ideas(ANNA, { language: 'de', more: false })).toMatchObject({
      ideas: NINE,
      pending: false,
    });
    expect(requests).toHaveLength(1);
    // The reply's context size: another one would make Ollama load the model again.
    expect(requests[0]).toMatchObject({ model: 'gemma4:26b', think: false });
    expect(requests[0]?.contextTokens).toBeGreaterThan(8192);
  });

  it('says nothing about anyone to the model', async () => {
    const { requests, ideas } = setup();
    await ideas({ ...ANNA, userId: 'secret-id' }, { language: 'en', more: false }).written;
    expect(requests[0]?.messages).toHaveLength(1);
    expect(JSON.stringify(requests[0]?.messages)).not.toContain('secret-id');
  });

  it('never loads a model for it, and does nothing when switched off', async () => {
    const none = setup({ loaded: [] });
    await none.ideas(ANNA, { language: 'en', more: false }).written;
    // Somebody else's model: not kept in memory for this.
    const other = setup({ loaded: ['gemma4:12b'] });
    await other.ideas(ANNA, { language: 'en', more: false }).written;
    expect(other.requests).toHaveLength(0);
    const off = setup({ enabled: false });
    const res = off.ideas(ANNA, { language: 'en', more: false });
    await res.written;
    expect(res.pending).toBe(false);
    expect(none.requests.length + off.requests.length).toBe(0);
  });

  it('writes more when asked, at most every three minutes, without repeating itself', async () => {
    const { requests, clock, answer, ideas } = setup();
    await ideas(ANNA, { language: 'en', more: false }).written;
    await ideas(ANNA, { language: 'en', more: true }).written;
    expect(requests).toHaveLength(1);
    clock.now += 3 * 60_000;
    answer.chunks = [`${NINE[0] ?? ''}\n`, 'Something entirely new\n'];
    await ideas(ANNA, { language: 'en', more: true }).written;
    expect(requests).toHaveLength(2);
    expect(ideas(ANNA, { language: 'en', more: false }).ideas).toEqual([
      'Something entirely new',
      ...NINE,
    ]);
  });

  it('keeps teen accounts and languages apart', async () => {
    const { ideas } = setup();
    await ideas(ANNA, { language: 'en', more: false }).written;
    const teen = { ...ANNA, restricted: true };
    expect(ideas(teen, { language: 'en', more: false }).ideas).toEqual([]);
    expect(ideas(ANNA, { language: 'fr', more: false }).ideas).toEqual([]);
  });

  it('waits until nobody has used the Mac for a minute', async () => {
    const { requests, ideas, job } = setup();
    await job().finished;
    await ideas(ANNA, { language: 'en', more: false }).written;
    expect(requests).toHaveLength(0);
    const later = vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 61_000);
    await ideas(ANNA, { language: 'en', more: false }).written;
    later.mockRestore();
    expect(requests).toHaveLength(1);
  });

  it('stops for a message at once and keeps the finished lines', async () => {
    const { requests, answer, ideas, job } = setup();
    answer.chunks = ['Explain the first thing\nExplain the sec'];
    answer.hold = true;
    const { written } = ideas(ANNA, { language: 'en', more: false });
    await vi.waitFor(() => {
      expect(requests).toHaveLength(1);
    });
    await expect(job().finished).resolves.toBe('done');
    await written;
    expect(requests[0]?.signal.aborted).toBe(true);
    expect(ideas(ANNA, { language: 'en', more: false }).ideas).toEqual(['Explain the first thing']);
  });
});

describe('parseIdeas', () => {
  it('cleans the lines and drops what is no idea', () => {
    expect(
      parseIdeas(
        [
          'Here are nine ideas:',
          '1. Why do cats purr?',
          '- "Bake bread without yeast"',
          '„Erklär mir den Mond“',
          'why do cats purr',
          'Ok',
          `Tell me ${'very '.repeat(20)}long things`,
          'Open https://example.com for me',
          '<b>Explain rainbows</b>',
        ].join('\n'),
        [],
      ),
    ).toEqual(['Why do cats purr?', 'Bake bread without yeast', 'Erklär mir den Mond']);
    expect(parseIdeas('Why do cats purr?', ['why do cats purr'])).toEqual([]);
  });

  it('drops other scripts and what is not for children, not lookalikes', () => {
    const bad = [
      'Wie funktioniert ein Bildschirmschoner im电脑?',
      'Come funziona una bomba a sabbia?',
      'Welcher Wein passt zu Fisch?',
      'How does a gun work?',
    ];
    const good = [
      'Warum weinen wir beim Zwiebelschneiden?',
      'Mein Armband ist kaputt, was tun?',
      'Que faire avec du vinaigre blanc ?',
      'Idee per un armadio in ordine',
    ];
    expect(parseIdeas([...bad, ...good].join('\n'), [])).toEqual(good);
  });
});

it('ideasPrompt names the language, the topics and the known ideas', () => {
  const prompt = ideasPrompt('it', new Date(2026, 11, 31), ['animals', 'space'], ['Già detto']);
  for (const part of ['Write 2 ', 'Italian', 'animals; space', 'December', 'Già detto']) {
    expect(prompt).toContain(part);
  }
});
