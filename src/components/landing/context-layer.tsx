import { motion } from "framer-motion";
import { PenLine, Users, Compass, ArrowUp } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";

const icons = [PenLine, Users, Compass];

const CONTEXT_CARDS = [
  {
    title: "Who wrote it",
    body: "Author, audience, and the moment in their life that shaped these words.",
  },
  {
    title: "Who it was written to",
    body: "The original community, their fears, their culture, and what they needed to hear.",
  },
  {
    title: "What it means",
    body: "The verse in its setting, before applied to yours. Truth held in context.",
  },
];

export function ContextLayer() {
  return (
    <section
      id="context"
      className="relative scroll-mt-20 overflow-hidden border-y border-white/10 py-16 md:py-20"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.30 0.045 262) 0%, oklch(0.20 0.03 260) 26%, oklch(0.18 0.025 260) 74%, oklch(0.28 0.04 262) 100%)",
        color: "oklch(0.97 0.005 256)",
      }}
      aria-labelledby="context-title"
    >


      {/* moving gradient */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(60% 50% at 30% 30%, oklch(0.62 0.19 268 / 0.35), transparent 70%), radial-gradient(50% 40% at 80% 70%, oklch(0.55 0.24 295 / 0.28), transparent 70%)",
        }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />


      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-wider text-primary-foreground/70">
            Bible · Read the whole truth
          </motion.span>
          <motion.h2
            id="context-title"
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Read the whole truth.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-white/70">
            Verses out of context can wound. Selah Guided Way anchors the Bible in the people, place, and purpose it was first given to, alongside Saved Bookmarks you can return to anytime.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {CONTEXT_CARDS.map((card, i) => {
            const Icon = icons[i];
            return (
              <motion.div
                key={card.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-shadow hover:shadow-[0_30px_80px_-20px_oklch(0.62_0.19_268/0.4)]"
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-prayer/30 text-primary-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{card.body}</p>
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-1 ring-primary/40 transition-opacity group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-white/65"
        >
          <span>Want to search your own struggle?</span>
          <a
            href="#truth"
            onClick={(e) => {
              const target = document.getElementById("truth");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="inline-flex items-center gap-1 font-medium text-white underline-offset-4 transition-colors hover:text-primary-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            Try Truth Search <ArrowUp className="h-3.5 w-3.5" aria-hidden />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
