import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { BookOpen, HandHeart, CheckCircle2, Sparkles, NotebookPen } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { journalTimeline } from "@/lib/landing/mock-data";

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

type Kind = keyof typeof iconFor;
const KIND_ORDER: Kind[] = ["verse", "prayer", "answered", "reflection"];

const entryDetail: Record<Kind, { title: string; body: string; meta: string }> = {
  verse: {
    title: "Saved verse",
    body: "Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me.",
    meta: "Psalm 23:4 · ESV",
  },
  prayer: {
    title: "Prayer",
    body: "For Mom's biopsy results this week. Asking for peace, no matter the news.",
    meta: "Today · 7:42pm",
  },
  answered: {
    title: "Answered",
    body: "Job interview went better than I feared. They want to talk again Friday.",
    meta: "Yesterday",
  },
  reflection: {
    title: "Reflection",
    body: "I noticed gratitude before fear today. That's new. I want to remember this.",
    meta: "This morning",
  },
};

export function JournalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const [kind, setKind] = useState<Kind>("verse");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setKind((k) => KIND_ORDER[(KIND_ORDER.indexOf(k) + 1) % KIND_ORDER.length]);
    }, 3200);
    return () => clearInterval(id);
  }, [paused]);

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
                  <span aria-hidden className={`absolute left-1 top-1 h-8 w-8 rounded-full opacity-30 blur ${colorFor[entry.kind].split(" ")[1]}`} />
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
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-journal)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-soft)]"
          >
            <NotebookPen className="h-3 w-3" /> The Journal
          </motion.span>
          <motion.h2
            id="journal-title"
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Keep your spiritual journey.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Save prayers, reflections, scripture, and answered prayers in one private place — yours to return to whenever you need it.
          </motion.p>

          {/* Tab row */}
          <motion.div variants={fadeUp} className="mt-7 flex flex-wrap gap-2">
            {KIND_ORDER.map((k) => {
              const Icon = iconFor[k];
              const isActive = k === kind;
              return (
                <button
                  key={k}
                  onClick={() => { setKind(k); setPaused(true); }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium capitalize transition-all ${
                    isActive
                      ? `border-transparent ${colorFor[k]} shadow-[var(--shadow-soft)]`
                      : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  {k}
                </button>
              );
            })}
          </motion.div>

          {/* Phone frame */}
          <motion.div
            variants={fadeUp}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-6 mx-auto w-full max-w-[320px]"
          >
            <div className="relative rounded-[2.5rem] border border-border bg-gradient-to-br from-background to-muted p-3 shadow-[var(--shadow-elegant)]">
              <div className="rounded-[2rem] bg-background/95 p-5">
                <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  <span>Today</span>
                  <span>Selah · Journal</span>
                </div>
                <div className="mt-5 min-h-[260px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={kind}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.4 }}
                    >
                      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${colorFor[kind]}`}>
                        {(() => {
                          const Icon = iconFor[kind];
                          return <Icon className="h-4 w-4" />;
                        })()}
                      </span>
                      <div className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {entryDetail[kind].title}
                      </div>
                      <p className="mt-2 text-[15px] leading-relaxed text-foreground">
                        {entryDetail[kind].body}
                      </p>
                      <div className="mt-4 text-xs text-muted-foreground">
                        {entryDetail[kind].meta}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="mt-4 flex gap-1.5">
                  {KIND_ORDER.map((k) => (
                    <span
                      key={k}
                      className={`h-1 flex-1 rounded-full transition-colors ${
                        k === kind ? "bg-foreground/70" : "bg-foreground/15"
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
