/**
 * Certificate orders of hubs that deleted themselves, remembered for a week so that deleting
 * and registering again doesn't reset the certificate limits (security review 2026-12-28).
 * In memory only, like the registration limiter: the privacy policy promises that a hub's
 * shortened network address is deleted with the hub. Owned by Claude.
 */
const WEEK = 7 * 24 * 60 * 60_000;

export interface DeletedHub {
  hubId: string;
  /** The /24 or /48 it registered from. */
  network: string;
  /** When it registered (ms). */
  registeredAt: number;
  /** When it ordered certificates (ms). */
  orders: number[];
}

export function createDeletedOrders(o: { now?: () => number } = {}) {
  const now = o.now ?? Date.now;
  let hubs: DeletedHub[] = [];
  const recent = (): DeletedHub[] => {
    const since = now() - WEEK;
    hubs = hubs.filter((h) => h.orders.some((t) => t > since));
    return hubs;
  };
  return {
    add(hub: DeletedHub): void {
      recent();
      if (hub.orders.length > 0) hubs.push(hub);
    },
    /** Orders since `since`, of one hub id or of all. */
    count(since: number, hubId?: string): number {
      return recent()
        .filter((h) => hubId === undefined || h.hubId === hubId)
        .reduce((n, h) => n + h.orders.filter((t) => t > since).length, 0);
    },
    /** Ids of hubs that were new and ordered since `since`, from one network or from all. */
    newHubs(since: number, network?: string): string[] {
      return recent()
        .filter((h) => h.registeredAt > since && (network === undefined || h.network === network))
        .filter((h) => h.orders.some((t) => t > since))
        .map((h) => h.hubId);
    },
  };
}
export type DeletedOrders = ReturnType<typeof createDeletedOrders>;
