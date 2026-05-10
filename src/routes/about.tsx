import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { AboutPage } from "@/components/about/about-page";

const TITLE = "About — Selah";
const DESCRIPTION =
  "Selah was built for moments when faith feels fragile—and truth matters most. A quiet space for biblical truth, prayer, and reflection.";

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
