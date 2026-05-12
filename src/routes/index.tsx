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

const TITLE = "Selah — Biblical truth and prayer support";
const DESCRIPTION =
  "Search your struggle, understand scripture in context, and receive prayer support from believers around the world.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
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
