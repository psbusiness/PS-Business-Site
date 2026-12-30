// @lovable.dev/vite-tanstack-config encapsulates the shared Vite/TanStack setup.
//
// Publishing on Lovable always builds for Cloudflare Workers ("cloudflare-module"):
// the config package forces that preset inside the Lovable sandbox and reads
// wrangler.jsonc (worker name, compatibility date). Keep that file.
//
// The "vercel" preset below only applies to builds outside Lovable (for example
// a local `vite build` or a Vercel deployment).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { staticSecurityHeaders } from "./src/lib/security-headers";

const nitro = {
  preset: "vercel",
  // Static files are served without going through src/start.ts.
  // On Vercel only the first matching rule counts, so /assets repeats the headers.
  routeRules: {
    "/assets/**": {
      headers: { ...staticSecurityHeaders, "cache-control": "public, max-age=31536000, immutable" },
    },
    "/**": { headers: staticSecurityHeaders },
  },
};

export default defineConfig({ nitro });
