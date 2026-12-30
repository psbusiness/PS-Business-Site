/** Headers that do not depend on the page; also applied to static files in vite.config.ts. */
export const staticSecurityHeaders = {
  "strict-transport-security": "max-age=63072000; includeSubDomains; preload",
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  // Pages opened from here, or that open this one, cannot reach its window.
  "cross-origin-opener-policy": "same-origin",
};

/**
 * With a nonce, only the inline scripts the server itself wrote can run.
 * Without one (development, where the tooling injects its own scripts) inline
 * scripts stay allowed.
 */
export function contentSecurityPolicy(nonce?: string) {
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'self'",
    "form-action 'self'",
    "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com",
    "font-src 'self' data:",
    "style-src 'self' 'unsafe-inline'",
    `script-src 'self' ${nonce ? `'nonce-${nonce}'` : "'unsafe-inline'"} https://www.googletagmanager.com/gtag/`,
    "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
    // Not in development: Safari would also upgrade http://localhost and load nothing.
    ...(nonce ? ["upgrade-insecure-requests"] : []),
  ].join("; ");
}
