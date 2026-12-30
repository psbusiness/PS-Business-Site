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

/**
 * Who counts as one visitor. An IPv6 connection owns a whole /64 network, so counting
 * single addresses would let one person send without limit by changing address.
 */
export function visitorKey(ip: string) {
  const v4 = /(\d+\.){3}\d+$/.exec(ip);
  if (v4) return v4[0];
  const [head, tail] = ip.toLowerCase().split("::");
  const start = head.split(":").filter(Boolean);
  const end = tail?.split(":").filter(Boolean) ?? [];
  const zeros = Array<string>(Math.max(0, 8 - start.length - end.length)).fill("0");
  return [...start, ...zeros, ...end]
    .slice(0, 4)
    .map((part) => part.replace(/^0+(?=.)/, ""))
    .join(":");
}
