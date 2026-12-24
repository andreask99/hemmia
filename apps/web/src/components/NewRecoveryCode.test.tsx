import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { I18nProvider } from '../i18n/index.tsx';
import { json, stubFetch } from '../test-utils.tsx';
import { NewRecoveryCode } from './NewRecoveryCode.tsx';

const CODE = '7K3QX-M9DPA-00000-11111-22222';

function show() {
  const calls = stubFetch((url, init) => {
    if (url !== '/api/auth/recovery-code') return json({}, 404);
    const { password } = JSON.parse(init?.body as string) as { password: string };
    return password === 'right one'
      ? json({ recoveryCode: CODE })
      : json({ error: { code: 'invalid_credentials' } }, 401);
  });
  render(
    <QueryClientProvider client={new QueryClient()}>
      <I18nProvider language="en">
        <NewRecoveryCode />
      </I18nProvider>
    </QueryClientProvider>,
  );
  return calls;
}

function submit(password: string) {
  fireEvent.change(screen.getByLabelText('Your passphrase for the new code'), {
    target: { value: password },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Create a new recovery code' }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('NewRecoveryCode', () => {
  it('shows an error and no code for a wrong passphrase', async () => {
    show();
    submit('wrong');
    expect(await screen.findByRole('alert')).toBeTruthy();
    expect(screen.queryByTestId('recovery-code')).toBeNull();
  });

  it('shows the new code until it is confirmed as written down', async () => {
    show();
    submit('right one');
    expect((await screen.findByTestId('recovery-code')).textContent).toBe(CODE);
    const next = screen.getByRole('button', { name: 'Continue' });
    expect(next.hasAttribute('disabled')).toBe(true);
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(next);
    expect((await screen.findByRole('status')).textContent).toContain(
      'Only your new recovery code',
    );
    expect(screen.queryByTestId('recovery-code')).toBeNull();
  });
});
