// @lovable.dev/vite-tanstack-config encapsulates the shared Vite/TanStack setup.
//
// Publishing on Lovable always builds for Cloudflare Workers ("cloudflare-module"):
// the config package forces that preset inside the Lovable sandbox and reads
// wrangler.jsonc (worker name, compatibility date). Keep that file.
//
// The "vercel" preset below only applies to builds outside Lovable (for example
// a local `vite build` or a Vercel deployment).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  nitro: {
    preset: "vercel",
  },
});
