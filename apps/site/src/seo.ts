/**
 * What search engines and assistants read besides the text (visibility plan, phase 1):
 * structured data (JSON-LD), the "last updated" line and llms.txt. Only facts that the pages
 * state too; no ratings, because we have none to show.
 */
import { type Lang, type Page, pagePath, SITE_URL } from './content.ts';

const APP_STORE = 'https://apps.apple.com/app/id6832075318';
const REPO = 'https://github.com/andreask99/hemmia';

/** The one sentence that says what Hemmia is, the same everywhere. */
export const DESCRIPTION: Record<Lang, string> = {
  en: 'Hemmia is a free, open-source private AI chat for families. It runs at home on a Mac or with Docker, uses local AI models through Ollama or LM Studio, and gives each person their own encrypted account. An iPhone app is included.',
  de: 'Hemmia ist ein kostenloser, quelloffener und privater KI-Chat für Familien. Er läuft zu Hause auf einem Mac oder mit Docker, nutzt lokale KI-Modelle über Ollama oder LM Studio und gibt jeder Person ein eigenes, verschlüsseltes Konto. Eine iPhone-App gehört dazu.',
  fr: 'Hemmia est un chat IA privé, gratuit et open source pour les familles. Il tourne à la maison sur un Mac ou avec Docker, utilise des modèles d’IA locaux via Ollama ou LM Studio et donne à chacun son propre compte chiffré. Une app iPhone est incluse.',
  it: 'Hemmia è una chat IA privata, gratuita e open source per le famiglie. Funziona a casa su un Mac o con Docker, usa modelli di IA locali tramite Ollama o LM Studio e dà a ogni persona il proprio account cifrato. È inclusa un’app per iPhone.',
};

type Json = Record<string, unknown>;

const maker: Json = { '@type': 'Person', name: 'Andreas Kalkum', url: `${SITE_URL}/` };

function app(lang: Lang, version: string | undefined): Json {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: 'Hemmia',
    description: DESCRIPTION[lang],
    url: `${SITE_URL}${pagePath(lang, '')}`,
    image: `${SITE_URL}/press/hemmia-icon.png`,
    applicationCategory: 'CommunicationApplication',
    operatingSystem: 'iOS 15, macOS 14, Linux, Windows (Docker)',
    ...(version ? { softwareVersion: version } : {}),
    downloadUrl: `${SITE_URL}${pagePath(lang, 'download')}`,
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    author: maker,
    sameAs: [REPO, APP_STORE],
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** The structured data of a page: site and app on the home page, breadcrumbs below it. */
export function structuredData(
  page: Pick<Page, 'lang' | 'slug'>,
  crumbs: readonly Crumb[],
  version: string | undefined,
): Json {
  const graph: Json[] = [];
  if (page.slug === '') {
    // Google reads the site name from the home page of the domain only.
    if (page.lang === 'en')
      graph.push({
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Hemmia',
        url: `${SITE_URL}/`,
        inLanguage: ['en', 'de', 'fr', 'it'],
        publisher: maker,
      });
  } else {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: `${SITE_URL}${c.path}`,
      })),
    });
  }
  if (page.slug === '' || page.slug === 'download') graph.push(app(page.lang, version));
  return { '@context': 'https://schema.org', '@graph': graph };
}

/** JSON for a <script> element: `<` escaped, so no text can close the element. */
export const jsonForScript = (data: Json): string => JSON.stringify(data).replace(/</g, '\\u003c');

const UPDATED: Record<Lang, string> = {
  en: 'Last updated:',
  de: 'Zuletzt aktualisiert:',
  fr: 'Dernière mise à jour :',
  it: 'Ultimo aggiornamento:',
};
const LOCALE: Record<Lang, string> = { en: 'en-GB', de: 'de-CH', fr: 'fr-CH', it: 'it-CH' };

/** "Last updated: 24 December 2026", for guides and other articles that can go out of date. */
export function updatedText(lang: Lang, slug: string, date: string | undefined): string | null {
  if (!date || !/^(guides|learn)\//.test(slug)) return null;
  const text = new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`),
  );
  return `${UPDATED[lang]} ${text}`;
}

/** llms.txt: the description and the English pages with one line each. */
export function llmsTxt(pages: readonly Page[]): string {
  const section = (title: string, match: (slug: string) => boolean) => {
    const lines = pages
      .filter((p) => p.lang === 'en' && match(p.slug))
      .sort((a, b) => a.header.order - b.header.order)
      .map(
        (p) =>
          `- [${p.header.title}](${SITE_URL}${pagePath('en', p.slug)}): ${p.header.description}`,
      );
    return lines.length > 0 ? `\n## ${title}\n\n${lines.join('\n')}\n` : '';
  };
  const top = /^(guides\/|learn\/|legal\/|news(\/|$))/;
  return (
    `# Hemmia\n\n> ${DESCRIPTION.en}\n\n` +
    `Source code: ${REPO}\niPhone app: ${APP_STORE}\n` +
    `Also in German (/de/), French (/fr/) and Italian (/it/).\n` +
    section('Pages', (s) => !top.test(s)) +
    section('Good to know', (s) => s.startsWith('learn/')) +
    section('Guides', (s) => s.startsWith('guides/')) +
    section('News', (s) => s.startsWith('news/')) +
    section('Legal', (s) => s.startsWith('legal/'))
  );
}
