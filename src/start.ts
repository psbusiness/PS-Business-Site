import { createCsrfMiddleware, createMiddleware, createStart } from "@tanstack/react-start";
import { contentSecurityPolicy, staticSecurityHeaders } from "@/lib/security-headers";

// Security headers on every server response: pages, redirects, 404 and the contact form.
const securityHeaders = createMiddleware().server(async ({ next }) => {
  const nonce = import.meta.env.DEV ? undefined : crypto.randomUUID().replaceAll("-", "");
  const result = await next({ context: { nonce } });

  // Redirect responses can have read-only headers, so work on a copy.
  const { response } = result;
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(staticSecurityHeaders)) headers.set(name, value);
  headers.set("content-security-policy", contentSecurityPolicy(nonce));
  return {
    ...result,
    response: new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    }),
  };
});

// The contact form only accepts requests sent from this site. Older browsers send only
// `Origin`; compare hosts, because behind the proxy the protocol the server sees can differ.
const csrf = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
  origin: (origin, ctx) =>
    URL.canParse(origin) && new URL(origin).host === ctx.request.headers.get("host"),
});

export const startInstance = createStart(() => ({
  requestMiddleware: [securityHeaders, csrf],
}));
