import { motion } from "framer-motion";
import { BookOpen, Compass, HandHeart, Search, Layers, Users } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";

function FloatingParticles() {
  const dots = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {dots.map((i) => {
        const left = (i * 73) % 100;
        const top = (i * 41) % 100;
        const delay = (i % 6) * 0.7;
        return (
          <motion.span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-primary/40"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 6 + (i % 4), repeat: Infinity, delay, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}

const pillars = [
  {
    icon: BookOpen,
    title: "Truth",
    body: "Scripture, sourced and quoted faithfully—never lifted from where it lives.",
  },
  {
    icon: Compass,
    title: "Context",
    body: "Understanding scripture correctly means seeing each passage in its setting.",
  },
  {
    icon: HandHeart,
    title: "Prayer",
    body: "A Christian prayer support platform of believers who actually mean it.",
  },
];

const features = [
  { icon: Search, label: "Search your struggle" },
  { icon: Layers, label: "Read scripture in context" },
  { icon: Users, label: "Receive prayer from believers" },
];

export function AboutPage() {
  return (
    <main className="relative">
      {/* Hero */}
      <section
        aria-labelledby="about-hero-title"
        className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <FloatingParticles />
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-3xl px-6 text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            About Selah Guided Way
          </motion.span>
          <motion.h1
            id="about-hero-title"
            variants={fadeUp}
            className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] md:text-6xl"
          >
            A quieter place to seek truth.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Selah Guided Way was built for moments when faith feels fragile—and truth matters most.
          </motion.p>
        </motion.div>
      </section>

      {/* Story */}
      <section
        aria-labelledby="about-story-title"
        className="mx-auto max-w-3xl px-6 py-12 md:py-20"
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
          {/* Part 1 — Moments of weakness */}
          <motion.p
            variants={fadeUp}
            className="font-display text-2xl text-foreground md:text-3xl"
          >
            Selah Guided Way didn't start as a product.
          </motion.p>
          <motion.p variants={fadeUp} className="font-display text-2xl text-foreground md:text-3xl">
            It started in prayer.
          </motion.p>
          <motion.p variants={fadeUp}>
            Two people, in different places, carrying different struggles. Both navigating faith
            during difficult moments. Both meeting weakness with the same quiet ask—for direction,
            for steadiness, for something real to hold.
          </motion.p>
        </motion.div>
      </section>

      <Divider />

      {/* Part 2 — Prayer connection */}
      <section className="mx-auto max-w-3xl px-6 py-12 md:py-16">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-4 text-lg leading-relaxed text-foreground/85"
        >
          <motion.p variants={fadeUp}>They prayed.</motion.p>
          <motion.p variants={fadeUp}>And through prayer, they found each other.</motion.p>
        </motion.div>
      </section>

      <Divider />

      {/* Part 3 — Pain point with verse cards */}
      <section
        aria-labelledby="about-pain-title"
        className="mx-auto max-w-5xl px-6 py-16 md:py-24"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-3xl space-y-6 text-lg leading-relaxed text-foreground/85"
        >
          <motion.h2
            id="about-pain-title"
            variants={fadeUp}
            className="font-display text-2xl font-semibold text-foreground md:text-3xl"
          >
            But the more they listened, the same pattern surfaced.
          </motion.h2>
          <motion.p variants={fadeUp}>
            In hard moments, biblical truth was hard to find. Scripture was lifted out of context.
            Verses appeared in isolation. Advice online was loud, scattered, and often unkind.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <VerseCard
            chip="Without context → confusion"
            tone="muted"
            reference="Jeremiah 29:11"
            quote='"For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, plans to give you hope and a future."'
            caption="Read alone, it's often turned into a personal success promise."
          />
          <VerseCard
            chip="With context → clarity"
            tone="primary"
            reference="Jeremiah 29:1–14"
            quote="A letter to Israelites in Babylonian exile—a promise that after seventy years of suffering, God would bring His people home."
            caption="In context, it becomes a promise of God's faithfulness through long suffering."
          />
        </motion.div>
      </section>

      {/* Part 4 — The shift, emphasized */}
      <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="border-l-2 border-primary/60 pl-6 font-display text-2xl font-medium leading-snug text-foreground md:text-3xl"
        >
          People searching for God in their lowest moments need clarity—not noise.
        </motion.blockquote>
      </section>

      <Divider />

      {/* Part 5 — Product connection */}
      <section
        aria-labelledby="about-product-title"
        className="mx-auto max-w-3xl px-6 py-16 md:py-24"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-8"
        >
          <motion.h2
            id="about-product-title"
            variants={fadeUp}
            className="font-display text-3xl font-semibold md:text-4xl"
          >
            So we built Selah Guided Way.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg leading-relaxed text-foreground/85"
          >
            A simple, honest place for spiritual guidance and prayer—shaped for the moments that
            matter most.
          </motion.p>
          <motion.div variants={fadeUp} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.label}
                className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-foreground/85 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-primary">
                  <f.icon className="h-4 w-4" />
                </span>
                {f.label}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Pillars — What Selah is */}
      <section
        aria-labelledby="about-pillars-title"
        className="mx-auto max-w-6xl px-6 py-16 md:py-24"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.h2
            id="about-pillars-title"
            variants={fadeUp}
            className="font-display text-3xl font-semibold md:text-4xl"
          >
            What Selah Guided Way is.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg leading-relaxed text-muted-foreground"
          >
            Not a social platform. Not built for attention. Three quiet pillars.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={fadeUp}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-elegant)]"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--primary-glow)" }}
              />
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-prayer/15 text-primary">
                <p.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground"
        >
          Selah Guided Way is a free, independent personal project — with no ads, no selling data,
          and no hidden agendas.
        </motion.p>
      </section>

      {/* Why "Selah" — tinted section */}
      <section
        aria-labelledby="why-selah-title"
        className="relative overflow-hidden py-20 md:py-28"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: "var(--gradient-hero)" }}
        />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-3xl space-y-6 px-6"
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
            breathe. A small mark in the middle of a song, asking the reader to stop and let the
            words settle.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-display text-2xl italic text-foreground md:text-3xl"
          >
            Selah is a pause in the noise.
          </motion.p>
        </motion.div>
      </section>

      {/* Final close — pull-quote */}
      <section className="mx-auto max-w-3xl px-6 py-20 md:py-28">
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-3 border-l-2 border-primary/60 pl-6 font-display text-2xl leading-snug text-foreground md:text-3xl"
        >
          <p>You don't need more noise.</p>
          <p>You need truth, understood clearly.</p>
          <p className="text-foreground/80">And someone praying with you.</p>
        </motion.blockquote>
      </section>

      {/* Signature */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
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

function Divider() {
  return <div aria-hidden className="mx-auto h-px w-16 bg-border" />;
}

type VerseCardProps = {
  chip: string;
  tone: "muted" | "primary";
  reference: string;
  quote: string;
  caption: string;
};

function VerseCard({ chip, tone, reference, quote, caption }: VerseCardProps) {
  const chipClass =
    tone === "primary"
      ? "border-primary/30 bg-primary/10 text-primary"
      : "border-border bg-muted text-muted-foreground";
  return (
    <motion.div
      variants={fadeUp}
      className="glass relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
    >
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider ${chipClass}`}
      >
        {chip}
      </span>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        {reference}
      </p>
      <p className="mt-2 font-display text-lg leading-relaxed text-foreground md:text-xl">
        {quote}
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{caption}</p>
    </motion.div>
  );
}
