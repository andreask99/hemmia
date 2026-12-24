/**
 * Data of the "models by memory" page, `content/models.json`: an extract of the signed model
 * catalogue (scripts/catalog/site-data.ts) plus our own benchmark (scripts/bench-models.ts).
 * Catalogue memory values are estimates and are labelled so; only benchmark values are measured.
 */
import { z } from 'zod';

const Day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const Model = z.string().regex(/^[a-z0-9][a-z0-9._-]{0,60}:[a-z0-9][a-z0-9._-]{0,39}$/);

export const SiteModel = z
  .object({
    model: Model,
    name: z.string().min(1).max(60),
    downloadBytes: z.number().int().positive(),
    /** Memory needed while answering, estimated from the download size (GiB). */
    estimateGiB: z.number().positive(),
    /** Total memory of the smallest computer we suggest (GB). */
    computerGB: z.number().int().positive(),
    vision: z.boolean(),
    /** Downloads of the model's family at Ollama (for the order). */
    pulls: z.number().int().nonnegative(),
  })
  .strict();
export type SiteModel = z.infer<typeof SiteModel>;

export const BenchResult = z
  .object({
    model: Model,
    name: z.string().min(1).max(60),
    /** Median tokens per second while writing, and while reading a long prompt. */
    writeTokS: z.number().positive(),
    readTokS: z.number().positive(),
    /** Seconds to load the model from disk. */
    loadS: z.number().nonnegative(),
    /** Memory Ollama reports for the loaded model; null when the reading was implausible. */
    loadedGiB: z.number().positive().nullable(),
  })
  .strict();
export type BenchResult = z.infer<typeof BenchResult>;

export const Benchmark = z
  .object({
    date: Day,
    computer: z.string().min(1).max(80),
    ollama: z.string().min(1).max(20),
    contextTokens: z.number().int().positive(),
    runs: z.number().int().positive(),
    results: z.array(BenchResult).min(1),
  })
  .strict();

export const SiteModels = z
  .object({
    catalogueDate: Day,
    models: z.array(SiteModel).min(1),
    benchmark: Benchmark.nullable(),
  })
  .strict();
export type SiteModels = z.infer<typeof SiteModels>;

/** Shown per computer size on the page; the CSV has all of them. */
const PER_SIZE = 6;

/** The most downloaded models per suggested computer size, smallest size first. */
export function bySize(data: SiteModels, maxGB = 64): { size: number; models: SiteModel[] }[] {
  const sizes = [...new Set(data.models.map((m) => m.computerGB))]
    .filter((s) => s <= maxGB)
    .sort((a, b) => a - b);
  return sizes.map((size) => ({
    size,
    models: data.models
      .filter((m) => m.computerGB === size)
      .sort((a, b) => b.pulls - a.pulls || (a.model < b.model ? -1 : 1))
      .slice(0, PER_SIZE),
  }));
}

export const CSV_PATH = '/data/local-ai-models.csv';

/** All models as CSV (values can't hold commas or quotes: names come from a strict schema). */
export function modelsCsv(data: SiteModels): string {
  const bench = new Map(data.benchmark?.results.map((r) => [r.model, r]));
  const cell = (v: string | number | null | undefined) => {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = [
    'model',
    'name',
    'download_gb',
    'memory_needed_gib_estimated',
    'suggested_computer_memory_gb',
    'understands_images',
    'catalogue_date',
    'measured_loaded_gib',
    'measured_write_tokens_per_s',
    'measured_read_tokens_per_s',
    'measured_load_s',
    'measured_on',
    'measured_date',
  ];
  const listed = new Set(data.models.map((m) => m.model));
  const rows = [
    ...[...data.models]
      .sort((a, b) => a.computerGB - b.computerGB || (a.model < b.model ? -1 : 1))
      .map((m) => {
        const b = bench.get(m.model);
        return [
          m.model,
          m.name,
          (m.downloadBytes / 1e9).toFixed(1),
          m.estimateGiB,
          m.computerGB,
          m.vision ? 'yes' : 'no',
          data.catalogueDate,
          b?.loadedGiB,
          b?.writeTokS,
          b?.readTokS,
          b?.loadS,
          b && data.benchmark?.computer,
          b && data.benchmark?.date,
        ];
      }),
    // Benchmarked, but not in the catalogue's selection.
    ...(data.benchmark?.results ?? [])
      .filter((b) => !listed.has(b.model))
      .map((b) => [
        b.model,
        b.name,
        ...['', '', '', '', ''],
        b.loadedGiB,
        b.writeTokS,
        b.readTokS,
        b.loadS,
        data.benchmark?.computer,
        data.benchmark?.date,
      ]),
  ];
  return [head, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';
}
