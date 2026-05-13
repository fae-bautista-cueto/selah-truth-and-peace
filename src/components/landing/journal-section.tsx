import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { BookOpen, HandHeart, CheckCircle2, Sparkles, NotebookPen, ArrowRight, Check } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { journalTimeline, moodMeta, type Mood } from "@/lib/landing/mock-data";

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

const bgFor = {
  verse:
    "radial-gradient(120% 80% at 100% 0%, oklch(0.55 0.21 263 / 0.10), transparent 60%), radial-gradient(80% 60% at 0% 100%, oklch(0.78 0.15 70 / 0.08), transparent 70%)",
  prayer:
    "radial-gradient(120% 80% at 0% 0%, oklch(0.55 0.24 295 / 0.10), transparent 60%), radial-gradient(80% 60% at 100% 100%, oklch(0.62 0.19 268 / 0.08), transparent 70%)",
  answered:
    "radial-gradient(120% 80% at 100% 0%, oklch(0.7 0.15 160 / 0.14), transparent 60%), radial-gradient(80% 60% at 0% 100%, oklch(0.78 0.15 70 / 0.08), transparent 70%)",
  reflection:
    "radial-gradient(120% 80% at 0% 0%, oklch(0.78 0.15 70 / 0.14), transparent 60%), radial-gradient(80% 60% at 100% 100%, oklch(0.7 0.15 160 / 0.08), transparent 70%)",
} as const;

type Kind = keyof typeof iconFor;

const MOOD_FILTERS: ("all" | Mood)[] = ["all", "peaceful", "anxious", "grateful", "hopeful"];

export function JournalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [moodFilter, setMoodFilter] = useState<"all" | Mood>("all");
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [continued, setContinued] = useState<Record<number, boolean>>({});

  const entries = useMemo(
    () =>
      moodFilter === "all"
        ? journalTimeline
        : journalTimeline.filter((e) => e.mood === moodFilter),
    [moodFilter],
  );

  useEffect(() => {
    if (paused || entries.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % entries.length);
    }, 3400);
    return () => clearInterval(id);
  }, [paused, entries.length]);

  useEffect(() => {
    setIndex(0);
  }, [moodFilter]);

  const active = entries[index] ?? journalTimeline[0];
  const Icon = iconFor[active.kind as Kind];

  return (
    <section id="journal" className="relative py-20 md:py-24" aria-labelledby="journal-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
        <div ref={ref} className="relative">
          <div className="absolute left-[19px] top-0 h-full w-px bg-border" aria-hidden />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] top-0 w-px bg-gradient-to-b from-primary via-prayer to-journal"
            aria-hidden
          />
          <ul className="space-y-6">
            {journalTimeline.map((entry, i) => {
              const EIcon = iconFor[entry.kind];
              const mood = moodMeta[entry.mood];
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
                    className={`absolute left-0 top-0 z-10 grid h-10 w-10 place-items-center rounded-full ring-[6px] ring-background ${colorFor[entry.kind]}`}
                  >
                    <EIcon className="h-4 w-4" />
                  </span>
                  <div className="glass rounded-2xl p-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {entry.label}
                      </div>
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${mood.tint}`}>
                        <span>{mood.emoji}</span>
                        {mood.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-foreground/85">{entry.text}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {entry.tags.map((t) => (
                        <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                          #{t}
                        </span>
                      ))}
                    </div>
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
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-journal/30 bg-journal/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-foreground shadow-[var(--shadow-soft)]"
          >
            <NotebookPen className="h-3 w-3 text-journal" /> The Journal
          </motion.span>
          <motion.h2
            id="journal-title"
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Saved entries you can return to.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Tag each entry by mood and theme. Pick up a reflection days later — your spiritual journey, kept honest.
          </motion.p>

          {/* Mood filter bar */}
          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-2">
            {MOOD_FILTERS.map((m) => {
              const isActive = m === moodFilter;
              const label = m === "all" ? "All" : moodMeta[m].label;
              const emoji = m === "all" ? "✦" : moodMeta[m].emoji;
              return (
                <button
                  key={m}
                  onClick={() => { setMoodFilter(m); setPaused(false); }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "border-transparent bg-foreground text-background shadow-[var(--shadow-soft)]"
                      : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{emoji}</span>
                  {label}
                </button>
              );
            })}
          </motion.div>

          {/* Phone frame */}
          <motion.div
            variants={fadeUp}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-6 mx-auto w-full max-w-[340px]"
          >
            <div className="relative rounded-[2.5rem] border border-border bg-gradient-to-br from-background to-muted p-3 shadow-[var(--shadow-elegant)]">
              <div className="rounded-[2rem] bg-background/95 p-5">
                <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  <span>Today</span>
                  <span>Selah · Journal</span>
                </div>
                <div className="mt-5 min-h-[300px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${moodFilter}-${index}`}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                      className="relative overflow-hidden rounded-2xl border border-border/40 p-4"
                      style={{ backgroundImage: bgFor[active.kind as Kind] }}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${colorFor[active.kind as Kind]}`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${moodMeta[active.mood].tint}`}>
                          <span>{moodMeta[active.mood].emoji}</span>
                          {moodMeta[active.mood].label}
                        </span>
                      </div>
                      <div className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {active.label}
                      </div>
                      <p className="mt-2 text-[15px] leading-relaxed text-foreground">
                        {active.body}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {active.tags.map((t) => (
                          <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 text-xs text-muted-foreground">{active.meta}</div>

                      <button
                        onClick={() => setContinued((c) => ({ ...c, [index]: true }))}
                        className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                          continued[index]
                            ? "bg-success/15 text-success"
                            : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                        }`}
                      >
                        {continued[index] ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Continued · saved to your journal
                          </>
                        ) : (
                          <>
                            Continue reflection <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-4 flex gap-1.5">
                  {entries.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        i === index ? "bg-foreground/70" : "bg-foreground/15"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
