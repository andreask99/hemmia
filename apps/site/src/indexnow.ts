/** Page addresses in the new sitemap that are new, have another date, or changed today. */
export function changedUrls(before: string, after: string, today: string): string[] {
  const read = (xml: string) =>
    new Map(
      [...xml.matchAll(/<loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [
        m[1] ?? '',
        m[2] ?? '',
      ]),
    );
  const old = read(before);
  return [...read(after)]
    .filter(([url, date]) => old.get(url) !== date || date === today)
    .map(([url]) => url);
}
