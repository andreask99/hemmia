import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import { SUGGESTIONS } from '../chat/suggestions.ts';
import { json, ME, renderRoute, stubFetch } from '../test-utils.tsx';

const WRITTEN = ['Idea one from the hub', 'Idea two from the hub', 'Idea three from the hub'];
let ideas: { ideas: string[]; pending: boolean };
let calls: ReturnType<typeof stubFetch>;

const builtIn = (lang: 'en' | 'de' = 'en') =>
  screen
    .getAllByRole('button')
    .map((b) => b.textContent)
    .filter((text) => SUGGESTIONS[lang].includes(text));

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: true,
    addEventListener() {},
    removeEventListener() {},
  }));
  ideas = { ideas: [], pending: false };
  calls = stubFetch((url) => {
    if (url === '/api/me') return json(ME);
    if (url === '/api/chats') return json({ chats: [] });
    if (url === '/api/ideas') return json(ideas);
    return undefined;
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('New ideas', () => {
  it('shows three others, and a tap on one puts it in the message field', async () => {
    renderRoute('/');
    const button = await screen.findByRole('button', { name: 'New ideas' });
    const before = builtIn();
    expect(before).toHaveLength(3);
    fireEvent.click(button);
    const after = builtIn();
    expect(after).toHaveLength(3);
    expect(after.filter((text) => before.includes(text))).toEqual([]);
    fireEvent.click(screen.getByRole('button', { name: after[0] ?? '' }));
    expect(screen.getByLabelText<HTMLTextAreaElement>('Message').value).toBe(after[0]);
  });

  it('mixes in ideas the hub wrote, only after a tap, each once', async () => {
    ideas = { ideas: WRITTEN, pending: false };
    renderRoute('/');
    const button = await screen.findByRole('button', { name: 'New ideas' });
    await vi.waitFor(() => {
      expect(calls.some((c) => c.url === '/api/ideas')).toBe(true);
    });
    await new Promise((r) => setTimeout(r, 20));
    // Nothing changes under the reader's finger.
    expect(builtIn()).toHaveLength(3);
    fireEvent.click(button);
    expect(screen.getByText('Idea one from the hub')).toBeDefined();
    expect(screen.getByText('Idea two from the hub')).toBeDefined();
    expect(builtIn()).toHaveLength(1);
    fireEvent.click(button);
    expect(screen.queryByText('Idea one from the hub')).toBeNull();
    expect(screen.getByText('Idea three from the hub')).toBeDefined();
    expect(builtIn()).toHaveLength(2);
    // Nearly all shown: the hub is asked for more.
    await vi.waitFor(() => {
      const last = calls.filter((c) => c.url === '/api/ideas').at(-1);
      expect(JSON.parse(last?.init?.body as string)).toEqual({ language: 'en', more: true });
    });
  });

  it('works without a hub that writes ideas', async () => {
    calls = stubFetch((url) => (url === '/api/me' ? json(ME) : undefined));
    renderRoute('/');
    fireEvent.click(await screen.findByRole('button', { name: 'New ideas' }));
    expect(builtIn()).toHaveLength(3);
  });
});
