import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { TermsPage } from "@/components/legal/terms-page";

const TITLE = "Terms — Selah · Clear guidelines for a safe space.";
const DESCRIPTION =
  "A short, plain-English agreement for using Selah—how to participate, what we expect, and what we commit to.";

export const Route = createFileRoute("/terms")({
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
    links: [{ rel: "canonical", href: "https://selah-truth-and-peace.lovable.app/terms" }],
  }),
  component: TermsRoute,
});

function TermsRoute() {
  return (
    <>
      <Navbar />
      <TermsPage />
      <Footer />
    </>
  );
}
