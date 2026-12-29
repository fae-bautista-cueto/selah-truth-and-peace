import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowRight, CalendarCheck, Eye, Handshake, Heart, Info, Lock, MessageCircle, Sparkles, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Close as PopoverClose } from "@radix-ui/react-popover";
import { fadeUp, SELAH_EASE, stagger, useSafeReducedMotion, viewportOnce } from "@/lib/landing/animations";
import {
  samplePrayers,
  livePrayerTicker,
  categoryTone,
  type PrayerCategory,
} from "@/lib/landing/mock-data";
import { PrayerActions } from "./prayer-actions";

const FILTERS: ("All" | PrayerCategory)[] = [
  "All",
  "Anxiety",
  "Grief",
  "Healing",
  "Provision",
  "Faith",
  "Family",
  "Direction",
];

export function OpenWall() {
  const [filter, setFilter] = useState<"All" | PrayerCategory>("All");
  const [tick, setTick] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % livePrayerTicker.length), 5200);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? samplePrayers : samplePrayers.filter((p) => p.category === filter)),
    [filter],
  );

  useEffect(() => {
    setExpanded(false);
  }, [filter]);

  const cards = expanded ? filtered : filtered.slice(0, 6);
  const hiddenCount = filtered.length - cards.length;

  const ticker = livePrayerTicker[tick];


  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="wall" className="relative isolate scroll-mt-20 overflow-hidden py-16 md:py-24" aria-labelledby="wall-title">
      {/* Muted pastel rainbow / dawn-sky backdrop — Noah's covenant motif with soft scroll parallax */}
      <RainbowBackdrop sectionRef={sectionRef} />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 px-3 py-1 font-sans text-xs font-medium uppercase tracking-[0.1em] text-foreground/80 shadow-[var(--shadow-soft)] backdrop-blur"
          >
            <RainbowDot />
            Prayer Board
          </motion.span>
          <motion.h2
            id="wall-title"
            variants={fadeUp}
            className="mt-4 font-serif text-3xl font-medium leading-[1.14] tracking-[-0.015em] text-foreground md:text-[42px]"
          >
            No account needed to witness and pray.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 font-sans text-lg leading-relaxed text-muted-foreground">
            See what people are carrying — and pray with them in one tap. Honest, anonymous, and
            free of agendas hiding in the background.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 flex flex-wrap items-center justify-center gap-1.5 font-serif text-sm italic text-muted-foreground/90"
          >
            <span>&ldquo;I have set my rainbow in the clouds.&rdquo; — Genesis 9:13</span>
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  aria-label="Why the rainbow?"
                  className="inline-grid h-5 w-5 place-items-center rounded-full border border-border bg-background/80 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Info className="h-3 w-3" aria-hidden />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="center"
                className="w-72 rounded-2xl text-left not-italic"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                    Why the rainbow?
                  </span>
                  <PopoverClose
                    aria-label="Close"
                    className="rounded-full p-0.5 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </PopoverClose>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  In Genesis 9, God sets a rainbow in the clouds as the sign of his covenant with
                  Noah — a promise never again to flood the earth. It marks the moment the sky
                  clears and something is said in the open, for everyone to see.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  That&rsquo;s why Selah uses it here: nothing hidden, nothing gated — just honest
                  prayer and kept promises.
                </p>
              </PopoverContent>
            </Popover>
          </motion.p>
        </motion.div>

        {/* Preview ticker */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 rounded-full border border-border bg-background/70 px-4 py-2 text-xs text-muted-foreground shadow-[var(--shadow-soft)] backdrop-blur"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-primary">
            Preview
          </span>
          <span className="relative block h-4 flex-1 overflow-hidden text-center">
            <AnimatePresence mode="wait">
              <motion.span
                key={tick}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 block truncate leading-4"
              >
                <span className="font-medium text-foreground/80">{ticker.who}</span> {ticker.action}
              </motion.span>
            </AnimatePresence>
          </span>

        </motion.div>

        {/* Filters */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {FILTERS.map((f) => {
            const isActive = f === filter;
            const tone = f !== "All" ? categoryTone[f] : null;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? "border-transparent bg-foreground text-background shadow-[var(--shadow-soft)]"
                    : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                }`}
              >
                {tone && (
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: tone.hex }}
                  />
                )}
                {f}
              </button>
            );
          })}
        </motion.div>

        {/* What the actions mean */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto mt-8 max-w-3xl"
        >
          <div className="flex flex-wrap items-stretch justify-center gap-3 rounded-2xl border border-border/80 bg-background/80 p-4 shadow-[var(--shadow-soft)] backdrop-blur">
            <div className="flex min-w-[140px] flex-1 items-center gap-3 rounded-xl bg-prayer/10 px-3.5 py-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-prayer text-white shadow-sm">
                <Heart className="h-3.5 w-3.5 fill-current" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">Pray</p>
                <p className="text-[11px] leading-snug text-muted-foreground">Adds you to the public count.</p>
              </div>
            </div>
            <div className="flex min-w-[140px] flex-1 items-center gap-3 rounded-xl bg-truth/10 px-3.5 py-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-truth text-white shadow-sm">
                <MessageCircle className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">Encourage</p>
                <p className="text-[11px] leading-snug text-muted-foreground">Short note or reaction.</p>
              </div>
            </div>
            <div className="flex min-w-[140px] flex-1 items-center gap-3 rounded-xl bg-success/10 px-3.5 py-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success text-white shadow-sm">
                <CalendarCheck className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">Commit</p>
                <p className="text-[11px] leading-snug text-muted-foreground">Saves to your prayer list.</p>
              </div>
            </div>
            <div className="flex min-w-[140px] flex-1 items-center gap-3 rounded-xl bg-journal/10 px-3.5 py-3">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-journal text-white shadow-sm">
                <Handshake className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">Connections</p>
                <p className="text-[11px] leading-snug text-muted-foreground">
                  Mutual opt-in only — only if the poster turns it on.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted-foreground">
            <Lock className="h-3 w-3" />
            The Prayer Board stays public and anonymous — no unsolicited DMs, ever. Connections
            happen off the board, and only when both people opt in.
          </p>

        </motion.div>

        {/* Sample preview caption */}
        <div className="mt-6 flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-medium text-primary">
            <Sparkles className="h-3 w-3" aria-hidden />
            Interactive preview — sample prayers showing how the Prayer Board works
          </span>
        </div>

        {/* Wall grid */}
        <motion.div
          layout
          className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >

          <AnimatePresence mode="popLayout">
            {cards.map((p, i) => (
              <WallCard key={`${p.country}-${p.body}`} index={i} {...p} />
            ))}
          </AnimatePresence>
        </motion.div>

        {(hiddenCount > 0 || expanded) && filtered.length > 6 && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/70 px-4 py-2 text-xs font-medium text-foreground/80 shadow-[var(--shadow-soft)] backdrop-blur transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {expanded ? "Show fewer prayers" : `Show ${hiddenCount} more`}
            </button>
          </div>
        )}


        {/* CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 flex flex-col items-center gap-3 text-center"
        >
          <p className="text-sm text-muted-foreground">
            <Eye className="mr-1.5 inline h-3.5 w-3.5 -translate-y-0.5" />
            Anyone can browse the Prayer Board. Only you decide what to share.
          </p>
          <a
            href="#waitlist"
            onClick={(e) => {
              const target = document.getElementById("waitlist");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="group inline-flex items-center gap-1.5 rounded-full bg-[#1F1C18] px-5 py-2.5 font-sans text-sm font-medium text-[#FAF8F3] shadow-[var(--shadow-elegant)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#312C26]"
          >
            Join early access to add yours{" "}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function WallCard({
  category,
  body,
  country,
  praying,
  index,
}: {
  category: string;
  body: string;
  country?: string;
  praying: number;
  index: number;
}) {
  const tone = categoryTone[category as PrayerCategory];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.7, delay: Math.min(index * 0.09, 0.45), ease: SELAH_EASE }}
      className="glass relative flex flex-col rounded-2xl p-5 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)]"
    >
      <div className="flex items-center gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
          style={{
            backgroundColor: tone ? `color-mix(in oklab, ${tone.hex} 12%, transparent)` : undefined,
            color: tone?.hex,
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: tone?.hex }} />
          {category}
        </span>
        {country && <span className="text-xs text-muted-foreground">· {country}</span>}
      </div>
      {index % 3 === 0 && (
        <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-journal/10 px-2 py-0.5 text-[10px] font-medium text-journal">
          <Handshake className="h-3 w-3" />
          Poster is open to connecting
        </p>
      )}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/85">&ldquo;{body}&rdquo;</p>
      <PrayerActions initialPraying={praying} openToConnect={index % 3 === 0} />
    </motion.article>
  );
}

function RainbowDot() {
  return (
    <span className="relative inline-flex h-3 w-3 items-center justify-center">
      <span
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "conic-gradient(from 180deg, #4F6BF6, #7C6FF0, #3E9A74, #D98A4E, #4F6BF6)",
        }}
      />
      <Sparkles className="relative h-2 w-2 text-background mix-blend-overlay" />
    </span>
  );
}

function RainbowBackdrop({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReducedMotion ? 0 : -28, prefersReducedMotion ? 0 : 32],
  );

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Expansive low-opacity muted pastel radial wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(56% 48% at 22% 18%, rgba(251, 234, 214, 0.32), transparent 72%), radial-gradient(52% 48% at 78% 22%, rgba(235, 229, 252, 0.30), transparent 72%), radial-gradient(48% 46% at 52% 58%, rgba(220, 234, 254, 0.24), transparent 72%), radial-gradient(46% 42% at 80% 78%, rgba(223, 242, 232, 0.22), transparent 72%)",
        }}
      />
      {/* Soft watercolor muted pastel rainbow arc with scroll parallax + ambient drift */}
      <motion.div
        style={{ y: parallaxY }}
        className={`absolute inset-x-0 top-0 ${prefersReducedMotion ? "" : "animate-selah-drift"}`}
      >
        <svg
          className="mx-auto block w-[1400px] max-w-none"
          width="1400"
          height="700"
          viewBox="0 0 1400 700"
          fill="none"
        >
          <defs>
            <linearGradient id="arc-truth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4F6BF6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#4F6BF6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="arc-prayer" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7C6FF0" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#7C6FF0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="arc-success" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3E9A74" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#3E9A74" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="arc-journal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D98A4E" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#D98A4E" stopOpacity="0" />
            </linearGradient>
            <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="18" />
            </filter>
          </defs>
          <g filter="url(#soft)">
            <path d="M 100 700 A 600 600 0 0 1 1300 700" stroke="url(#arc-truth)" strokeWidth="36" fill="none" />
            <path d="M 150 700 A 550 550 0 0 1 1250 700" stroke="url(#arc-prayer)" strokeWidth="34" fill="none" />
            <path d="M 200 700 A 500 500 0 0 1 1200 700" stroke="url(#arc-success)" strokeWidth="30" fill="none" />
            <path d="M 250 700 A 450 450 0 0 1 1150 700" stroke="url(#arc-journal)" strokeWidth="28" fill="none" />
          </g>
        </svg>
      </motion.div>
      {/* bottom fade into sanctuary ivory */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FAF8F3] to-transparent" />
    </div>
  );
}
