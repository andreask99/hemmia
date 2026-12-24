import { describe, expect, it } from 'vitest';
import { searchProblems } from './checks.ts';
import type { Page } from './content.ts';
import { changedUrls } from './indexnow.ts';
import { jsonForScript, llmsTxt, structuredData, updatedText } from './seo.ts';

const graph = (lang: 'en' | 'de', slug: string) =>
  structuredData(
    { lang, slug },
    [
      { name: 'Hemmia', path: '/' },
      { name: 'Guides', path: '/guides/' },
    ],
    '1.2.3',
  )['@graph'] as Record<string, unknown>[];
const types = (lang: 'en' | 'de', slug: string) => graph(lang, slug).map((g) => g['@type']);

describe('structured data', () => {
  it('names the site only on the home page of the domain', () => {
    expect(types('en', '')).toEqual(['WebSite', 'SoftwareApplication']);
    expect(types('de', '')).toEqual(['SoftwareApplication']);
    expect(types('en', 'guides/mac')).toEqual(['BreadcrumbList']);
    expect(types('en', 'download')).toEqual(['BreadcrumbList', 'SoftwareApplication']);
  });

  it('describes a free app without inventing ratings', () => {
    const app = graph('en', '')[1];
    expect(app).toMatchObject({ softwareVersion: '1.2.3', offers: { price: 0 } });
    expect(JSON.stringify(app)).not.toMatch(/"(aggregateRating|review)"/);
  });

  it('cannot close its script element', () => {
    const json = jsonForScript({ a: '</script><script>' });
    expect(json).not.toContain('<');
    expect(JSON.parse(json)).toEqual({ a: '</script><script>' });
  });
});

describe('dates', () => {
  it('shows the date on guides only', () => {
    expect(updatedText('en', 'guides/mac', '2026-12-24')).toBe('Last updated: 24 December 2026');
    expect(updatedText('de', 'learn/x', '2026-12-24')).toBe(
      'Zuletzt aktualisiert: 24. Dezember 2026',
    );
    expect(updatedText('en', 'legal/terms', '2026-12-24')).toBeNull();
    expect(updatedText('en', 'guides/mac', undefined)).toBeNull();
  });

  it('reports new, redated and today’s pages to IndexNow, and nothing else', () => {
    const xml = (...rows: [string, string][]) =>
      rows.map(([u, d]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join('');
    const before = xml(['a', '2026-01-01'], ['b', '2026-01-01'], ['c', '2026-02-02']);
    const after = xml(
      ['a', '2026-01-01'],
      ['b', '2026-01-05'],
      ['c', '2026-02-02'],
      ['d', '2026-01-01'],
    );
    expect(changedUrls(before, after, '2026-02-02')).toEqual(['b', 'c', 'd']);
    // The site before lastmod existed: every page counts as changed once.
    expect(changedUrls('<loc>a</loc>', xml(['a', '2026-01-01']), '2026-02-02')).toEqual(['a']);
  });
});

describe('llms.txt', () => {
  it('lists the English pages by section', () => {
    const page = (lang: 'en' | 'de', slug: string, title: string): Page => ({
      lang,
      slug,
      body: '',
      header: { title, description: `About ${title}`, nav: 'guides', order: 1, draft: 'false' },
    });
    const text = llmsTxt([page('en', 'guides/mac', 'Mac'), page('de', 'guides/mac', 'Mac-de')]);
    expect(text).toContain('## Guides\n\n- [Mac](https://hemmia.app/guides/mac/): About Mac');
    expect(text).not.toContain('Mac-de');
    expect(text).not.toContain('## News');
  });
});

describe('search checks', () => {
  const good = (title: string) =>
    `<html lang="en"><title>${title}</title><meta name="description" content="${title}: ${'words '.repeat(12)}">` +
    '<meta property="og:image" content="https://hemmia.app/img/og-en.png">' +
    '<script type="application/ld+json">{"@graph":[]}</script><h1>x</h1>';
  const assets = new Set(['/img/og-en.png']);

  it('accepts a complete page', () => {
    expect(
      searchProblems([{ path: '/index.html', html: good('A good long title') }], assets),
    ).toEqual([]);
  });

  it('finds duplicates, noindex, missing images and broken data', () => {
    const html = good('A good long title');
    const problems = searchProblems(
      [
        { path: '/index.html', html },
        { path: '/a/index.html', html },
        {
          path: '/b/index.html',
          html:
            good('Another good title')
              .replace('{"@graph":[]}', '{')
              .replace('og-en', 'nope')
              .replace('<h1>x</h1>', '') + '<meta name="robots" content="noindex">',
        },
      ],
      assets,
    );
    expect(problems).toEqual([
      '/a/index.html: same title as /index.html',
      '/a/index.html: same description as /index.html',
      '/b/index.html: 0 h1 headings',
      '/b/index.html: noindex',
      '/b/index.html: preview image missing',
      '/b/index.html: invalid structured data',
    ]);
  });
});
