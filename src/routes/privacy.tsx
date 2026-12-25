import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { PrivacyPage } from "@/components/legal/privacy-page";

const TITLE = "Privacy — Selah Guided Way · Your data, treated with care.";
const DESCRIPTION =
  "Selah Guided Way is built to protect your privacy—not exploit it. Minimal data, anonymous Prayer Board options, and no selling of personal information.";

export const Route = createFileRoute("/privacy")({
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
    links: [{ rel: "canonical", href: "https://selah-guided-way.pages.dev/privacy" }],
  }),
  component: PrivacyRoute,
});

function PrivacyRoute() {
  return (
    <>
      <Navbar />
      <PrivacyPage />
      <Footer />
    </>
  );
}
