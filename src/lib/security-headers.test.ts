import { expect, it } from "vitest";
import { contentSecurityPolicy } from "./security-headers";

const scriptSrc = (csp: string) => csp.split("; ").find((d) => d.startsWith("script-src"));

it("only allows the server's own inline scripts in production", () => {
  const rule = scriptSrc(contentSecurityPolicy("abc123"));
  expect(rule).toContain("'nonce-abc123'");
  expect(rule).not.toContain("unsafe");
  expect(contentSecurityPolicy("abc123")).toContain("upgrade-insecure-requests");
});

it("never allows eval nor framing by other sites", () => {
  for (const csp of [contentSecurityPolicy(), contentSecurityPolicy("abc123")]) {
    expect(csp).not.toContain("unsafe-eval");
    expect(csp).toContain("frame-ancestors 'self'");
  }
});

it("limits Google to the Analytics tag and images to known places", () => {
  const csp = contentSecurityPolicy("abc123");
  // The whole host would also serve Tag Manager containers created by anyone.
  expect(scriptSrc(csp)).toMatch(/https:\/\/www\.googletagmanager\.com\/gtag\/$/);
  const img = csp.split("; ").find((d) => d.startsWith("img-src"));
  expect(img?.split(" ")).not.toContain("https:");
});
