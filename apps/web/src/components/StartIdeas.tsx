/**
 * The three ideas on the start screen and "New ideas" under them. A tap shows three others at
 * once: up to two the hub's model wrote in its spare time, the rest from the built-in pool.
 */
import { useEffect, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { IdeasResponse, type Language } from '@hemmia/shared';
import { RefreshIcon } from '@hemmia/ui';
import { api } from '../api/client.ts';
import { ideasAt, SUGGESTIONS } from '../chat/suggestions.ts';
import { useT } from '../i18n/index.tsx';

const COUNT = 3;
/** Written ideas among the three, so they last longer and the built-in ones still turn up. */
const WRITTEN = 2;
/** Fewer unseen than this: ask the hub for more. */
const LOW = 3;
const ASK_AGAIN_MS = 20_000;
/** Then stop asking (no model in memory, the Mac busy) until the next tap or visit. */
const ASK_MAX = 10;

/** Written ideas shown since the app was opened: each comes up once. */
const shown = new Set<string>();
const unseen = (ideas: readonly string[]) => ideas.filter((idea) => !shown.has(idea));

export function IdeaCard({
  text,
  onPick,
  fresh = false,
}: {
  text: string;
  onPick: (text: string) => void;
  fresh?: boolean;
}) {
  return (
    <li className={fresh ? 'hm-rise' : ''}>
      <button
        type="button"
        onClick={() => {
          onPick(text);
        }}
        className="min-h-12 w-full rounded-2xl border border-line bg-card px-4 py-2.5 text-left text-[15px] text-ink transition-colors hover:border-forest/50"
      >
        {text}
      </button>
    </li>
  );
}

/** Render it with `key={language}`: written ideas exist in one language only. */
export function StartIdeas({
  order,
  pictures,
  language,
  onPick,
}: {
  /** The built-in pool, shuffled (positions, the same in every language). */
  order: readonly number[];
  /** This hub makes pictures for this person. */
  pictures: boolean;
  language: Language;
  onPick: (text: string) => void;
}) {
  const t = useT();
  const queryClient = useQueryClient();
  const queryKey = ['ideas', language];
  const asked = useRef(0);
  const query = useQuery({
    queryKey,
    queryFn: () => {
      asked.current += 1;
      const known = queryClient.getQueryData<IdeasResponse>(queryKey);
      const more = known !== undefined && unseen(known.ideas).length < LOW;
      return api('/ideas', { method: 'POST', body: { language, more }, schema: IdeasResponse });
    },
    retry: false,
    refetchInterval: ({ state }) =>
      state.data?.pending === true && asked.current < ASK_MAX ? ASK_AGAIN_MS : false,
  });

  // What is on screen changes only with a tap, never when new ideas arrive.
  const [view, setView] = useState(() => ({
    round: 0,
    from: 0,
    written: unseen(queryClient.getQueryData<IdeasResponse>(queryKey)?.ideas ?? []).slice(
      0,
      WRITTEN,
    ),
  }));
  useEffect(() => {
    for (const idea of view.written) shown.add(idea);
  }, [view]);

  const builtIn = COUNT - view.written.length;
  const texts = [
    ...view.written,
    ...ideasAt(order, pictures, view.from, builtIn).map((i) => SUGGESTIONS[language][i] ?? ''),
  ];

  const next = () => {
    const left = unseen(query.data?.ideas ?? []);
    setView({
      round: view.round + 1,
      from: view.from + builtIn,
      written: left.slice(0, WRITTEN),
    });
    if (left.length - WRITTEN < LOW) {
      asked.current = 0;
      void query.refetch();
    }
  };

  return (
    <>
      {texts.map((text) => (
        <IdeaCard key={text} text={text} onPick={onPick} fresh={view.round > 0} />
      ))}
      <li className="-mt-1 flex justify-center">
        <button
          type="button"
          onClick={next}
          className="flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold text-forest"
        >
          <span key={view.round} className={view.round > 0 ? 'hm-turn' : ''}>
            <RefreshIcon size={16} />
          </span>
          {t('chat.newIdeas')}
        </button>
      </li>
    </>
  );
}
