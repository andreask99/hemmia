/**
 * Tells search engines that take part in IndexNow (Bing and others) which public pages changed.
 * Compares the sitemap that was live before the deploy with the new one: pages that are new,
 * have a new date, or changed today. The key is public by design: it is the name and content of
 * a file on the site that proves the request comes from its owner.
 *   node scripts/indexnow.ts <old-sitemap.xml> <new-sitemap.xml> [--dry-run]
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { changedUrls } from '../src/indexnow.ts';

const [oldFile, newFile] = process.argv.slice(2);
if (!oldFile || !newFile) throw new Error('usage: indexnow.ts <old-sitemap> <new-sitemap>');
const key = readdirSync(fileURLToPath(new URL('../public', import.meta.url)))
  .find((n) => /^[0-9a-f]{32}\.txt$/.test(n))
  ?.slice(0, 32);
if (!key) throw new Error('IndexNow key file missing in public/');
const urlList = changedUrls(
  existsSync(oldFile) ? readFileSync(oldFile, 'utf8') : '',
  readFileSync(newFile, 'utf8'),
  new Date().toISOString().slice(0, 10),
);
if (urlList.length === 0 || process.argv.includes('--dry-run')) {
  process.stdout.write(`IndexNow: ${String(urlList.length)} changed page(s), nothing sent\n`);
} else {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'hemmia.app', key, urlList }),
    signal: AbortSignal.timeout(20_000),
  });
  process.stdout.write(
    `IndexNow: ${String(urlList.length)} page(s) sent, answer ${String(res.status)}\n`,
  );
  if (!res.ok) process.exit(1);
}
