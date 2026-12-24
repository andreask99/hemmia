import { createEvent, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { installHaptics } from './haptics.ts';
import { Backdrop, Motion } from './motion.tsx';

const vibrate = vi.fn();
let wide = false;

beforeEach(() => {
  wide = false;
  vibrate.mockClear();
  installHaptics(vibrate);
  vi.stubGlobal('matchMedia', (q: string) => ({
    matches: q.includes('40rem') ? wide : q.includes('reduced-motion'),
  }));
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(300);
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(600);
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function setup(move: 'drawer' | 'sheet') {
  const onAway = vi.fn();
  render(
    <div>
      <Backdrop label="Close" onClose={() => undefined} />
      <Motion move={move} data-testid="panel" onSwipeAway={onAway}>
        <div data-testid="inside">content</div>
      </Motion>
    </div>,
  );
  return { onAway, panel: screen.getByTestId('panel'), inside: screen.getByTestId('inside') };
}

/** Moves a finger through the points, `ms` apart; returns whether each move was claimed. */
function swipe(el: HTMLElement, points: [number, number][], ms: number): boolean[] {
  let at = 1000;
  const claimed: boolean[] = [];
  const send = (type: 'touchStart' | 'touchMove' | 'touchEnd', [x, y]: [number, number]) => {
    const touches = type === 'touchEnd' ? [] : [{ clientX: x, clientY: y }];
    const e = createEvent[type](el, { touches });
    Object.defineProperty(e, 'timeStamp', { value: at });
    fireEvent(el, e);
    if (type === 'touchMove') claimed.push(e.defaultPrevented);
    at += ms;
  };
  const [first, ...rest] = points;
  if (!first) return claimed;
  send('touchStart', first);
  for (const p of rest) send('touchMove', p);
  at -= ms - 10;
  send('touchEnd', points.at(-1) ?? first);
  return claimed;
}

describe('useSwipeAway', () => {
  it('closes a drawer that was pushed far to the left, with one vibration', () => {
    const { onAway, panel, inside } = setup('drawer');
    swipe(inside, [[250, 300], [200, 302], [120, 305]], 300); // prettier-ignore
    expect(onAway).toHaveBeenCalledOnce();
    expect(vibrate).toHaveBeenCalledOnce();
    // It stays where the finger left it: the closing animation goes on from there.
    expect(panel.style.transform).toBe('translateX(-130px)');
  });

  it('closes on a short, quick flick and moves back after a short, slow one', () => {
    const { onAway, panel, inside } = setup('drawer');
    swipe(inside, [[250, 300], [230, 300], [210, 300]], 300); // prettier-ignore
    expect(onAway).not.toHaveBeenCalled();
    expect(panel.style.transform).toBe('');
    swipe(inside, [[250, 300], [230, 300], [210, 300]], 16); // prettier-ignore
    expect(onAway).toHaveBeenCalledOnce();
  });

  it('leaves scrolling and the other direction alone', () => {
    const { onAway, inside } = setup('drawer');
    expect(swipe(inside, [[100, 300], [98, 250], [20, 100]], 16)).toEqual([false, false]); // prettier-ignore
    expect(swipe(inside, [[100, 300], [200, 300]], 16)).toEqual([false]); // prettier-ignore
    expect(onAway).not.toHaveBeenCalled();
  });

  it('closes a sheet downwards, but only when its content is at the top', () => {
    const { onAway, panel, inside } = setup('sheet');
    panel.scrollTop = 40;
    swipe(inside, [[100, 200], [100, 400], [100, 600]], 100); // prettier-ignore
    expect(onAway).not.toHaveBeenCalled();
    panel.scrollTop = 0;
    swipe(inside, [[100, 200], [100, 400], [100, 600]], 100); // prettier-ignore
    expect(onAway).toHaveBeenCalledOnce();
  });

  it('does nothing on a wide screen, where the sheet is a dialog', () => {
    wide = true;
    const { onAway, inside } = setup('sheet');
    swipe(inside, [[100, 200], [100, 400], [100, 600]], 100); // prettier-ignore
    expect(onAway).not.toHaveBeenCalled();
  });
});

describe('installHaptics', () => {
  it('vibrates for switches and marked buttons, not for others or disabled ones', () => {
    render(
      <>
        <label>
          Notify
          <input type="checkbox" role="switch" />
        </label>
        <button data-haptic>Send</button>
        <button data-haptic disabled>
          Wait
        </button>
        <button>Back</button>
      </>,
    );
    fireEvent.click(screen.getByText('Notify'));
    expect(vibrate).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText('Send'));
    expect(vibrate).toHaveBeenCalledTimes(2);
    fireEvent.click(screen.getByText('Wait'));
    fireEvent.click(screen.getByText('Back'));
    expect(vibrate).toHaveBeenCalledTimes(2);
  });
});
