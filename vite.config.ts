// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// The Netlify adapter crashes when loaded inside the Lovable preview sandbox,
// so it is only loaded when building on Netlify (Netlify sets NETLIFY=true).
const onNetlify = process.env["NETLIFY"] === "true";
const netlifyPlugins = onNetlify
  ? [(await import("@netlify/vite-plugin-tanstack-start")).default()]
  : [];

export default defineConfig({
  ...(onNetlify ? { nitro: false as const } : {}),
  plugins: netlifyPlugins,
  vite: { environments: { client: { build: { outDir: "dist/client" } } } },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
});
