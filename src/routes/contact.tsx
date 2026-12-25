import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { ContactPage } from "@/components/contact/contact-page";

const TITLE = "Contact Selah Guided Way — We're here to listen.";
const DESCRIPTION =
  "Reach out with questions, feedback, or partnership notes—or join early access for Selah Guided Way.";

export const Route = createFileRoute("/contact")({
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
    links: [{ rel: "canonical", href: "https://selah-guided-way.pages.dev/contact" }],
  }),
  component: ContactRoute,
});

function ContactRoute() {
  return (
    <>
      <Navbar />
      <ContactPage />
      <Footer />
    </>
  );
}
