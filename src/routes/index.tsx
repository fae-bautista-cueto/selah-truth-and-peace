import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { VerseBand } from "@/components/landing/verse-band";
import { TruthSearchDemo } from "@/components/landing/truth-search-demo";
import { ContextLayer } from "@/components/landing/context-layer";
import { PrayerMap } from "@/components/landing/prayer-map";
import { CirclesSection } from "@/components/landing/circles-section";
import { JournalSection } from "@/components/landing/journal-section";
import { SocialProof } from "@/components/landing/social-proof";
import { CtaSection } from "@/components/landing/cta-section";
import { Footer } from "@/components/landing/footer";
import { AssistantFab } from "@/components/landing/assistant-panel";

const SITE_URL = "https://selah-truth-and-peace.lovable.app";
const TITLE = "Selah — Biblical truth and prayer support";
const DESCRIPTION =
  "Search your struggle, understand scripture in context, and receive prayer support from believers around the world. Join the waitlist for Selah, launching late 2026.";
const OG_IMAGE =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/070f06a5-a4e9-4903-b037-43bc1f8fe004/id-preview-dda1833e--2a3db6c7-1439-4d20-86d2-9f1ae240fe87.lovable.app-1778396157977.png";

const JSON_LD = JSON.stringify([
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Selah",
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.ico`,
    description: DESCRIPTION,
    sameAs: [],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Selah",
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
        <CirclesSection />
        <JournalSection />
        <SocialProof />
        <CtaSection />
      </main>
      <Footer />
      <AssistantFab />
      <Toaster position="top-center" />
    </>
  );
}
