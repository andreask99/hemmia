/**
 * The shopping list's rewards: each ticked item hops from its row into a basket at the bottom of
 * the screen, and when the list is finished the ghost flies in, takes the basket and gives a
 * thumbs up. Unlike the planner's confetti (celebrate.ts) nothing bursts.
 *
 * Plain DOM above the page (the row itself moves on), never in the way of taps, and hidden from
 * screen readers: the page already announces ticks and the finished list. Styles use the CSSOM
 * and the Web Animations API, both allowed by the CSP. With "reduce motion" nothing flies: the
 * basket's count changes and the ghost fades in and out.
 */
import type { Aisle } from '@hemmia/shared';
import { reducedMotion } from './celebrate.ts';

const GREEN = '#1f4d3f';
const INK = '#17231f';
const CREAM = '#fffdf8';
const LINE = `stroke="${GREEN}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;

/** One drawing per aisle, on a 32 × 32 field. */
const AISLE_ART: Record<Aisle, string> = {
  produce:
    `<path d="M16 12q-6-3-5-9 5 2 5 9 0-7 5-9 1 6-5 9z" fill="#6f9e5f" ${LINE}/>` +
    `<path d="M9.5 13.5q6.5-4 13 0-1 9.5-6.5 16-5.5-6.5-6.5-16z" fill="#e8894a" ${LINE}/>` +
    `<path d="M11 18h4M21 21h-3.5" fill="none" ${LINE}/>`,
  meat:
    `<path d="M19 19l6 6" stroke="${GREEN}" stroke-width="5.6" stroke-linecap="round"/>` +
    `<path d="M19 19l6 6" stroke="${CREAM}" stroke-width="2.8" stroke-linecap="round"/>` +
    `<circle cx="27" cy="24.5" r="2.3" fill="${CREAM}" ${LINE}/>` +
    `<circle cx="24.5" cy="27" r="2.3" fill="${CREAM}" ${LINE}/>` +
    `<path d="M21 21q-6 5-12.5.5t-3-12 12-3.5 5.5 11q-.5 2.5-2 4z" fill="#c9764f" ${LINE}/>` +
    `<path d="M9 12q1-3 4-3.5" fill="none" stroke="${CREAM}" stroke-width="1.8" stroke-linecap="round"/>`,
  dairy:
    `<path d="M3.5 18L21 7q7 2.5 7.5 11z" fill="#f6da84" ${LINE}/>` +
    `<path d="M3.5 18h25v8h-25z" fill="#ecc04f" ${LINE}/>` +
    `<circle cx="10" cy="22" r="1.8" fill="#c9982f"/><circle cx="20" cy="23" r="2.2" fill="#c9982f"/>` +
    `<circle cx="21" cy="13.5" r="1.7" fill="#d9ab3c"/>`,
  bakery:
    `<path d="M4 14q0-7 12-7t12 7q0 3-2.5 3.5V25h-19v-7.5Q4 17 4 14z" fill="#d79a56" ${LINE}/>` +
    `<path d="M11 11l2 4M16 10.5l2 4M21 11l2 4" fill="none" stroke="${CREAM}" stroke-width="1.8" stroke-linecap="round"/>`,
  pantry:
    `<path d="M9 10h14q2 2 2 5v10q0 3-3 3H10q-3 0-3-3V15q0-3 2-5z" fill="#c9574a" ${LINE}/>` +
    `<path d="M9 5h14v5H9z" fill="#d9a441" ${LINE}/>` +
    `<path d="M7 16.5h18v6.5H7z" fill="${CREAM}" ${LINE}/>`,
  frozen:
    `<path d="M14 22h4v6.5q-2 1.5-4 0z" fill="#d9b27c" ${LINE}/>` +
    `<path d="M8.5 11q0-8 7.5-8t7.5 8v11.5h-15z" fill="#8fc3dc" ${LINE}/>` +
    `<path d="M13 10v8M19 10v8" fill="none" stroke="${CREAM}" stroke-width="1.8" stroke-linecap="round"/>`,
  drinks:
    `<path d="M13 6h6v5q4.5 3 4.5 7.5V26q0 3-3 3h-9q-3 0-3-3v-7.5Q8.5 14 13 11z" fill="#8dbf98" ${LINE}/>` +
    `<path d="M12.5 3h7v3.5h-7z" fill="#d9a441" ${LINE}/>` +
    `<path d="M8.5 18.5h15V24h-15z" fill="${CREAM}" ${LINE}/>`,
  household:
    `<path d="M5 9v15q0 4 11 4t11-4V9z" fill="${CREAM}" ${LINE}/>` +
    `<ellipse cx="16" cy="9" rx="11" ry="4.8" fill="${CREAM}" ${LINE}/>` +
    `<ellipse cx="16" cy="9" rx="4" ry="1.8" fill="#d9b27c" ${LINE}/>` +
    `<path d="M10 18v3M16 19v3M22 18v3" fill="none" stroke="#c9d8d0" stroke-width="1.8" stroke-linecap="round"/>`,
  other:
    `<path d="M11.5 12V9q0-5 4.5-5t4.5 5v3" fill="none" ${LINE}/>` +
    `<path d="M6 11h20l1.5 17h-23z" fill="#e3b98a" ${LINE}/>` +
    `<path d="M16 23.5q-4.5-3-4-5.3 1.8-2.5 4 0 2.2-2.5 4 0 .5 2.3-4 5.3z" fill="#c9574a"/>`,
};

/** The basket's back (handle and rim) and front; the items stand between the two. */
const BASKET_BACK =
  `<svg viewBox="0 0 88 72"><path d="M18 38Q20 5 44 5t26 33" fill="none" stroke="${GREEN}" stroke-width="7.5"/>` +
  `<path d="M18 38Q20 5 44 5t26 33" fill="none" stroke="#d9a441" stroke-width="4"/></svg>`;
const BASKET_FRONT =
  `<svg viewBox="0 0 88 72"><path d="M9 40h70l-7 25q-1 4-5 4H21q-4 0-5-4z" fill="#d9a441" stroke="${GREEN}" stroke-width="2.2" stroke-linejoin="round"/>` +
  `<path d="M14 51h60M17 60h54M27 43l3 25M44 43v25M61 43l-3 25" fill="none" stroke="#a97a26" stroke-width="1.8" stroke-linecap="round"/>` +
  `<rect x="5" y="36" width="78" height="8" rx="4" fill="#e9bd62" stroke="${GREEN}" stroke-width="2.2"/></svg>`;

const GHOST_BODY = 'M20 55V34a16 16 0 0 1 32 0v21l-5.33-4-5.34 4-5.33-4-5.33 4-5.34-4z';
/** The app's ghost with a winking eye and a thumbs up, both shown by a class on the element. */
const GHOST =
  `<svg viewBox="12 8 60 52"><path d="${GHOST_BODY}" fill="${CREAM}" stroke="${GREEN}" stroke-width="1.6" stroke-linejoin="round"/>` +
  `<circle cx="30" cy="34" r="2.6" fill="${INK}"/>` +
  `<circle class="kc-eye" cx="42" cy="34" r="2.6" fill="${INK}"/>` +
  `<path class="kc-wink" d="M39 34.8q3-3 6 0" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>` +
  `<path d="M32 39.5q4 4 8 0" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>` +
  `<circle cx="26" cy="39" r="2" fill="#e9b7a3"/><circle cx="46" cy="39" r="2" fill="#e9b7a3"/>` +
  `<g class="kc-thumb" fill="${CREAM}" stroke="${GREEN}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">` +
  `<path d="M50 45q5 0 7-5" fill="none" stroke-width="6.4"/><path d="M50 45q5 0 7-5" fill="none" stroke="${CREAM}" stroke-width="3.4"/>` +
  `<path d="M54.5 30.5q3.2-2.6 3.4-9.5 0-2.5 2.3-2.5 2.8 0 2.8 3.5 0 3-1 6h5.2q2.6 0 2.2 2.6l-1.4 7.8q-.5 2.6-3.2 2.6h-7.8q-2.5 0-2.5-2.5z"/>` +
  `<path d="M63.5 32.2h4.5M63 36.2h4.3" fill="none"/></g></svg>`;
const ECHO = `<svg viewBox="12 8 60 52"><path d="${GHOST_BODY}" fill="${CREAM}" stroke="${GREEN}" stroke-width="1.6"/></svg>`;

const HOP_MS = 620;
/** How long the basket waits for the next tick. */
const BASKET_STAYS_MS = 2200;
/** The items that stick out of the basket. */
const SHOWN = 4;

const FLY_MS = 1250;
const LIFT_MS = 450;
const HOLD_MS = 1400;
const LEAVE_MS = 450;
const GHOST_MS = FLY_MS + LIFT_MS + HOLD_MS + LEAVE_MS;
/** The ghost's size in pixels (index.css) and where the basket hangs under it. */
const GHOST_W = 138;
const GHOST_H = 120;
const BASKET_W = 88;
const BASKET_H = 72;
const HELD_X = 11;
const HELD_Y = 82;

interface Basket {
  layer: HTMLElement;
  /** The basket with its count; `body` is the drawing without the count. */
  el: HTMLElement;
  body: HTMLElement;
  items: HTMLElement;
  count: HTMLElement;
}
let basket: Basket | null = null;
let ghostLayer: HTMLElement | null = null;
let hideTimer: ReturnType<typeof setTimeout> | undefined;
/** When the last hop lands, and what the basket holds then. */
let landsAt = 0;
let contents: readonly Aisle[] = [];

function div(className: string, html = ''): HTMLElement {
  const el = document.createElement('div');
  el.className = className;
  // Only the constant drawings above, never text from the list.
  if (html) el.innerHTML = html;
  return el;
}

function newLayer(): HTMLElement {
  const layer = div('kc-celebration');
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);
  return layer;
}

/** Runs later unless the layer (the page, a test's DOM) is gone by then. */
function later(layer: HTMLElement, ms: number, run: () => void) {
  setTimeout(() => {
    if (typeof window !== 'undefined' && layer.isConnected) run();
  }, ms);
}

/** Web animation where there is one (not in jsdom). */
function play(el: HTMLElement, frames: Keyframe[], options: KeyframeAnimationOptions) {
  if (typeof el.animate === 'function') el.animate(frames, { fill: 'both', ...options });
}

function fill(items: HTMLElement, aisles: readonly Aisle[]) {
  items.replaceChildren(
    ...aisles
      .slice(-SHOWN)
      .map((a) => div('kc-basket-item', `<svg viewBox="0 0 32 32">${AISLE_ART[a]}</svg>`)),
  );
}

function basketBody(aisles: readonly Aisle[]): { body: HTMLElement; items: HTMLElement } {
  const body = div('kc-basket-body');
  const items = div('kc-basket-items');
  fill(items, aisles);
  body.append(div('kc-basket-part', BASKET_BACK), items, div('kc-basket-part', BASKET_FRONT));
  return { body, items };
}

function showBasket(aisles: readonly Aisle[]): Basket {
  if (basket?.layer.isConnected) {
    basket.el.classList.remove('kc-leaving');
    return basket;
  }
  const layer = newLayer();
  const el = div('kc-basket');
  const { body, items } = basketBody(aisles);
  const count = div('kc-basket-count');
  el.append(body, count);
  layer.append(el);
  basket = { layer, el, body, items, count };
  return basket;
}

function removeBasket() {
  clearTimeout(hideTimer);
  basket?.layer.remove();
  basket = null;
}

function hideBasketAfter(ms: number) {
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    basket?.el.classList.add('kc-leaving');
    hideTimer = setTimeout(removeBasket, 300);
  }, ms);
}

/** Takes everything away at once (an item was unticked, the finished list was undone). */
export function clearBasket() {
  removeBasket();
  ghostLayer?.remove();
  ghostLayer = null;
  landsAt = 0;
}

export interface DropOptions {
  /** The ticked checkbox, where the hop starts. */
  from: Element;
  /** Aisles of everything ticked off, this item last. */
  aisles: readonly Aisle[];
  /** Shown under the basket, e.g. "7 of 12". */
  count: string;
}

/** One item ticked off: it hops into the basket. */
export function dropInBasket({ from, aisles, count }: DropOptions) {
  const aisle = aisles.at(-1);
  if (!aisle) return;
  const b = showBasket(aisles.slice(0, -1));
  contents = aisles;
  const land = () => {
    fill(b.items, aisles);
    b.count.textContent = count;
  };
  hideBasketAfter(HOP_MS + BASKET_STAYS_MS);
  if (reducedMotion()) {
    landsAt = Date.now();
    land();
    return;
  }
  landsAt = Date.now() + HOP_MS;
  if (!b.count.textContent) b.count.textContent = count;

  const start = from.getBoundingClientRect();
  const x0 = start.left + start.width / 2;
  const y0 = start.top + start.height / 2;
  // The basket's place on the screen, not its rectangle: it may still be sliding in.
  const x1 = window.innerWidth / 2;
  const y1 = window.innerHeight - 84;
  const rise = 70 + Math.abs(y1 - y0) * 0.12;
  const item = div('kc-hop', `<svg viewBox="0 0 32 32">${AISLE_ART[aisle]}</svg>`);
  b.layer.append(item);
  const steps = 16;
  const frames: Keyframe[] = [];
  for (let i = 0; i <= steps; i++) {
    const p = i / steps;
    const x = x0 + (x1 - x0) * p;
    const y = y0 + (y1 - y0) * p * p - rise * 4 * p * (1 - p);
    const scale = p < 0.3 ? 0.4 + p * 3 : 1.3 - (p - 0.3) * 0.7;
    frames.push({
      transform: `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${p * 200 - 20}deg) scale(${scale})`,
    });
  }
  play(item, frames, { duration: HOP_MS, easing: 'linear' });
  later(b.layer, HOP_MS, () => {
    item.remove();
    land();
    play(
      b.body,
      [
        { transform: 'none' },
        { transform: 'translateY(5px) scale(1.08, 0.9)', offset: 0.25 },
        { transform: 'rotate(-5deg) scale(0.97, 1.05)', offset: 0.5 },
        { transform: 'rotate(4deg)', offset: 0.75 },
        { transform: 'none' },
      ],
      { duration: 380, easing: 'ease-out' },
    );
  });
}

interface Stop {
  x: number;
  y: number;
}

/** A smooth curve through the stops (Catmull-Rom), as evenly timed points. */
function curve(stops: readonly Stop[], perLeg: number): Stop[] {
  const at = (i: number): Stop =>
    stops[Math.min(Math.max(i, 0), stops.length - 1)] ?? { x: 0, y: 0 };
  const mix = (a: number, b: number, c: number, d: number, p: number) =>
    0.5 *
    (2 * b +
      (c - a) * p +
      (2 * a - 5 * b + 4 * c - d) * p * p +
      (3 * b - a - 3 * c + d) * p * p * p);
  const points: Stop[] = [];
  for (let leg = 0; leg < stops.length - 1; leg++) {
    const [a, b, c, d] = [at(leg - 1), at(leg), at(leg + 1), at(leg + 2)];
    for (let i = 0; i < perLeg; i++) {
      const p = i / perLeg;
      points.push({ x: mix(a.x, b.x, c.x, d.x, p), y: mix(a.y, b.y, c.y, d.y, p) });
    }
  }
  points.push(at(stops.length - 1));
  return points;
}

/** The whole flight: in from the left, a loop, to the basket, up to the middle, off the top. */
function flight(w: number, h: number): Keyframe[] {
  const place = (x: number, y: number, tilt = 0, scale = 1) =>
    `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${scale})`;
  // Top left corner of the ghost when the basket it holds covers the one on the screen.
  const pick = {
    x: w / 2 - BASKET_W / 2 - HELD_X,
    y: h - BASKET_BOTTOM - BASKET_H - HELD_Y,
  };
  const reach = Math.min(w * 0.36, 320);
  const mid = w / 2 - GHOST_W / 2;
  const path = curve(
    [
      { x: -GHOST_W - 20, y: h * 0.5 },
      { x: mid, y: h * 0.42 },
      { x: mid + reach, y: h * 0.24 },
      { x: mid, y: h * 0.08 },
      { x: mid - reach, y: h * 0.26 },
      { x: mid - reach * 0.5, y: h * 0.52 },
      pick,
    ],
    6,
  );
  const frames: Keyframe[] = path.map((p, i) => {
    const next = path[i + 1];
    const dx = next ? next.x - p.x : 0;
    const tilt = Math.max(-22, Math.min(22, dx * 0.5));
    return {
      transform: place(p.x, p.y, tilt),
      offset: ((i / (path.length - 1)) * FLY_MS) / GHOST_MS,
    };
  });
  const scale = Math.min(1.7, (w * 0.8) / GHOST_W);
  const middle = h * 0.4 - GHOST_H / 2;
  const lifted = FLY_MS + LIFT_MS;
  frames.push(
    { transform: place(mid, middle - 14, 0, scale * 1.06), offset: (lifted - 90) / GHOST_MS },
    { transform: place(mid, middle, 0, scale), offset: lifted / GHOST_MS },
    { transform: place(mid, middle - 8, 2, scale), offset: (lifted + HOLD_MS * 0.5) / GHOST_MS },
    { transform: place(mid, middle, 0, scale), offset: (lifted + HOLD_MS) / GHOST_MS },
    { transform: place(mid + 30, -GHOST_H * 2.6, 10, 1.1), offset: 1 },
  );
  return frames;
}

/** Distance of the basket's drawing from the bottom of the screen, without the safe area. */
const BASKET_BOTTOM = 46;

/** The list is finished: the ghost comes for the basket once the last item is in it. */
export function finishBasket(text: string) {
  const full = contents;
  ghostLayer?.remove();
  const layer = newLayer();
  ghostLayer = layer;
  const ghost = div('kc-ghost', GHOST);
  const held = basketBody(full).body;
  held.classList.add('kc-held');
  ghost.append(held);
  const cheer = div('kc-ghost-cheer');
  cheer.textContent = text;
  const end = () => {
    layer.remove();
    if (ghostLayer === layer) ghostLayer = null;
  };

  if (reducedMotion()) {
    removeBasket();
    ghost.classList.add('kc-still', 'kc-carrying', 'kc-thumbs-up');
    cheer.classList.add('kc-still');
    layer.append(ghost, cheer);
    later(layer, 2600, end);
    return;
  }

  // A slow answer from the hub: the basket may be on its way out or gone already.
  const b = showBasket(full);
  hideBasketAfter(GHOST_MS);
  later(layer, Math.max(0, landsAt - Date.now()) + 150, () => {
    const inset = window.innerHeight - b.body.getBoundingClientRect().bottom - BASKET_BOTTOM;
    const frames = flight(window.innerWidth, window.innerHeight - Math.max(0, inset));
    for (const [i, opacity] of [0.14, 0.24, 0.36].entries()) {
      const echo = div('kc-ghost', ECHO);
      echo.style.setProperty('opacity', String(opacity));
      layer.append(echo);
      play(echo, frames, { duration: GHOST_MS, delay: (3 - i) * 55 });
    }
    layer.append(ghost);
    play(ghost, frames, { duration: GHOST_MS });
    later(layer, FLY_MS, () => {
      removeBasket();
      ghost.classList.add('kc-carrying');
    });
    later(layer, FLY_MS + LIFT_MS - 80, () => {
      ghost.classList.add('kc-thumbs-up');
      layer.append(cheer);
    });
    later(layer, GHOST_MS + 200, end);
  });
}
