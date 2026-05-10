import { motion } from "framer-motion";
import { ArrowRight, HandHeart, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { LegalHero } from "@/components/legal/legal-hero";

export function ContactPage() {
  return (
    <main className="relative pb-24">
      <LegalHero
        label="Contact"
        title="We're here to listen."
        subtitle="Selah is still in its quiet beginning. Join the waitlist and we'll be in touch when there's something meaningful to share."
      />

      {/* Primary CTA card */}
      <section className="mx-auto max-w-3xl px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="glass relative overflow-hidden rounded-3xl p-8 text-center md:p-12"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-56 w-[120%] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
            style={{ background: "var(--gradient-hero)" }}
          />
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-prayer text-primary-foreground shadow-[var(--shadow-elegant)]">
            <HandHeart className="h-6 w-6" />
          </span>
          <h2 className="mt-6 font-display text-3xl font-semibold leading-tight md:text-4xl">
            You don't have to have the right words.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            Just reach out. The simplest way to stay close to Selah is to join the waitlist—
            you'll be the first to know when the door opens.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6 shadow-[var(--shadow-elegant)]">
              <a href="/#waitlist">
                Join the waitlist <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-5">
              <a href="mailto:hello@selah.app">
                <Mail className="mr-2 h-4 w-4" /> hello@selah.app
              </a>
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Reassurance + testimonial */}
      <section className="mx-auto max-w-5xl px-6 py-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <motion.div variants={fadeUp} className="glass rounded-2xl p-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <MessageCircle className="h-4 w-4" />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold">
              We read every message.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Questions, feedback, prayer requests—email us at{" "}
              <a
                href="mailto:hello@selah.app"
                className="text-foreground underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                hello@selah.app
              </a>
              . You are not alone.
            </p>
          </motion.div>

          <motion.figure variants={fadeUp} className="glass rounded-2xl p-6">
            <blockquote className="font-display text-lg italic leading-relaxed text-foreground/90">
              "Someone prayed for me here when I needed it most."
            </blockquote>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
              — early Selah supporter
            </figcaption>
          </motion.figure>
        </motion.div>
      </section>
    </main>
  );
}
