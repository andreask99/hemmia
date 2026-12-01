import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { I18nProvider } from '../i18n/index.tsx';
import { InstallHint } from '../components/InstallHint.tsx';
import { installPlatform, type InstallEnv } from './install.ts';

const PHONE: InstallEnv = {
  userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari/604.1',
  platform: 'iPhone',
  maxTouchPoints: 5,
  standalone: false,
  native: false,
  demo: false,
};

describe('installPlatform', () => {
  it('is for phones in the browser only', () => {
    expect(installPlatform(PHONE)).toBe('ios');
    expect(
      installPlatform({
        ...PHONE,
        userAgent: 'Mozilla/5.0 (Linux; Android 15) Chrome/131',
        platform: 'Linux armv8l',
      }),
    ).toBe('android');
    // iPad with a desktop user agent
    expect(
      installPlatform({
        ...PHONE,
        userAgent: 'Mozilla/5.0 (Macintosh) Safari',
        platform: 'MacIntel',
      }),
    ).toBe('ios');
    expect(
      installPlatform({
        ...PHONE,
        userAgent: 'Mozilla/5.0 (Macintosh) Safari',
        platform: 'MacIntel',
        maxTouchPoints: 0,
      }),
    ).toBeNull();
    expect(installPlatform({ ...PHONE, standalone: true })).toBeNull();
    expect(installPlatform({ ...PHONE, native: true })).toBeNull();
    expect(installPlatform({ ...PHONE, demo: true })).toBeNull();
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('InstallHint', () => {
  it('is not shown on a computer', () => {
    render(
      <I18nProvider language="en">
        <InstallHint />
      </I18nProvider>,
    );
    expect(screen.queryByText('Keep Hemmia on your home screen')).toBeNull();
  });

  it('shows the iPhone steps with the guide, and stays hidden once dismissed', () => {
    vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(PHONE.userAgent);
    const { unmount } = render(
      <I18nProvider language="de">
        <InstallHint />
      </I18nProvider>,
    );
    expect(screen.getByText('Hemmia auf den Home-Bildschirm legen')).toBeDefined();
    expect(screen.getByText(/Zum Home-Bildschirm/)).toBeDefined();
    expect(screen.getByRole('link', { name: 'So geht’s' }).getAttribute('href')).toBe(
      'https://hemmia.app/de/guides/browser/',
    );
    expect(screen.queryByRole('button', { name: 'Installieren' })).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Tipp ausblenden' }));
    expect(screen.queryByText('Hemmia auf den Home-Bildschirm legen')).toBeNull();
    expect(localStorage.getItem('hemmia.installHint')).toBe('1');
    unmount();
    render(
      <I18nProvider language="de">
        <InstallHint />
      </I18nProvider>,
    );
    expect(screen.queryByText('Hemmia auf den Home-Bildschirm legen')).toBeNull();
  });
});
