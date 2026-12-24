import { useEffect, useEffectEvent, type RefObject } from 'react';
import { haptic } from './haptics.ts';

/** Moves shorter than this don't show a direction yet (iOS itself waits about 10 px). */
const DECIDE_PX = 3;
/** Let go beyond this share of the size, or faster than this (px/ms): it closes. */
const FAR = 0.35;
const FAST = 0.5;
/** The speed is measured over the last moves within this time (ms). */
const RECENT_MS = 100;

/** Something under the finger, inside `root`, can still scroll up: the swipe belongs to it. */
function scrolledDown(target: EventTarget | null, root: HTMLElement): boolean {
  for (let e = target instanceof Element ? target : null; e; e = e.parentElement) {
    if (e.scrollTop > 0) return true;
    if (e === root) break;
  }
  return false;
}

/**
 * Lets a finger push the element away (the side menu to the left, a sheet down): it follows
 * the finger, and `onAway` runs when it was pushed far or fast enough; otherwise it moves back.
 * The closing animation in theme.css then continues from where the finger left it.
 */
export function useSwipeAway(
  ref: RefObject<HTMLElement | null>,
  to: 'left' | 'down',
  onAway: (() => void) | undefined,
): void {
  const away = useEffectEvent(() => onAway?.());
  const enabled = onAway !== undefined;
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const dimmed = el.parentElement?.querySelector<HTMLElement>('.hm-backdrop') ?? null;
    const size = () => (to === 'left' ? el.offsetWidth : el.offsetHeight) || 1;
    const shift = (px: number) =>
      to === 'left' ? `translateX(${String(-px)}px)` : `translateY(${String(px)}px)`;
    let from: { x: number; y: number } | null = null;
    let dragging = false;
    let moves: { d: number; at: number }[] = [];

    const place = (px: number) => {
      el.style.transform = shift(px);
      if (dimmed) dimmed.style.opacity = String(Math.max(0, 1 - px / size()));
    };
    const start = (e: TouchEvent) => {
      const touch = e.touches[0];
      from = null;
      if (dragging) back(); // a second finger
      if (!touch || e.touches.length !== 1) return;
      // On wide screens a sheet is a dialog in the middle (theme.css).
      if (to === 'down' && window.matchMedia('(min-width: 40rem)').matches) return;
      if (e.target instanceof Element && e.target.closest('input[type="range"]')) return;
      from = { x: touch.clientX, y: touch.clientY };
      moves = [{ d: 0, at: e.timeStamp }];
    };
    const move = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!from || !touch) return;
      const dx = touch.clientX - from.x;
      const dy = touch.clientY - from.y;
      const d = to === 'left' ? -dx : dy;
      if (!dragging) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < DECIDE_PX) return;
        const across = Math.abs(to === 'left' ? dy : dx);
        if (d <= across || !e.cancelable || (to === 'down' && scrolledDown(e.target, el))) {
          from = null; // scrolling, or another direction
          return;
        }
        dragging = true;
      }
      e.preventDefault(); // no scrolling, and no click when the finger lifts
      moves = [...moves.filter((m) => e.timeStamp - m.at <= RECENT_MS), { d, at: e.timeStamp }];
      place(Math.max(0, d));
    };
    const back = () => {
      dragging = false;
      const options = { duration: 240, easing: 'cubic-bezier(0.25, 0.3, 0.2, 1)' };
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.animate([{ transform: el.style.transform }, { transform: 'none' }], options);
        dimmed?.animate([{ opacity: dimmed.style.opacity }, { opacity: 1 }], options);
      }
      clearSwipe(el);
    };
    const end = (e: TouchEvent) => {
      from = null;
      if (!dragging) return;
      const d = moves.at(-1)?.d ?? 0;
      // Up to now, so a finger that rests before it lifts isn't a flick.
      const recent = moves.find((m) => e.timeStamp - m.at <= RECENT_MS);
      const speed = recent ? (d - recent.d) / Math.max(1, e.timeStamp - recent.at) : 0;
      if (e.type === 'touchcancel' || d <= 0 || !(d > size() * FAR || speed > FAST)) {
        back();
        return;
      }
      dragging = false;
      el.dataset['swiped'] = '';
      haptic();
      away();
    };

    el.addEventListener('touchstart', start, { passive: true });
    el.addEventListener('touchmove', move, { passive: false });
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
    return () => {
      el.removeEventListener('touchstart', start);
      el.removeEventListener('touchmove', move);
      el.removeEventListener('touchend', end);
      el.removeEventListener('touchcancel', end);
    };
  }, [ref, to, enabled]);
}

/** Puts a swiped element back in place (it was opened again while it was closing). */
export function clearSwipe(el: HTMLElement): void {
  el.style.transform = '';
  delete el.dataset['swiped'];
  const dimmed = el.parentElement?.querySelector<HTMLElement>('.hm-backdrop');
  if (dimmed) dimmed.style.opacity = '';
}
