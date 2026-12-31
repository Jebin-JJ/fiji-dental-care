/**
 * Fixed-window rate limiter kept in memory.
 *
 * On Vercel each warm function instance keeps its own counts, so this is a
 * best-effort brake on bursts and scripted abuse rather than a global quota.
 * For a hard limit across instances, back it with a shared store (e.g. Upstash Redis).
 */
type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export function rateLimit(key: string, limit: number, windowMs: number): { ok: boolean; retryAfterSec: number } {
  const now = Date.now();

  // Opportunistic cleanup so the map can't grow without bound.
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  }

  const bucket = buckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, retryAfterSec: 0 };
  }
  bucket.count += 1;
  if (bucket.count > limit) {
    return { ok: false, retryAfterSec: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfterSec: 0 };
}

/**
 * Client IP for rate limiting.
 *
 * Uses the LAST x-forwarded-for entry, the one added by the proxy closest to
 * this server. Earlier entries are whatever the client sent and can be faked:
 * taking the first entry let anyone skip the login lockout by sending a new
 * fake IP with every attempt.
 * - Vercel replaces the header with the real client IP, so it holds one entry.
 * - nginx/Caddy (proxy_add_x_forwarded_for) append the real client IP last.
 * - Behind two proxies (e.g. Cloudflare -> nginx) the last entry is the outer
 *   proxy, so visitors share a bucket; configure nginx's real_ip module there.
 * Next.js only fills this header in when it is missing, so `next start` facing
 * the internet directly cannot be protected this way. It also has no HTTPS,
 * which the Secure admin cookie requires, so it must sit behind a proxy anyway.
 */
export function clientIp(request: Request): string {
  const fwd = request.headers.get('x-forwarded-for');
  if (fwd) {
    const hops = fwd.split(',').map((s) => s.trim()).filter(Boolean);
    if (hops.length) return hops[hops.length - 1];
  }
  return request.headers.get('x-real-ip') || 'unknown';
}
