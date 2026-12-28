const LOCAL = new Set(['localhost', '127.0.0.1', '[::1]']);

/** The first configured public hostname (e.g. a tailnet name), or null. */
export function publicHost(allowedHosts: readonly string[]): string | null {
  return allowedHosts.find((h) => !LOCAL.has(h)) ?? null;
}

/** The hub's own configured URL, or the dev server if none is set (Connect has its own links). */
export function publicBaseUrl(allowedHosts: readonly string[]): string {
  const host = allowedHosts.find((h) => !LOCAL.has(h));
  return host ? `https://${host}` : 'http://localhost:5173';
}

/**
 * The contact address push services get with each notification (VAPID `sub`). Apple refuses
 * localhost, so a hub without its own hostname (reached through Connect only) names the relay's
 * website. Not the hub's Connect address: push services don't need to know it.
 */
export function pushContact(config: {
  allowedHosts: readonly string[];
  relayDomain: string | null;
}): string {
  if (publicHost(config.allowedHosts) === null && config.relayDomain !== null) {
    return `https://${config.relayDomain}`;
  }
  return publicBaseUrl(config.allowedHosts);
}
