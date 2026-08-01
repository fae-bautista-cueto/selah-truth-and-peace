import { motion } from "framer-motion";
import { PenLine, Users, Compass } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { contextCards } from "@/lib/landing/mock-data";

const icons = [PenLine, Users, Compass];

export function ContextLayer() {
  return (
    <section
      className="relative overflow-hidden py-40 md:py-56"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.30 0.045 262) 0%, oklch(0.20 0.03 260) 26%, oklch(0.18 0.025 260) 74%, oklch(0.28 0.04 262) 100%)",
        color: "oklch(0.97 0.005 256)",
      }}
      aria-labelledby="context-title"
    >
      {/* soft fade from the light section above */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px z-10 h-56 bg-gradient-to-b from-background via-background/70 to-transparent md:h-80"
      />
      {/* soft fade back into the light section below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-56 bg-gradient-to-t from-background via-background/70 to-transparent md:h-80"
      />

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
            The Context Layer
          </motion.span>
          <motion.h2
            id="context-title"
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Scripture with context.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-white/70">
            Verses out of context can wound. Selah anchors truth in the people, place, and purpose it was first given to.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {contextCards.map((card, i) => {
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
      </div>
    </section>
  );
}
