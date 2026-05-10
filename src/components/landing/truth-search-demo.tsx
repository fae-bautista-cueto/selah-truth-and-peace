import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, HandHeart } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { struggles, truthEntries, type Struggle } from "@/lib/landing/mock-data";

export function TruthSearchDemo() {
  const [active, setActive] = useState<Struggle>("anxiety");
  const entry = truthEntries[active];

  return (
    <section id="truth" className="relative py-24 md:py-32" aria-labelledby="truth-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-wider text-truth">
            The Truth Layer
          </motion.span>
          <motion.h2
            id="truth-title"
            variants={fadeUp}
            className="mt-3 text-balance font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Truth before noise.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Find biblical truth for lust, fear, grief, anxiety, anger, and more — with context that keeps truth grounded.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-2">
            {struggles.map((s) => {
              const isActive = s.key === active;
              return (
                <button
                  key={s.key}
                  onClick={() => setActive(s.key)}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-all ${
                    isActive
                      ? "border-transparent bg-foreground text-background shadow-[var(--shadow-soft)]"
                      : "border-border bg-background/60 text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                  }`}
                  aria-pressed={isActive}
                >
                  {s.label}
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-[2.5rem] bg-[var(--gradient-hero)] blur-2xl" />
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5 }}
              className="space-y-3"
            >
              <Layer icon={<BookOpen className="h-3.5 w-3.5" />} tone="truth" label="Verse">
                <div className="text-xs font-medium text-truth">{entry.reference}</div>
                <p className="mt-2 text-pretty text-base leading-relaxed text-foreground">
                  "{entry.verse}"
                </p>
              </Layer>
              <Layer icon={<Sparkles className="h-3.5 w-3.5" />} tone="primary" label="Context">
                <p className="text-sm leading-relaxed text-foreground/80">{entry.context}</p>
              </Layer>
              <Layer icon={<HandHeart className="h-3.5 w-3.5" />} tone="prayer" label="Prayer">
                <p className="text-sm italic leading-relaxed text-foreground/80">"{entry.prayer}"</p>
              </Layer>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Layer({
  icon,
  tone,
  label,
  children,
}: {
  icon: React.ReactNode;
  tone: "truth" | "primary" | "prayer";
  label: string;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "truth" ? "text-truth" : tone === "prayer" ? "text-prayer" : "text-primary";
  return (
    <div className="glass rounded-2xl p-5 shadow-[var(--shadow-soft)]">
      <div className={`flex items-center gap-2 text-xs font-medium uppercase tracking-wider ${toneClass}`}>
        {icon}
        {label}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}
