import { motion } from "framer-motion";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";

export function AboutPage() {
  return (
    <main className="relative">
      {/* Hero */}
      <section
        aria-labelledby="about-hero-title"
        className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl px-6 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground"
          >
            About Selah
          </motion.span>
          <motion.h1
            id="about-hero-title"
            variants={fadeUp}
            className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.05] md:text-6xl"
          >
            A quieter place to seek truth.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Selah was built for moments when faith feels fragile—and truth matters most.
          </motion.p>
        </motion.div>
      </section>

      {/* Story */}
      <section
        aria-labelledby="about-story-title"
        className="mx-auto max-w-3xl px-6 py-16 md:py-24"
      >
        <h2 id="about-story-title" className="sr-only">
          Our story
        </h2>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-8 text-lg leading-relaxed text-foreground/85"
        >
          {/* Part 1 — Origin in prayer */}
          <motion.p variants={fadeUp} className="font-display text-2xl text-foreground md:text-3xl">
            Selah didn't start as a product. It started in prayer.
          </motion.p>
          <motion.p variants={fadeUp}>
            Two people, in different places, carrying different struggles. Both searching for
            direction. Both meeting moments of weakness with the same quiet ask—for truth, for
            steadiness, for something real to hold.
          </motion.p>

          {/* Part 2 — Connection */}
          <motion.p variants={fadeUp}>
            Through prayer, they found each other.
          </motion.p>

          {/* Part 3 — Realization */}
          <motion.p variants={fadeUp} className="pt-4">
            But the more they listened—to themselves, to friends, to strangers online—the more
            they noticed the same pattern. In hard moments, truth was hard to find. Scripture
            was lifted out of context. Advice was loud, scattered, and often unkind.
          </motion.p>

          <motion.blockquote
            variants={fadeUp}
            className="border-l-2 border-primary/60 pl-6 font-display text-xl italic text-foreground md:text-2xl"
          >
            People searching for God in their lowest moments need clarity—not noise.
          </motion.blockquote>

          {/* Part 4 — Product origin */}
          <motion.p variants={fadeUp} className="pt-4">
            Selah was built from that realization. A simple, honest place to:
          </motion.p>
          <motion.ul
            variants={fadeUp}
            className="list-none space-y-2 border-l border-border pl-6 text-foreground/85"
          >
            <li>Search your struggle.</li>
            <li>Find biblical truth.</li>
            <li>Understand scripture in its context.</li>
            <li>Receive prayer support from people who mean it.</li>
          </motion.ul>

          {/* Part 5 — What Selah is */}
          <motion.p variants={fadeUp} className="pt-4">
            Selah isn't a social platform. It isn't built for attention. It's a quiet space for
            truth, prayer, reflection, and community—shaped for the moments that matter most.
          </motion.p>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="mx-auto h-px w-16 bg-border" aria-hidden />

      {/* Why "Selah" */}
      <section
        aria-labelledby="why-selah-title"
        className="mx-auto max-w-3xl px-6 py-16 md:py-24"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-6"
        >
          <motion.h2
            id="why-selah-title"
            variants={fadeUp}
            className="font-display text-3xl font-semibold md:text-4xl"
          >
            Why "Selah"
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg leading-relaxed text-foreground/85"
          >
            In the Psalms, <em>Selah</em> appears as an invitation—to pause, to reflect, to
            breathe. A small mark in the middle of a song, asking the reader to stop and let
            the words settle.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-display text-2xl italic text-foreground md:text-3xl"
          >
            Selah is a pause in the noise.
          </motion.p>
        </motion.div>
      </section>

      {/* Signature */}
      <section className="mx-auto max-w-3xl px-6 pb-24 pt-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8 }}
          className="text-sm italic text-muted-foreground"
        >
          Built from prayer, across distance.
        </motion.p>
      </section>
    </main>
  );
}
