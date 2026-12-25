import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { AboutPage } from "@/components/about/about-page";

const TITLE = "About Selah Guided Way — A quiet guided way for honest faith.";
const DESCRIPTION =
  "Selah Guided Way helps people search their struggle with Truth Search, read the whole truth in context, and receive anonymous prayer support.";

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
    links: [{ rel: "canonical", href: "https://selah-guided-way.pages.dev/about" }],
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
