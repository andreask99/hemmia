/**
 * Writes apps/site/content/models.json for the website's "models by memory" page: an extract of
 * the published, signed catalogue, plus the newest benchmark (scripts/bench-models.ts) if given.
 *
 *   node scripts/catalog/site-data.ts [--bench FILE]
 *
 * Without --bench the benchmark already in the file is kept. Run it before a website release.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { verifyCatalog } from '@hemmia/relay-protocol';
import { Benchmark, SiteModels } from '../../apps/site/src/models.ts';

const OUT = fileURLToPath(new URL('../../apps/site/content/models.json', import.meta.url));
const { values } = parseArgs({ options: { bench: { type: 'string' } } });

const res = await fetch('https://api.hemmia.app/v1/catalog', {
  signal: AbortSignal.timeout(20_000),
});
if (!res.ok) throw new Error(`catalogue: HTTP ${String(res.status)}`);
const catalog = verifyCatalog(await res.json());
if (!catalog) throw new Error('catalogue: bad signature or format');

const readJson = (file: string): unknown => JSON.parse(readFileSync(file, 'utf8'));
const benchmark = values.bench
  ? Benchmark.parse(readJson(values.bench))
  : existsSync(OUT)
    ? SiteModels.parse(readJson(OUT)).benchmark
    : null;

const data = SiteModels.parse({
  catalogueDate: new Date(catalog.signedAt).toISOString().slice(0, 10),
  models: catalog.entries.map((e) => ({
    model: e.ollamaModel,
    name: e.name,
    downloadBytes: e.downloadBytes,
    estimateGiB: e.memoryGiB,
    computerGB: e.minTotalMemoryGiB,
    vision: e.vision,
    pulls: e.pulls,
  })),
  benchmark,
});
writeFileSync(OUT, `${JSON.stringify(data, null, 2)}\n`);
process.stdout.write(
  `${String(data.models.length)} models, catalogue of ${data.catalogueDate}, ` +
    `${data.benchmark ? `benchmark of ${data.benchmark.date}` : 'no benchmark'}\n`,
);
