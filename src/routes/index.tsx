import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { VerseBand } from "@/components/landing/verse-band";
import { TruthSearchDemo } from "@/components/landing/truth-search-demo";
import { ContextLayer } from "@/components/landing/context-layer";
import { PrayerMap } from "@/components/landing/prayer-map";
import { OpenWall } from "@/components/landing/circles-section";
import { SocialProof } from "@/components/landing/social-proof";
import { CtaSection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { AssistantFab } from "@/components/landing/assistant-panel";

// Replace with your production Cloudflare Pages custom domain (e.g. https://selahguidedway.com)
const SITE_URL = "https://selah-guided-way.pages.dev";
const TITLE = "Selah Guided Way — A quiet guided way for honest faith.";
const DESCRIPTION =
  "Search your struggle with Truth Search, read the whole truth in context, keep Saved Bookmarks, and join anonymous prayer on the Prayer Map and Prayer Board. Join early access for Selah Guided Way — be one of the first in.";
const OG_IMAGE = `${SITE_URL}/pwa-512x512.png`;

const JSON_LD = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Selah Guided Way",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.ico`,
    description: DESCRIPTION,
    sameAs: [],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Selah Guided Way",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/#truth?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  },
]);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: SITE_URL + "/" }],
    scripts: [{ type: "application/ld+json", children: JSON_LD }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <VerseBand />
        <TruthSearchDemo />
        <ContextLayer />
        <PrayerMap />
        <OpenWall />
        <SocialProof />
        <CtaSection />
      </main>
      <Footer />
      <AssistantFab />
      <Toaster position="top-center" />
    </>
  );
}
