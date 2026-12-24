/** The tables of the "models by memory" page, from content/models.json (models.ts). */
import type { Lang } from './content.ts';
import { bySize, type SiteModels } from './models.ts';

const LOCALE: Record<Lang, string> = { en: 'en-GB', de: 'de-DE', fr: 'fr-FR', it: 'it-IT' };

const T = {
  en: {
    size: (n: number) => `Computers with ${String(n)} GB of memory`,
    memory: ['Model', 'Download', 'Memory needed (estimated)', 'Understands photos'],
    speed: ['Model', 'Writes', 'Reads', 'Loads in', 'Memory (measured)'],
    yes: 'yes',
    no: 'no',
    unit: 'tokens/s',
    unknown: 'no reliable reading',
    asOf: (d: string) => `As of ${d}.`,
    measured: (d: string, computer: string, ollama: string) =>
      `Measured on ${d} on a ${computer} with Ollama ${ollama}.`,
  },
  de: {
    size: (n: number) => `Computer mit ${String(n)} GB Arbeitsspeicher`,
    memory: ['Modell', 'Download', 'Speicherbedarf (geschätzt)', 'Versteht Fotos'],
    speed: ['Modell', 'Schreibt', 'Liest', 'Lädt in', 'Speicher (gemessen)'],
    yes: 'ja',
    no: 'nein',
    unit: 'Token/s',
    unknown: 'kein verlässlicher Wert',
    asOf: (d: string) => `Stand: ${d}.`,
    measured: (d: string, computer: string, ollama: string) =>
      `Gemessen am ${d} auf einem ${computer} mit Ollama ${ollama}.`,
  },
  fr: {
    size: (n: number) => `Ordinateurs avec ${String(n)} Go de mémoire`,
    memory: ['Modèle', 'Téléchargement', 'Mémoire nécessaire (estimée)', 'Comprend les photos'],
    speed: ['Modèle', 'Écrit', 'Lit', 'Se charge en', 'Mémoire (mesurée)'],
    yes: 'oui',
    no: 'non',
    unit: 'tokens/s',
    unknown: 'pas de valeur fiable',
    asOf: (d: string) => `État au ${d}.`,
    measured: (d: string, computer: string, ollama: string) =>
      `Mesuré le ${d} sur un ${computer} avec Ollama ${ollama}.`,
  },
  it: {
    size: (n: number) => `Computer con ${String(n)} GB di memoria`,
    memory: ['Modello', 'Download', 'Memoria necessaria (stimata)', 'Capisce le foto'],
    speed: ['Modello', 'Scrive', 'Legge', 'Si carica in', 'Memoria (misurata)'],
    yes: 'sì',
    no: 'no',
    unit: 'token/s',
    unknown: 'nessun valore affidabile',
    asOf: (d: string) => `Aggiornato al ${d}.`,
    measured: (d: string, computer: string, ollama: string) =>
      `Misurato il ${d} su un ${computer} con Ollama ${ollama}.`,
  },
} as const;

const GB: Record<Lang, [gb: string, gib: string]> = {
  en: ['GB', 'GiB'],
  de: ['GB', 'GiB'],
  fr: ['Go', 'Gio'],
  it: ['GB', 'GiB'],
};

function day(lang: Lang, date: string): string {
  return new Intl.DateTimeFormat(LOCALE[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

const Head = ({ cells }: { cells: readonly string[] }) => (
  <thead>
    <tr>
      {cells.map((c) => (
        <th key={c} scope="col">
          {c}
        </th>
      ))}
    </tr>
  </thead>
);

export function MemoryTables({ data, lang }: { data: SiteModels; lang: Lang }) {
  const t = T[lang];
  const num = new Intl.NumberFormat(LOCALE[lang], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
  return (
    <div>
      {bySize(data).map(({ size, models }) => (
        <section key={size}>
          <h3>{t.size(size)}</h3>
          <table>
            <Head cells={t.memory} />
            <tbody>
              {models.map((m) => (
                <tr key={m.model}>
                  <td>
                    {m.name} <code>{m.model}</code>
                  </td>
                  <td>
                    {num.format(m.downloadBytes / 1e9)} {GB[lang][0]}
                  </td>
                  <td>
                    {num.format(m.estimateGiB)} {GB[lang][1]}
                  </td>
                  <td>{m.vision ? t.yes : t.no}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <p>{t.asOf(day(lang, data.catalogueDate))}</p>
    </div>
  );
}

export function SpeedTable({ data, lang }: { data: SiteModels; lang: Lang }) {
  const t = T[lang];
  const b = data.benchmark;
  if (!b) return null;
  const num = new Intl.NumberFormat(LOCALE[lang], { maximumFractionDigits: 0 });
  const one = new Intl.NumberFormat(LOCALE[lang], { maximumFractionDigits: 1 });
  return (
    <div>
      <table>
        <Head cells={t.speed} />
        <tbody>
          {[...b.results]
            .sort((x, y) => y.writeTokS - x.writeTokS)
            .map((r) => (
              <tr key={r.model}>
                <td>
                  {r.name} <code>{r.model}</code>
                </td>
                <td>
                  {num.format(r.writeTokS)} {t.unit}
                </td>
                <td>
                  {num.format(r.readTokS)} {t.unit}
                </td>
                <td>{one.format(r.loadS)} s</td>
                <td>{r.loadedGiB ? `${one.format(r.loadedGiB)} ${GB[lang][1]}` : t.unknown}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <p>{t.measured(day(lang, b.date), b.computer, b.ollama)}</p>
    </div>
  );
}
