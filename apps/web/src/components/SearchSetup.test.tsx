import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nProvider } from '../i18n/index.tsx';
import { json, stubFetch } from '../test-utils.tsx';
import { SearchSetup } from './SearchSetup.tsx';

function renderIt() {
  render(
    <QueryClientProvider
      client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}
    >
      <I18nProvider language="en">
        <SearchSetup />
      </I18nProvider>
    </QueryClientProvider>,
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('SearchSetup', () => {
  it('says web search is on after turning it on, instead of disappearing', async () => {
    let installed = false;
    stubFetch((url, init) => {
      if (url === '/api/admin/search-setup/install' && init?.method === 'POST') {
        installed = true;
        return json({ state: 'installing' });
      }
      if (url === '/api/admin/search-setup') return json({ state: installed ? 'ready' : 'off' });
      return undefined;
    });
    renderIt();
    fireEvent.click(await screen.findByRole('button', { name: 'Turn on web search' }));
    expect(await screen.findByText(/Installing web search/)).toBeDefined();
    expect(await screen.findByText(/Web search is on/, undefined, { timeout: 4000 })).toBeDefined();
  });

  it('shows nothing when web search already worked', async () => {
    const calls = stubFetch((url) =>
      url === '/api/admin/search-setup' ? json({ state: 'ready' }) : undefined,
    );
    renderIt();
    await vi.waitFor(() => {
      expect(calls.some((c) => c.url === '/api/admin/search-setup')).toBe(true);
    });
    expect(screen.queryByText(/Web search/)).toBeNull();
  });
});
