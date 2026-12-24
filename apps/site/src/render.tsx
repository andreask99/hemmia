/** Server-side rendering of one page to static HTML (built with `vite build --ssr`). */
import { renderToStaticMarkup } from 'react-dom/server';
import { type Page, pagePath } from './content.ts';
import { Blocks, parseBlocks } from './directives.tsx';
import { DownloadCards } from './DownloadCards.tsx';
import { GhostPose } from './ghosts.tsx';
import { Home } from './Home.tsx';
import type { Download } from './downloads.ts';
import type { SiteModels } from './models.ts';
import type { ShotSize } from './screenshots.ts';
import { type Crumb, jsonForScript, structuredData, updatedText } from './seo.ts';

/** Data files under content/ that pages render from. */
export interface SiteData {
  downloads: Download[];
  /** Screenshots that have images, with their size (content/screenshots.json). */
  shots: Readonly<Record<string, ShotSize>>;
  /** The model tables (content/models.json). */
  models: SiteModels;
  /** Page titles by slug, in this page's language (for the breadcrumbs). */
  titles: Readonly<Record<string, string>>;
}
import { Layout } from './Layout.tsx';

export interface RenderAssets {
  css: string[];
  scripts: string[];
}

/**
 * `existing`: the slugs of every page in this build (for the navigation); `data`: the parsed
 * data files for the download and screenshot directives.
 */
export function renderPage(
  page: Page,
  assets: RenderAssets,
  existing: ReadonlySet<string>,
  data: SiteData,
): string {
  // Home, then every parent page that exists, then this page.
  const parts = page.slug.split('/');
  const crumbs: Crumb[] = [
    { name: 'Hemmia', path: pagePath(page.lang, '') },
    ...parts.flatMap((_, i) => {
      const slug = parts.slice(0, i + 1).join('/');
      const name = data.titles[slug];
      return name ? [{ name, path: pagePath(page.lang, slug) }] : [];
    }),
  ];
  const version = data.downloads.find((d) => d.version)?.version;
  const updated = updatedText(page.lang, page.slug, page.updated);
  const fullTitle = page.header.metaTitle ?? (page.slug === '' ? page.header.title : undefined);
  const html = renderToStaticMarkup(
    <Layout
      lang={page.lang}
      title={page.header.title}
      description={page.header.description}
      slug={page.slug}
      existing={existing}
      css={assets.css}
      scripts={assets.scripts}
      wide={page.slug === ''}
      jsonLd={jsonForScript(structuredData(page, crumbs, version))}
      {...(fullTitle ? { fullTitle } : {})}
    >
      {page.slug === '' ? (
        <Home lang={page.lang} shots={data.shots} existing={existing} />
      ) : (
        <article className="prose">
          <Blocks
            blocks={parseBlocks(page.body)}
            lang={page.lang}
            shots={data.shots}
            models={data.models}
            download={<DownloadCards items={data.downloads} lang={page.lang} />}
          />
          {updated && <p className="updated">{updated}</p>}
        </article>
      )}
    </Layout>,
  );
  return `<!doctype html>${html}`;
}

/** The "page not found" page (dist/404.html): every language, the sleeping ghost, links home. */
export function renderNotFound(assets: RenderAssets, existing: ReadonlySet<string>): string {
  const html = renderToStaticMarkup(
    <Layout
      lang="en"
      title="Page not found"
      description="This page doesn't exist."
      slug="404"
      existing={existing}
      css={assets.css}
      scripts={[]}
      notFound
    >
      <article className="prose not-found">
        <GhostPose pose="sleep" size={140} />
        <h1>Page not found</h1>
        <p>
          This page doesn't exist (any more). <a href={pagePath('en', '')}>Go to the home page</a>
        </p>
        <p lang="de">
          Diese Seite gibt es nicht (mehr). <a href={pagePath('de', '')}>Zur Startseite</a>
        </p>
        <p lang="fr">
          Cette page n’existe pas (ou plus). <a href={pagePath('fr', '')}>Aller à l’accueil</a>
        </p>
        <p lang="it">
          Questa pagina non esiste (più). <a href={pagePath('it', '')}>Vai alla home page</a>
        </p>
      </article>
    </Layout>,
  );
  return `<!doctype html>${html}`;
}

export { parseContent, pagePath, LANGS } from './content.ts';
export { parseDownloads } from './downloads.ts';
export { Screenshots } from './screenshots.ts';
export { CSV_PATH, modelsCsv, SiteModels } from './models.ts';
export { llmsTxt } from './seo.ts';
