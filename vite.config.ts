// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    resolve: {
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-router",
        "@tanstack/react-start",
        "@tanstack/react-query",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/react-start > @tanstack/react-router > @tanstack/react-store",
        "framer-motion",
        "lucide-react",
        "sonner",
        "zod",
        "clsx",
        "tailwind-merge",
        "class-variance-authority",
        "@radix-ui/react-dialog",
        "@radix-ui/react-popover",
        "@radix-ui/react-slot",
        "@radix-ui/react-accordion",
        "@ai-sdk/react",
        "ai",
        "@ai-sdk/openai-compatible",
        "react-markdown",
        "react-simple-maps",
        "d3-geo",
        "@supabase/supabase-js",
      ],
    },
  },
});
