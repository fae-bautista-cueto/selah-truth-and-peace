import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BookOpen, HandHeart, CheckCircle2, Sparkles } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { journalTimeline } from "@/lib/landing/mock-data";
import journalImg from "@/assets/journal-bible.jpg";

const iconFor = {
  verse: BookOpen,
  prayer: HandHeart,
  answered: CheckCircle2,
  reflection: Sparkles,
} as const;

const colorFor = {
  verse: "text-truth bg-truth/10",
  prayer: "text-prayer bg-prayer/10",
  answered: "text-success bg-success/10",
  reflection: "text-journal bg-journal/15",
} as const;

export function JournalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journal" className="relative py-24 md:py-32" aria-labelledby="journal-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
        <div ref={ref} className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-border" aria-hidden />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-5 top-0 w-px bg-gradient-to-b from-primary via-prayer to-journal"
            aria-hidden
          />
          <ul className="space-y-6">
            {journalTimeline.map((entry, i) => {
              const Icon = iconFor[entry.kind];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                  className="relative pl-14"
                >
                  <span
                    className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full ring-4 ring-background ${colorFor[entry.kind]}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="glass rounded-2xl p-4">
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {entry.label}
                    </div>
                    <p className="mt-1.5 text-sm text-foreground/85">{entry.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-wider text-journal">
            The Journal
          </motion.span>
          <motion.h2
            id="journal-title"
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Keep your spiritual journey.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Save prayers, reflections, scripture, and answered prayers in one private place — yours to return to whenever you need it.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 overflow-hidden rounded-3xl shadow-[var(--shadow-soft)]"
          >
            <img
              src={journalImg}
              alt="Open journal beside a worn Bible on a warm wooden desk"
              loading="lazy"
              width={1280}
              height={960}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
