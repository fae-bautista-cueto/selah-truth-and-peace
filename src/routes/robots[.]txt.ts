import { createFileRoute } from "@tanstack/react-router";
import "@tanstack/react-start";

// Replace with your production Cloudflare Pages custom domain (e.g. https://selahguidedway.com)
const SITE_URL = "https://selah-guided-way.pages.dev";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async () => {
        const body = `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
