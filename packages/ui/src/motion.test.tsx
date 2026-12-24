import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Backdrop, Motion, Presence } from './motion.tsx';

function sheet(open: boolean, text = 'content') {
  return (
    <Presence open={open}>
      <Backdrop label="Close" onClose={() => undefined} />
      <Motion move="sheet" data-testid="sheet">
        {text}
      </Motion>
    </Presence>
  );
}

function reduceMotion(reduced: boolean) {
  vi.stubGlobal('matchMedia', () => ({ matches: reduced }));
}

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Presence', () => {
  it('keeps closing content, untouchable, until it has moved out', () => {
    reduceMotion(false);
    const { rerender } = render(sheet(true));
    expect(screen.getByTestId('sheet').hasAttribute('data-closing')).toBe(false);
    rerender(sheet(false));
    expect(screen.getByTestId('sheet').hasAttribute('data-closing')).toBe(true);
    expect(screen.getByTestId('sheet').hasAttribute('inert')).toBe(true);
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(screen.queryByTestId('sheet')).toBeNull();
  });

  it('waits until it has been drawn before it moves in', () => {
    reduceMotion(false);
    render(sheet(true));
    expect(screen.getByTestId('sheet').hasAttribute('data-entering')).toBe(true);
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(screen.getByTestId('sheet').hasAttribute('data-entering')).toBe(false);
  });

  it('stays when it is opened again while closing', () => {
    reduceMotion(false);
    const { rerender } = render(sheet(true));
    rerender(sheet(false));
    act(() => {
      vi.advanceTimersByTime(100);
    });
    rerender(sheet(true));
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(screen.getByTestId('sheet').hasAttribute('data-closing')).toBe(false);
  });

  it('closes at once with reduced motion', () => {
    reduceMotion(true);
    const { rerender } = render(sheet(true));
    rerender(sheet(false));
    expect(screen.queryByTestId('sheet')).toBeNull();
  });

  it('shows nothing before it is opened', () => {
    reduceMotion(false);
    render(sheet(false));
    expect(screen.queryByTestId('sheet')).toBeNull();
  });
});
