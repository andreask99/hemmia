/**
 * Preview images for shared links (visibility plan 1.6), 1200 × 630, one per language:
 *   npm run build && node scripts/og-images.ts
 * Draws a page in the site's look with headless Chrome and writes public/img/og-<lang>.png.
 * Needs the built fonts in dist/assets. Commit the results; look at them first.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const CHROME =
  process.env['CHROME'] ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TEXT = {
  en: ['Your AI,', 'at home.', 'A private AI chat for the whole family', 'Free · Open source'],
  de: [
    'Deine KI,',
    'zu Hause.',
    'Ein privater KI-Chat für die ganze Familie',
    'Kostenlos · Open Source',
  ],
  fr: [
    'Ton IA,',
    'à la maison.',
    'Un chat IA privé pour toute la famille',
    'Gratuit · Open source',
  ],
  it: [
    'La tua IA,',
    'a casa.',
    'Una chat IA privata per tutta la famiglia',
    'Gratis · Open source',
  ],
} as const;

const data = (path: string, type: string) =>
  `data:${type};base64,${readFileSync(path).toString('base64')}`;
const assets = join(ROOT, 'dist', 'assets');
const font = (start: string) => {
  const name = readdirSync(assets).find((n) => new RegExp(`^${start}-latin-(?!ext)`).test(n));
  if (!name) throw new Error(`font ${start} missing: build the site first`);
  return data(join(assets, name), 'font/woff2');
};
const tmp = mkdtempSync(join(tmpdir(), 'hemmia-og-'));
try {
  for (const [lang, [a, b, line, pill]] of Object.entries(TEXT)) {
    const shotLang = lang === 'de' ? 'de' : 'en';
    const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:F;src:url(${font('fraunces')});font-weight:100 900}
@font-face{font-family:M;src:url(${font('manrope')});font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#f4f1e8;color:#17231f;font-family:M;position:relative}
.t{position:absolute;left:72px;top:64px;width:720px}
.b{display:flex;align-items:center;gap:16px;font:600 40px F}
h1{font:600 100px/1.04 F;letter-spacing:-2px;margin:44px 0 28px}
h1 em{color:#1f4d3f}
p{font-size:33px;line-height:1.35;color:#46524d;width:600px}
span{display:inline-block;margin-top:32px;background:#e9e2cd;border-radius:99px;padding:12px 26px;font-size:25px;font-weight:600}
.s{position:absolute;right:84px;top:56px;width:300px;border-radius:36px;border:8px solid #17231f;box-shadow:0 24px 60px #0003}
</style><div class="t"><div class="b"><img src="${data(join(ROOT, 'public', 'press', 'hemmia-ghost.svg'), 'image/svg+xml')}" width="64">Hemmia</div>
<h1>${a}<br><em>${b}</em></h1><p>${line}</p><span>${pill}</span></div>
<img class="s" src="${data(join(ROOT, 'public', 'img', `phone-chat.${shotLang}.webp`), 'image/webp')}">`;
    const page = join(tmp, `${lang}.html`);
    const raw = join(tmp, `${lang}.png`);
    writeFileSync(page, html);
    execFileSync(
      CHROME,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--force-device-scale-factor=1',
        '--window-size=1200,630',
        `--user-data-dir=${join(tmp, 'profile')}`,
        `--screenshot=${raw}`,
        `file://${page}`,
      ],
      { stdio: 'ignore', timeout: 60_000 },
    );
    await sharp(raw)
      .resize(1200, 630, { fit: 'cover', position: 'top' })
      .png({ palette: true, quality: 90 })
      .toFile(join(ROOT, 'public', 'img', `og-${lang}.png`));
  }
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
