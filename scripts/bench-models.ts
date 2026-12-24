/**
 * Speed and memory of local models with Ollama, for the website's "models by memory" page.
 *
 *   node scripts/bench-models.ts OUT.json model[=Name] [model[=Name] …]
 *
 * Only installed models; nothing is downloaded. One model at a time, each loaded fresh:
 *   - load time: Ollama's load_duration of the first request;
 *   - reading: a prompt of about 4,000 tokens (different each run, so no cache helps);
 *   - writing: 400 tokens of a story;
 *   - memory: the largest size Ollama reports for the loaded model in 5 readings. Ollama
 *     sometimes reports a fraction, so less than half the download counts as no reading.
 * Medians of 3 runs. What it doesn't show: the quality of the answers, several people at once,
 * longer chats (slower), or other computers.
 *
 * It never unloads a model that somebody is using: it waits until the loaded models have been
 * idle for a few minutes.
 */
import { writeFileSync } from 'node:fs';
import { cpus, totalmem } from 'node:os';
import { z } from 'zod';
import { Benchmark } from '../apps/site/src/models.ts';

const OLLAMA = 'http://127.0.0.1:11434';
const CTX = 8192;
const RUNS = 3;
const IDLE_MS = 4 * 60_000;

const Loaded = z.object({
  models: z.array(
    z.object({ name: z.string(), size: z.number().optional(), expires_at: z.string().optional() }),
  ),
});
const Tags = z.object({ models: z.array(z.object({ name: z.string(), size: z.number() })) });
const Reply = z.object({
  load_duration: z.number().default(0),
  prompt_eval_count: z.number().default(0),
  prompt_eval_duration: z.number().default(0),
  eval_count: z.number().default(0),
  eval_duration: z.number().default(0),
});

async function get(path: string): Promise<unknown> {
  const r = await fetch(OLLAMA + path, { signal: AbortSignal.timeout(20_000) });
  if (!r.ok) throw new Error(`${path}: HTTP ${String(r.status)}`);
  return r.json();
}
async function post(path: string, body: unknown): Promise<unknown> {
  const r = await fetch(OLLAMA + path, {
    method: 'POST',
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(280_000),
  });
  if (!r.ok) throw new Error(`${path}: HTTP ${String(r.status)}`);
  return r.json();
}
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const loaded = async () => Loaded.parse(await get('/api/ps')).models;

/** Frees the memory, but only once no loaded model has been used for IDLE_MS. */
async function clear(own: string | null): Promise<void> {
  const others = async () => (await loaded()).filter((m) => m.name !== own);
  const key = (ms: Awaited<ReturnType<typeof loaded>>) =>
    ms.map((m) => `${m.name}@${m.expires_at ?? ''}`).join();
  // Each use of a model moves its expiry.
  let before = key(await others());
  while (before !== '') {
    await sleep(IDLE_MS);
    const now = key(await others());
    if (now === before) break;
    before = now;
  }
  for (const m of await loaded())
    await post('/api/generate', { model: m.name, keep_alive: 0 }).catch(() => undefined);
  await sleep(5000);
}

const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] ?? 0;
const round1 = (n: number) => Math.round(n * 10) / 10;

/** About 4,000 tokens of plain sentences, different for every run. */
function longPrompt(seed: number): string {
  const things = ['apples', 'letters', 'bicycles', 'lamps', 'books', 'stones', 'tickets', 'shirts'];
  const lines = Array.from({ length: 230 }, (_, i) => {
    const n = (seed * 7919 + i * 104729) % 997;
    return `On day ${String(i + 1)} the family counted ${String(n)} ${things[(n + i) % 8] ?? ''} in the old house.`;
  });
  return `${lines.join('\n')}\n\nIn one short sentence: what is this text about?`;
}

const [out, ...args] = process.argv.slice(2);
if (!out || args.length === 0) throw new Error('usage: bench-models.ts OUT.json model[=Name] …');
const installed = new Map(
  Tags.parse(await get('/api/tags')).models.map((m) => [m.name, m.size] as const),
);

const chat = (model: string, content: string, predict: number) =>
  post('/api/chat', {
    model,
    stream: false,
    messages: [{ role: 'user', content }],
    options: { num_ctx: CTX, num_predict: predict, temperature: 0, seed: 1 },
  }).then((r) => Reply.parse(r));

const results = [];
let own: string | null = null;
for (const arg of args) {
  const [model = '', name = model] = arg.split('=');
  const size = installed.get(model);
  if (!size) {
    process.stdout.write(`${model}: not installed, skipped\n`);
    continue;
  }
  await clear(own);
  own = model;
  try {
    const first = await chat(model, 'Say hello.', 20);
    const write: number[] = [];
    const read: number[] = [];
    for (let i = 0; i < RUNS; i++) {
      const w = await chat(
        model,
        `Write a long story about lighthouse number ${String(i + 1)}.`,
        400,
      );
      write.push(w.eval_count / (w.eval_duration / 1e9));
      const r = await chat(model, longPrompt(Date.now() % 100_000), 20);
      read.push(r.prompt_eval_count / (r.prompt_eval_duration / 1e9));
    }
    let bytes = 0;
    for (let i = 0; i < 5; i++) {
      bytes = Math.max(bytes, (await loaded()).find((m) => m.name === model)?.size ?? 0);
      await sleep(1000);
    }
    const r = {
      model,
      name,
      writeTokS: round1(median(write)),
      readTokS: round1(median(read)),
      loadS: round1(first.load_duration / 1e9),
      loadedGiB: bytes >= size / 2 ? round1(bytes / 1024 ** 3) : null,
    };
    results.push(r);
    process.stdout.write(
      `${JSON.stringify(r)} write ${write.map(round1).join('/')} read ${read.map(round1).join('/')}\n`,
    );
  } catch (e) {
    process.stdout.write(`${model}: ${e instanceof Error ? e.message : 'failed'}\n`);
  }
}
if (own) await post('/api/generate', { model: own, keep_alive: 0 }).catch(() => undefined);

const version = z.object({ version: z.string() }).parse(await get('/api/version')).version;
const bench = Benchmark.parse({
  date: new Date().toISOString().slice(0, 10),
  computer:
    process.env['BENCH_COMPUTER'] ??
    `${cpus()[0]?.model ?? 'computer'}, ${String(Math.round(totalmem() / 1024 ** 3))} GB`,
  ollama: version,
  contextTokens: CTX,
  runs: RUNS,
  results,
});
writeFileSync(out, `${JSON.stringify(bench, null, 2)}\n`);
