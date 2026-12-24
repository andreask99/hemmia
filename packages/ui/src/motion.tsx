import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from 'react';
import { clearSwipe, useSwipeAway } from './swipe.ts';

/**
 * Motion shared by the hub web app and phone mode. The movements themselves are CSS
 * (theme.css, `hm-*`); this file only keeps closing things on screen until they have moved out.
 * With "reduce motion" (or where nothing can animate, as in tests) things close at once.
 */

/** Matches the length of the `hm-*` closing animations in theme.css. */
const EXIT_MS = 240;

function canAnimate(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Runs `fn` once the browser has drawn what is on screen now. Returns a cancel function. */
export function afterPaint(fn: () => void): () => void {
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(fn);
  });
  return () => {
    cancelAnimationFrame(frame);
  };
}

type Phase = 'entering' | 'open' | 'closing';
const PhaseContext = createContext<Phase>('open');

/**
 * Attributes for an element that animates. Entering: it waits at its starting point until it
 * has been drawn, so building it (a long chat list) doesn't swallow the first frames of the
 * movement. Closing: it moves out and can't be tapped.
 */
function usePhaseProps(): { 'data-entering'?: true; 'data-closing'?: true; inert?: true } {
  const phase = useContext(PhaseContext);
  if (phase === 'closing') return { 'data-closing': true, inert: true };
  return phase === 'entering' ? { 'data-entering': true } : {};
}

/** Shows `children` while `open`, and until their closing animation (`exitMs`) has ended. */
export function Presence({
  open,
  exitMs = EXIT_MS,
  children,
}: {
  open: boolean;
  exitMs?: number;
  children: ReactNode;
}) {
  const [shown, setShown] = useState(open);
  const [drawn, setDrawn] = useState(false);
  // Opening shows at once; closing waits for the timer below (not at all without animation).
  if (open && !shown) setShown(true);
  if (!open && shown && !canAnimate()) setShown(false);
  if (!open && !shown && drawn) setDrawn(false);
  useEffect(() => {
    if (!shown) return;
    return afterPaint(() => {
      setDrawn(true);
    });
  }, [shown]);
  useEffect(() => {
    if (open || !shown) return;
    const timer = setTimeout(() => {
      setShown(false);
    }, exitMs);
    return () => {
      clearTimeout(timer);
    };
  }, [open, shown, exitMs]);
  if (!open && !shown) return null;
  const phase: Phase = !open ? 'closing' : drawn || !canAnimate() ? 'open' : 'entering';
  return <PhaseContext value={phase}>{children}</PhaseContext>;
}

type Move = 'fade' | 'sheet' | 'drawer' | 'menu' | 'splash';

/**
 * A block that moves in when it appears and out when the `Presence` around it closes. With
 * `onSwipeAway` a finger can also push it out: a drawer to the left, a sheet down.
 */
export function Motion({
  move,
  className = '',
  onSwipeAway,
  ...rest
}: HTMLAttributes<HTMLDivElement> & { move: Move; onSwipeAway?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closing = useContext(PhaseContext) === 'closing';
  useSwipeAway(ref, move === 'drawer' ? 'left' : 'down', onSwipeAway);
  useLayoutEffect(() => {
    if (!closing && ref.current) clearSwipe(ref.current);
  }, [closing]);
  return <div ref={ref} className={`hm-${move} ${className}`} {...usePhaseProps()} {...rest} />;
}

/** The dimmed area behind a sheet or drawer; a tap closes it. */
export function Backdrop({ label, onClose }: { label: string; onClose: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      tabIndex={-1}
      onClick={onClose}
      className="hm-fade hm-backdrop absolute inset-0 h-full w-full bg-ink/40"
      {...usePhaseProps()}
    />
  );
}

/**
 * Lets the highlight of a selected tab glide from the last one. Put the returned ref on the
 * list; the selected tab holds an element with `data-glide` that draws the highlight.
 */
export function useGlide(selected: string): RefObject<HTMLDivElement | null> {
  const list = useRef<HTMLDivElement>(null);
  const last = useRef<{ left: number; width: number } | null>(null);
  useLayoutEffect(() => {
    const pill = list.current?.querySelector<HTMLElement>('[data-glide]');
    const tab = pill?.parentElement;
    if (!pill || !tab) return;
    const from = last.current;
    const to = { left: tab.offsetLeft, width: tab.offsetWidth };
    last.current = to;
    if (!from || to.width === 0 || !canAnimate()) return;
    const glide = pill.animate(
      [
        {
          transform: `translateX(${String(from.left - to.left)}px)`,
          width: `${String(from.width)}px`,
        },
        { transform: 'none', width: `${String(to.width)}px` },
      ],
      { duration: 280, easing: 'cubic-bezier(0.25, 0.3, 0.2, 1)' },
    );
    // Wait until the new tab's content is drawn (see usePhaseProps).
    glide.pause();
    const cancel = afterPaint(() => {
      glide.play();
    });
    return () => {
      cancel();
      glide.cancel();
    };
  }, [selected]);
  return list;
}
