import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { BookOpen, Sparkles, Search, Users, ArrowRight, BookMarked, ChevronDown, Globe } from "lucide-react";
import { fadeUp, SELAH_EASE, stagger, useSafeReducedMotion, viewportOnce } from "@/lib/landing/animations";
import { struggles, truthEntries, type Struggle } from "@/lib/landing/mock-data";

const STRUGGLE_PROMPTS: Record<Struggle, string> = {
  anxiety: "I'm anxious about the future…",
  fear: "I feel afraid of what's next…",
  grief: "I'm grieving someone I lost…",
  anger: "I'm carrying anger I can't shake…",
  lust: "I'm fighting a temptation I feel stuck in…",
};

const OT_BOOKS = [
  "Genesis", "Exodus", "Leviticus", "Numbers", "Deuteronomy", "Joshua", "Judges", "Ruth",
  "1 Samuel", "2 Samuel", "1 Kings", "2 Kings", "1 Chronicles", "2 Chronicles", "Ezra",
  "Nehemiah", "Esther", "Job", "Psalms", "Proverbs", "Ecclesiastes", "Song of Songs",
  "Isaiah", "Jeremiah", "Lamentations", "Ezekiel", "Daniel", "Hosea", "Joel", "Amos",
  "Obadiah", "Jonah", "Micah", "Nahum", "Habakkuk", "Zephaniah", "Haggai", "Zechariah", "Malachi",
];
const NT_BOOKS = [
  "Matthew", "Mark", "Luke", "John", "Acts", "Romans", "1 Corinthians", "2 Corinthians",
  "Galatians", "Ephesians", "Philippians", "Colossians", "1 Thessalonians", "2 Thessalonians",
  "1 Timothy", "2 Timothy", "Titus", "Philemon", "Hebrews", "James", "1 Peter", "2 Peter",
  "1 John", "2 John", "3 John", "Jude", "Revelation",
];
const MORE_THEMES = [
  "Doubt", "Loneliness", "Forgiveness", "Hope", "Patience", "Identity",
  "Shame", "Waiting", "Provision", "Rest", "Courage", "Gratitude",
  "Purpose", "Healing", "Temptation", "Peace",
];

export function TruthSearchDemo() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const washY = useTransform(scrollYProgress, [0, 1], [prefersReducedMotion ? 0 : -24, prefersReducedMotion ? 0 : 28]);

  const [active, setActive] = useState<Struggle>("anxiety");
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const entry = truthEntries[active];
  const bookNote = entry.book.replace(/\s*—\s*/g, ", ");
  const audienceNote = entry.audience.replace(/\s*—\s*/g, ", ");
  const placeholder = STRUGGLE_PROMPTS[active];

  // Match query to struggle keywords
  useEffect(() => {
    if (!query.trim()) return;
    const q = query.toLowerCase();
    const match = struggles.find((s) => s.keywords.some((k) => q.includes(k)));
    if (match) setActive(match.key);
  }, [query]);

  return (
    <section
      ref={sectionRef}
      id="truth"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#FAF8F3] py-16 md:py-24"
      aria-labelledby="truth-title"
    >
      {/* Sunlit ambient gradient mesh glows drifting softly with scroll */}
      <motion.div
        aria-hidden="true"
        style={{ y: washY }}
        className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10"
      >
        {/* Soft Sky-to-Lavender glow (~45% opacity) behind the right-side verse card */}
        <div
          className="pointer-events-none absolute right-[2%] top-[10%] h-[480px] w-[540px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(60% 58% at 45% 45%, rgba(220, 234, 254, 0.52) 0%, rgba(235, 229, 252, 0.45) 52%, transparent 80%)",
          }}
        />
        {/* Faint Warm Peach/Amber glow (~35% opacity) warming the bottom-left theme & book pills */}
        <div
          className="pointer-events-none absolute -left-[4%] bottom-[6%] h-[420px] w-[460px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(58% 58% at 46% 52%, rgba(251, 234, 214, 0.42) 0%, rgba(251, 234, 214, 0.22) 55%, transparent 82%)",
          }}
        />
      </motion.div>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-16 px-6 md:px-10 lg:grid-cols-2 lg:items-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-truth)] px-3 py-1 font-sans text-xs font-medium uppercase tracking-[0.1em] text-primary-foreground shadow-[var(--shadow-soft)]"
          >
            <Sparkles className="h-3 w-3" /> Truth Search
          </motion.span>
          <motion.h2
            id="truth-title"
            variants={fadeUp}
            className="mt-4 text-balance font-serif text-3xl font-medium leading-[1.14] tracking-[-0.015em] text-foreground md:text-[42px]"
          >
            Truth before noise.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 max-w-lg font-sans text-lg leading-relaxed text-muted-foreground">
            Find verbatim Scripture for anxiety, fear, grief, anger, and more. Read the whole truth in context and keep Saved Bookmarks for offline return.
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
                onChange={(e) => setQuery(e.target.value)}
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
                  onClick={() => {
                    setActive(s.key);
                    setQuery("");
                  }}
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

          {/* Quick-jump explorer */}
          <motion.div variants={fadeUp} className="mt-8 space-y-3">
            <div className="flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              <BookMarked className="h-3.5 w-3.5 text-truth" />
              Explore by book
            </div>
            <BookRow label="Old Testament" books={OT_BOOKS} variant="ot" />
            <BookRow label="New Testament" books={NT_BOOKS} variant="nt" />
            <div className="pt-1">
              <div className="mb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                More themes
              </div>
              <PillRow items={MORE_THEMES} initial={6} variant="theme" />
            </div>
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
              transition={{ duration: 0.55, ease: SELAH_EASE }}
              className="space-y-4"
            >
              <Layer icon={<BookOpen className="h-3.5 w-3.5" />} tone="truth" label="Verse">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-truth">{entry.reference}</div>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="group inline-flex items-center gap-1 text-[11px] font-medium text-truth/80 transition-all duration-300 ease-out hover:text-truth"
                  >
                    Read full passage{" "}
                    <ArrowRight className="h-3 w-3 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" />
                  </a>
                </div>
                <p className="mt-3 text-pretty font-serif text-lg font-normal leading-relaxed tracking-[-0.005em] text-foreground md:text-[19px]">
                  "{entry.verse}"
                </p>
              </Layer>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ContextCard
                  icon={<BookOpen className="h-3.5 w-3.5" />}
                  tone="truth"
                  label="About the book"
                  body={bookNote}
                />
                <ContextCard
                  icon={<Users className="h-3.5 w-3.5" />}
                  tone="primary"
                  label="Written to"
                  body={audienceNote}
                />
              </div>

              <p className="flex items-start gap-2 rounded-xl border border-[#1F1C18]/[0.06] bg-white/75 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground shadow-[0_8px_30px_rgb(31,28,24,0.03)] backdrop-blur-md">
                <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-truth" aria-hidden />
                <span>
                  UI available in English, Suomi (Finnish), and Tagalog (Filipino), separate from
                  multiple verified Bible translations with offline caching.
                </span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function BookRow({
  label,
  books,
  variant,
}: {
  label: string;
  books: string[];
  variant: "ot" | "nt";
}) {
  const dot = variant === "ot" ? "bg-journal" : "bg-truth";
  return (
    <div>
      <div className="mb-1.5 flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.1em] text-muted-foreground/80">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        {label}
      </div>
      <PillRow items={books} initial={6} variant={variant} />
    </div>
  );
}

function PillRow({
  items,
  initial,
  variant,
}: {
  items: string[];
  initial: number;
  variant: "ot" | "nt" | "theme";
}) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? items : items.slice(0, initial);
  const hidden = items.length - initial;

  const common =
    "rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] focus-visible:outline-none focus-visible:ring-2";
  const styles = {
    ot: `${common} border-journal/35 bg-journal/10 text-foreground/80 hover:border-journal/60 hover:bg-journal/20 hover:text-foreground focus-visible:ring-journal/40`,
    nt: `${common} border-truth/35 bg-truth/10 text-truth hover:border-truth/60 hover:bg-truth/20 focus-visible:ring-truth/40`,
    theme: `${common} border-prayer/30 bg-prayer/10 text-prayer hover:border-prayer/55 hover:bg-prayer/20 focus-visible:ring-prayer/40`,
  }[variant];

  const toggle = {
    ot: `${common} border-journal/60 bg-journal/20 text-foreground`,
    nt: `${common} border-truth/60 bg-truth/20 text-truth`,
    theme: `${common} border-prayer/60 bg-prayer/20 text-prayer`,
  }[variant];

  return (
    <div className="flex flex-wrap gap-1.5">
      {visible.map((item) => (
        <button
          key={item}
          type="button"
          onClick={(e) => e.preventDefault()}
          title="Open in the full app"
          className={styles}
        >
          {item}
        </button>
      ))}
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className={`${toggle} inline-flex items-center gap-1`}
        >
          {expanded ? "Show less" : `+${hidden} more`}
          <ChevronDown
            className={`h-3 w-3 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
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
    tone === "truth"
      ? "text-truth border-l-truth"
      : tone === "prayer"
      ? "text-prayer border-l-prayer"
      : "text-primary border-l-primary";
  const tintBg =
    tone === "truth"
      ? "bg-white/80"
      : tone === "prayer"
      ? "bg-white/80"
      : "bg-white/80";
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-[#1F1C18]/[0.06] border-l-[3px] p-6 shadow-[0_8px_30px_rgb(31,28,24,0.04)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgb(31,28,24,0.07)] ${toneClass} ${tintBg}`}
    >
      <div className={`flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.1em] ${toneClass}`}>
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
  const accent = {
    truth: "before:bg-gradient-to-r before:from-truth/70 before:to-truth/0",
    primary: "before:bg-gradient-to-r before:from-primary/70 before:to-primary/0",
    prayer: "before:bg-gradient-to-r before:from-prayer/70 before:to-prayer/0",
  }[tone];
  return (
    <div
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#1F1C18]/[0.06] bg-white/80 p-5 shadow-[0_8px_30px_rgb(31,28,24,0.04)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgb(31,28,24,0.07)] before:absolute before:inset-x-0 before:top-0 before:h-0.5 ${accent}`}
    >
      <div className="flex items-center gap-2">
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-md ${toneClass}`}>
          {icon}
        </span>
        <span className="whitespace-nowrap font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-foreground/70">
          {label}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/80">{body}</p>
    </div>
  );
}
