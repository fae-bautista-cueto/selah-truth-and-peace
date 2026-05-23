import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Sparkles, HandHeart, Search, Users, ArrowRight } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { struggles, truthEntries, type Struggle } from "@/lib/landing/mock-data";

const PLACEHOLDERS = [
  "I'm anxious about the future…",
  "I'm grieving someone I lost…",
  "I feel afraid of what's next…",
];

export function TruthSearchDemo() {
  const [active, setActive] = useState<Struggle>("anxiety");
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState(PLACEHOLDERS[0]);
  const [hasInteracted, setHasInteracted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const entry = truthEntries[active];

  // Cycle placeholder until user types
  useEffect(() => {
    if (hasInteracted) return;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % PLACEHOLDERS.length;
      setPlaceholder(PLACEHOLDERS[i]);
    }, 2600);
    return () => clearInterval(id);
  }, [hasInteracted]);

  // Match query to struggle keywords
  useEffect(() => {
    if (!query.trim()) return;
    const q = query.toLowerCase();
    const match = struggles.find((s) => s.keywords.some((k) => q.includes(k)));
    if (match) setActive(match.key);
  }, [query]);

  return (
    <section id="truth" className="relative py-24 md:py-32" aria-labelledby="truth-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-truth)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-soft)]"
          >
            <Sparkles className="h-3 w-3" /> The Truth Layer
          </motion.span>
          <motion.h2
            id="truth-title"
            variants={fadeUp}
            className="mt-4 text-balance font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Truth before noise.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
            Find biblical truth for anxiety, fear, grief, anger, and more — with context that keeps truth grounded.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8">
            <label htmlFor="truth-search" className="sr-only">Search your struggle</label>
            <div className="group relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-truth" />
              <input
                id="truth-search"
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setHasInteracted(true); }}
                onFocus={() => setHasInteracted(true)}
                placeholder={placeholder}
                className="h-12 w-full rounded-full border-2 border-border bg-background pl-11 pr-20 text-sm shadow-[var(--shadow-soft)] transition-all focus:border-truth/50 focus:outline-none focus:ring-4 focus:ring-truth/15"
              />
              <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:inline-flex">
                ⌘ K
              </kbd>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-5 flex flex-wrap gap-2">
            {struggles.map((s) => {
              const isActive = s.key === active;
              return (
                <button
                  key={s.key}
                  onClick={() => { setActive(s.key); setHasInteracted(true); }}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                    isActive
                      ? "border-transparent bg-gradient-to-r from-truth to-primary text-primary-foreground shadow-[var(--shadow-soft)]"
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
                <div className="flex items-center justify-between">
                  <div className="text-xs font-medium text-truth">{entry.reference}</div>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-truth/80 hover:text-truth"
                  >
                    Read full passage <ArrowRight className="h-3 w-3" />
                  </a>
                </div>
                <p className="mt-2 text-pretty text-base leading-relaxed text-foreground">
                  "{entry.verse}"
                </p>
              </Layer>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <ContextCard
                  icon={<BookOpen className="h-3.5 w-3.5" />}
                  tone="truth"
                  label="About the book"
                  body={entry.book}
                />
                <ContextCard
                  icon={<Users className="h-3.5 w-3.5" />}
                  tone="primary"
                  label="Written to"
                  body={entry.audience}
                />
                <ContextCard
                  icon={<Sparkles className="h-3.5 w-3.5" />}
                  tone="prayer"
                  label="In plain English"
                  body={entry.plain}
                />
              </div>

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
    tone === "truth" ? "text-truth border-l-truth" : tone === "prayer" ? "text-prayer border-l-prayer" : "text-primary border-l-primary";
  return (
    <div className={`rounded-2xl border-l-[3px] border border-border/60 bg-background/95 p-5 shadow-[var(--shadow-soft)] backdrop-blur ${toneClass}`}>
      <div className={`flex items-center gap-2 text-xs font-medium uppercase tracking-wider ${toneClass}`}>
        {icon}
        {label}
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function ContextCard({
  icon,
  tone,
  label,
  body,
}: {
  icon: React.ReactNode;
  tone: "truth" | "primary" | "prayer";
  label: string;
  body: string;
}) {
  const toneClass = {
    truth: "text-truth bg-truth/10",
    primary: "text-primary bg-primary/10",
    prayer: "text-prayer bg-prayer/10",
  }[tone];
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border/60 bg-background/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur">
      <div className="flex items-center gap-2">
        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md ${toneClass}`}>
          {icon}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-foreground/70 whitespace-nowrap">
          {label}
        </span>
      </div>
      <p className="mt-2.5 text-xs leading-relaxed text-foreground/80">{body}</p>
    </div>
  );
}
