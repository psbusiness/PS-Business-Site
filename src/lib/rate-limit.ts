/**
 * Best-effort limiter kept in the memory of each server instance.
 *
 * It stops simple repeated submissions; it is not shared between instances and
 * resets when one restarts, so it does not replace a firewall rule.
 */
export function createRateLimiter({ max, windowMs }: { max: number; windowMs: number }) {
  const hits = new Map<string, number[]>();

  return function allow(key: string, now = Date.now()): boolean {
    for (const [k, times] of hits) {
      if (now - times[times.length - 1] >= windowMs) hits.delete(k);
    }
    const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
    if (recent.length >= max) return false;
    recent.push(now);
    hits.set(key, recent);
    return true;
  };
}
