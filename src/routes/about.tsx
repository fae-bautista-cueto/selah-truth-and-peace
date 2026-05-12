import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { AboutPage } from "@/components/about/about-page";

const TITLE = "About Selah – Biblical Truth & Prayer Support Platform";
const DESCRIPTION =
  "Selah helps people find biblical truth in context, understand scripture correctly, and receive prayer support during life's hardest moments.";

export const Route = createFileRoute("/about")({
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
    links: [{ rel: "canonical", href: "https://selah-truth-and-peace.lovable.app/about" }],
  }),
  component: AboutRoute,
});

function AboutRoute() {
  return (
    <>
      <Navbar />
      <AboutPage />
      <Footer />
    </>
  );
}
