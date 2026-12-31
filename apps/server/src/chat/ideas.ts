/**
 * New ideas for the start screen, written by a local model that is in memory anyway and has
 * nothing to do. Never at someone's cost: no model is loaded for it, it waits until nobody has
 * used the Mac for a minute, and any other job stops it at once ("spare" in jobs/scheduler.ts).
 *
 * The prompt holds nothing about anyone: only the language, the time of year and random topics.
 * That is why people with the same language can share the ideas (teen accounts have their own,
 * written by models they may use). They are kept in memory only and never logged.
 */
import {
  type IdeasRequest,
  type IdeasResponse,
  type Language,
  LANGUAGE_NAMES,
} from '@hemmia/shared';
import { BusyError, type Scheduler } from '../jobs/scheduler.ts';
import type { LlmClient } from '../llm/types.ts';
import type { ModelRegistry, ModelViewer, ResolvedChatModel } from '../models/types.ts';
import { briefingModelId } from './briefings.ts';
import { KEEP_ALIVE_SECONDS } from './reply.ts';

const IDEAS_JOB_USER = 'system:ideas';
/** Ideas asked for at once, and kept per language. */
const BATCH = 9;
const KEEP = 27;
const MAX_CHARS = 80;
/** Writing ideas replaces the model's memory of the last chat: leave people time to go on. */
const QUIET_MS = 60_000;
/** At most one batch per language in this time, however often the app asks. */
const PAUSE_MS = 3 * 60_000;
/** Older ideas are followed by new ones (another day, another season). */
const STALE_MS = 12 * 60 * 60_000;

const TOPICS = [
  'a quick dinner',
  'baking',
  'using up leftovers',
  'a game for the family',
  'something to do outside',
  'a small science question',
  'animals',
  'space',
  'history told as a story',
  'geography',
  'learning a language',
  'a riddle or a quiz',
  'help with homework',
  'writing a kind message',
  'writing a formal letter',
  'a speech or a toast',
  'tidying up the home',
  'a simple repair',
  'plants and the garden',
  'saving energy',
  'a day trip',
  'packing and travel',
  'music',
  'books',
  'films for an evening together',
  'sport and moving more',
  'a hobby to start',
  'crafts with things from home',
  'planning a party',
  'a better morning routine',
  'how an everyday thing works',
  'a short bedtime story',
  'comparing two things before buying',
  'understanding a word or a saying',
  'computers and phones',
  'organising the week',
] as const;

function pickTopics(random: () => number): string[] {
  const pool: string[] = [...TOPICS];
  return Array.from({ length: BATCH }, () => pool.splice(Math.floor(random() * pool.length), 1))
    .flat()
    .filter(Boolean);
}

export function ideasPrompt(
  language: Language,
  now: Date,
  topics: readonly string[],
  known: readonly string[],
): string {
  const month = now.toLocaleString('en', { month: 'long' });
  return [
    `Write ${String(topics.length)} short things a person at home could ask an AI assistant, in the person's own words.`,
    `One per line, in ${LANGUAGE_NAMES[language]}, at most 9 words each. Use natural, correct ${LANGUAGE_NAMES[language]}. Address the assistant informally. No numbers, bullets, quotation marks, headings or comments.`,
    `One for each of these topics: ${topics.join('; ')}.`,
    `Be concrete and varied: name a dish, a place, an animal, a situation. It is ${month}; one or two may fit the time of year.`,
    'The assistant only answers and writes text. It cannot book, buy, call, play music, control devices or see files, so ask for none of that, and for no pictures.',
    'Suitable for a 12-year-old. Nothing about weapons, violence, illness, medicine, politics, religion, alcohol or money worries. No names of people or brands.',
    ...(known.length > 0 ? ['Different from these:', ...known] : []),
  ].join('\n');
}

/**
 * The model is asked for ideas suitable for children; this catches the slips (seen: "how does a
 * sand bomb work", in Italian). Stems in the four languages, at the start of a word; losing a
 * harmless idea is fine.
 */
const UNSUITABLE =
  /(?<!\p{L})(?:bomb|weapon|waffe|arme(?!l|n|r)s?(?!\p{L})|armi(?!\p{L})|gun(?!\p{L})|pistol|rifle|gewehr|fusil|fucil|explos|sprengstoff|kill|murder|mord(?!\p{L})|töte|tuer(?!\p{L})|meurtre|uccid|omicid|suici|suizid|selbstmord|drug|droge|drogue|droga|cannabis|cocain|kokain|alcohol|alkohol|alcool|beer(?!\p{L})|bier|bière|birra|wine|wein(?!en|t)|vin(?!\p{L})|vino|cocktail|vodka|whisk|sex|sess|porn|erotic|erotik|érotique|nackt|naked|nude|casino|gambl|glücksspiel|poker|cigar|zigar|sigar|tabak|tobacco|tabac)/iu;
/** Letters of other scripts: some models slip into them (seen: "Bildschirmschoner im电脑"). */
const OTHER_SCRIPT = /(?!\p{Script=Latin})\p{L}/u;

const fold = (s: string): string =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/** The usable lines of the model's answer: short, plain, and none that is known already. */
export function parseIdeas(text: string, known: readonly string[]): string[] {
  const seen = new Set(known.map(fold));
  const ideas: string[] = [];
  for (const line of text.split('\n')) {
    const idea = line
      .trim()
      .replace(/^(?:[-*•–]|\d{1,2}[.)])\s+/, '')
      .replace(/^["“„«»]\s*|\s*["”“»«]$/g, '')
      .replaceAll('**', '')
      .trim();
    const key = fold(idea);
    if (key.length < 8 || idea.length > MAX_CHARS || seen.has(key)) continue;
    if (OTHER_SCRIPT.test(idea) || UNSUITABLE.test(idea)) continue;
    if (idea.endsWith(':') || /https?:|www\.|[<>{}[\]\p{Cc}]/u.test(idea)) continue;
    seen.add(key);
    ideas.push(idea);
  }
  return ideas.slice(0, BATCH);
}

interface Stock {
  /** Newest first. */
  ideas: string[];
  madeAt: number;
  triedAt: number;
}

export type Ideas = (
  viewer: ModelViewer & { defaultModelId: string | null },
  request: IdeasRequest,
) => IdeasResponse & { written: Promise<void> };

export function createIdeas(deps: {
  registry: ModelRegistry;
  llm: LlmClient;
  scheduler: Scheduler;
  /** The admin's "load ahead" switch, and not paused. */
  enabled: () => boolean;
  now?: () => number;
  random?: () => number;
}): Ideas {
  const now = deps.now ?? Date.now;
  const stocks = new Map<string, Stock>();

  /**
   * This person's default model, if it is in memory now. No other: that would keep somebody else's
   * model in memory, where this person's own is wanted next.
   */
  async function loadedModel(
    viewer: ModelViewer & { defaultModelId: string | null },
  ): Promise<ResolvedChatModel | null> {
    const inMemory = (await deps.llm.loaded()).map((m) => m.model);
    if (inMemory.length === 0) return null;
    const id = await briefingModelId(deps.registry, viewer);
    const model = id === null ? null : await deps.registry.chatModel(id, viewer);
    if (model?.engine !== 'ollama' || model.unloadAfterUse) return null;
    return inMemory.includes(model.ollamaModel) ? model : null;
  }

  async function write(
    viewer: ModelViewer & { defaultModelId: string | null },
    language: Language,
    stock: Stock,
  ): Promise<void> {
    if (!deps.scheduler.idle() || deps.scheduler.quietMs() < QUIET_MS) return;
    const model = await loadedModel(viewer);
    if (!model) return;
    let text = '';
    let done: boolean;
    try {
      const handle = deps.scheduler.submit({
        userId: IDEAS_JOB_USER,
        kind: 'chat',
        background: true,
        spare: true,
        need: { engine: 'ollama', model: model.ollamaModel, memoryGiB: model.memoryGiB },
        timeoutMs: 60_000,
        run: async ({ signal }) => {
          stock.triedAt = now();
          for await (const chunk of deps.llm.chat({
            model: model.ollamaModel,
            messages: [
              {
                role: 'user',
                content: ideasPrompt(
                  language,
                  new Date(now()),
                  pickTopics(deps.random ?? Math.random),
                  stock.ideas,
                ),
              },
            ],
            think: false,
            // Same context size as replies, or Ollama would load the model again.
            contextTokens: model.contextTokens,
            maxOutputTokens: 400,
            keepAliveSeconds: KEEP_ALIVE_SECONDS,
            signal,
          })) {
            if (chunk.type === 'content') text += chunk.text;
          }
        },
      });
      done = (await handle.finished) === 'done';
    } catch (err) {
      if (err instanceof BusyError) return;
      throw err;
    }
    // Stopped for a message: the finished lines are still good, the last one is cut off.
    const lines = done ? text : text.slice(0, Math.max(0, text.lastIndexOf('\n')));
    const fresh = parseIdeas(lines, stock.ideas);
    if (fresh.length === 0) return;
    stock.ideas = [...fresh, ...stock.ideas].slice(0, KEEP);
    stock.madeAt = now();
  }

  return (viewer, { language, more }) => {
    const key = `${language}:${viewer.restricted ? 'teen' : 'adult'}`;
    const stock = stocks.get(key) ?? { ideas: [], madeAt: -Infinity, triedAt: -Infinity };
    stocks.set(key, stock);
    const wanted =
      deps.enabled() && (more || stock.ideas.length < BATCH || now() - stock.madeAt > STALE_MS);
    const due = wanted && now() - stock.triedAt >= PAUSE_MS;
    return {
      ideas: [...stock.ideas],
      pending: wanted,
      written: due ? write(viewer, language, stock) : Promise.resolve(),
    };
  };
}
