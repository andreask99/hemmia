/**
 * Checks for the built site (WEBSITE.md §2, site:check): every internal link and image exists,
 * every page exists in every language, and no page loads anything from another site.
 */

export interface SiteFile {
  /** Path relative to dist, with a leading slash, e.g. "/de/guides/mac/index.html". */
  path: string;
  html: string;
}

const attr = (html: string, re: RegExp) => [...html.matchAll(re)].map((m) => m[1] ?? '');

/** Resource URLs a page loads from elsewhere (links in <a href> are allowed). */
export function externalResources(html: string): string[] {
  const urls = attr(
    html,
    /<(?:script|img|iframe|source|video|audio|embed)\b[^>]*\ssrc="([^"]+)"/gi,
  );
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/\srel="[^"]*(stylesheet|preload|modulepreload|icon|manifest)[^"]*"/i.test(tag)) continue;
    const href = /\shref="([^"]+)"/i.exec(tag)?.[1];
    if (href) urls.push(href);
  }
  for (const set of attr(html, /\ssrcset="([^"]+)"/gi)) {
    for (const part of set.split(',')) urls.push(part.trim().split(' ')[0] ?? '');
  }
  return urls.filter((u) => /^(https?:)?\/\//i.test(u));
}

/** Internal links and image paths that point to nothing in the site. */
export function brokenLinks(files: SiteFile[], assets: Set<string>): string[] {
  const pages = new Set(files.map((f) => f.path));
  const exists = (p: string) => {
    const clean = p.split('#')[0]?.split('?')[0] ?? '';
    if (clean === '') return true;
    if (clean.endsWith('/')) return pages.has(`${clean}index.html`);
    return pages.has(clean) || assets.has(clean) || pages.has(`${clean}/index.html`);
  };
  const out: string[] = [];
  for (const f of files) {
    for (const href of [
      ...attr(f.html, /\shref="([^"]+)"/gi),
      ...attr(f.html, /\ssrc="([^"]+)"/gi),
    ]) {
      if (/^(https?:|mailto:|#)/i.test(href)) continue;
      if (href.startsWith('/') && !exists(href)) out.push(`${f.path} → ${href}`);
    }
  }
  return [...new Set(out)];
}

/** Pages missing in a language. The demo (/demo/) follows the visitor's language. */
export function missingTranslations(files: SiteFile[]): string[] {
  const OTHER = ['de', 'fr', 'it'] as const;
  const pages = files
    .map((f) => f.path)
    .filter((p) => p.endsWith('index.html') && !p.startsWith('/demo/'));
  const langOf = (p: string) => OTHER.find((l) => p.startsWith(`/${l}/`)) ?? 'en';
  const slugOf = (p: string) => (langOf(p) === 'en' ? p : p.slice(3));
  const byLang = new Map<string, Set<string>>();
  for (const p of pages) {
    const l = langOf(p);
    byLang.set(l, (byLang.get(l) ?? new Set()).add(slugOf(p)));
  }
  const all = new Set(pages.map(slugOf));
  const out: string[] = [];
  for (const l of ['en', ...OTHER]) {
    for (const slug of all) if (!byLang.get(l)?.has(slug)) out.push(`${l} missing: ${slug}`);
  }
  return out;
}

/**
 * What search engines need on every page (visibility plan 1.10): one heading, a title and a
 * description of sensible length that no other page in the language has, valid structured data,
 * a preview image that exists, and no accidental noindex. Skips the 404 page and the demo.
 */
export function searchProblems(files: SiteFile[], assets: Set<string>): string[] {
  const out: string[] = [];
  const seen = new Map<string, string>();
  const decode = (s: string) =>
    s
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&');
  for (const { path, html } of files) {
    if (!path.endsWith('index.html') || path.startsWith('/demo/')) continue;
    const say = (problem: string) => out.push(`${path}: ${problem}`);
    const lang = /<html lang="(\w+)"/.exec(html)?.[1] ?? '';
    const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
    if (headings !== 1) say(`${String(headings)} h1 headings`);
    const title = decode(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
    const text = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '');
    if (title.length < 10 || title.length > 75) say(`title has ${String(title.length)} characters`);
    if (text.length < 50 || text.length > 180)
      say(`description has ${String(text.length)} characters`);
    for (const [kind, value] of [
      ['title', title],
      ['description', text],
    ] as const) {
      const key = `${lang} ${kind} ${value}`;
      const other = seen.get(key);
      if (other) say(`same ${kind} as ${other}`);
      else seen.set(key, path);
    }
    if (/<meta name="robots"[^>]*noindex/i.test(html)) say('noindex');
    const image = /<meta property="og:image" content="https:\/\/[^/"]+([^"]*)"/.exec(html)?.[1];
    if (!image || !assets.has(image)) say('preview image missing');
    const data = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(html)?.[1];
    try {
      const parsed: unknown = JSON.parse(data ?? '');
      if (typeof parsed !== 'object' || parsed === null || !('@graph' in parsed))
        say('structured data without a graph');
    } catch {
      say('invalid structured data');
    }
  }
  return out;
}
