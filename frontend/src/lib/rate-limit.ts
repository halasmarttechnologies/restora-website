/**
 * A sliding-window rate limiter kept in memory: at most `limit` calls per `windowMs` for each
 * key (e.g. a visitor's IP address).
 *
 * Memory is per server instance, so this limits bursts from one visitor rather than giving an
 * exact global count. The durable limit lives in the hosting firewall (see the deployment
 * guide); this is the second line of defence in the code.
 */
export interface RateLimiterOptions {
  readonly limit: number;
  readonly windowMs: number;
  /** Most keys remembered at once; the oldest are dropped first, so memory stays bounded. */
  readonly maxKeys?: number;
}

/** Returns `true` and counts the call while `key` is under the limit, `false` once it is over. */
export type RateLimiter = (key: string, now?: number) => boolean;

export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
}: RateLimiterOptions): RateLimiter {
  const calls = new Map<string, number[]>();

  return (key, now = Date.now()) => {
    const recent = (calls.get(key) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= limit) {
      calls.set(key, recent);
      return false;
    }

    // Re-inserting moves the key to the end, so the first key is always the least recent.
    calls.delete(key);
    calls.set(key, [...recent, now]);
    if (calls.size > maxKeys) {
      const oldest = calls.keys().next().value;
      if (oldest !== undefined) calls.delete(oldest);
    }
    return true;
  };
}
