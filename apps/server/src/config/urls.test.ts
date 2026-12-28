import { describe, expect, it } from 'vitest';
import { pushContact } from './urls.ts';

const LOCAL = ['localhost', '127.0.0.1', '[::1]'];

describe('pushContact', () => {
  it('is the hub\u2019s own address when it has one', () => {
    const allowedHosts = [...LOCAL, 'hub.example.ts.net'];
    expect(pushContact({ allowedHosts, relayDomain: 'hemmia.app' })).toBe(
      'https://hub.example.ts.net',
    );
  });

  it('is the relay\u2019s website, never localhost, on a hub reached through Connect only', () => {
    expect(pushContact({ allowedHosts: LOCAL, relayDomain: 'hemmia.app' })).toBe(
      'https://hemmia.app',
    );
  });
});
