import { renderToStaticMarkup } from 'react-dom/server';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Blocks, parseBlocks } from './directives.tsx';
import { bySize, modelsCsv, SiteModels } from './models.ts';

const model = (name: string, computerGB: number, pulls: number) => ({
  model: `${name}:1b`,
  name,
  downloadBytes: 8_000_000_000,
  estimateGiB: 10.6,
  computerGB,
  vision: true,
  pulls,
});
const data: SiteModels = SiteModels.parse({
  catalogueDate: '2026-12-23',
  models: [
    ...Array.from({ length: 8 }, (_, i) => model(`m${String(i)}`, 16, i)),
    model('small', 8, 1),
    model('huge', 512, 99),
  ],
  benchmark: {
    date: '2026-12-25',
    computer: 'Mac mini (M6, 32 GB)',
    ollama: '0.40.24',
    contextTokens: 8192,
    runs: 3,
    results: [
      { model: 'm1:1b', name: 'm1', writeTokS: 33.3, readTokS: 400, loadS: 5, loadedGiB: 9.1 },
      { model: 'extra:1b', name: 'Extra', writeTokS: 20, readTokS: 300, loadS: 4, loadedGiB: null },
    ],
  },
});
const html = (md: string, models = data, lang: 'en' | 'de' = 'en') =>
  renderToStaticMarkup(Blocks({ blocks: parseBlocks(md), lang, models }));

describe('model tables', () => {
  it('lists the most downloaded models per computer size, without the very large ones', () => {
    const sizes = bySize(data);
    expect(sizes.map((s) => s.size)).toEqual([8, 16]);
    expect(sizes[1]?.models.map((m) => m.name)).toEqual(['m7', 'm6', 'm5', 'm4', 'm3', 'm2']);
  });

  it('labels catalogue memory as estimated and benchmark memory as measured', () => {
    expect(html('<!-- models table="memory" -->')).toContain('Memory needed (estimated)');
    const speed = html('<!-- models table="speed" -->');
    expect(speed).toContain('Memory (measured)');
    expect(speed).toContain('no reliable reading');
    expect(speed).toContain('25 December 2026');
  });

  it('writes numbers the way each language does', () => {
    expect(html('<!-- models table="memory" -->', data, 'de')).toContain('10,6 GiB');
  });

  it('shows no speed table before there is a benchmark', () => {
    expect(html('<!-- models table="speed" -->', { ...data, benchmark: null })).toBe('');
  });

  it('refuses an unknown table', () => {
    expect(() => parseBlocks('<!-- models table="other" -->')).toThrow('models needs table');
  });
});

describe('models.csv', () => {
  it('has one row per model, with measured values only where measured', () => {
    const rows = modelsCsv(data).trimEnd().split('\n');
    expect(rows).toHaveLength(1 + 10 + 1);
    const columns = rows[0]?.split(',').length;
    const measured = rows.find((r) => r.startsWith('m1:1b')) ?? '';
    expect(measured).toContain('"Mac mini (M6, 32 GB)"');
    expect(rows.find((r) => r.startsWith('m2:1b'))?.split(',')).toHaveLength(columns ?? 0);
    expect(rows.at(-1)?.startsWith('extra:1b,Extra,,,,,,,20,300,4,')).toBe(true);
  });

  it('matches the published data file', () => {
    const file = new URL('../content/models.json', import.meta.url);
    expect(() => SiteModels.parse(JSON.parse(readFileSync(file, 'utf8')))).not.toThrow();
  });
});
