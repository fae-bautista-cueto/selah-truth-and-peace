import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CalendarCheck, Eye, Handshake, Heart, Info, Lock, MessageCircle, Sparkles, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Close as PopoverClose } from "@radix-ui/react-popover";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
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


  return (
    <section id="wall" className="relative scroll-mt-20 overflow-hidden py-14 md:py-20" aria-labelledby="wall-title">
      {/* Rainbow / dawn-sky backdrop — Noah's covenant motif */}
      <RainbowBackdrop />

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
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground/80 shadow-[var(--shadow-soft)] backdrop-blur"
          >
            <RainbowDot />
            Prayer Board
          </motion.span>
          <motion.h2
            id="wall-title"
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            No account needed to witness and pray.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted-foreground">
            See what people are carrying — and pray with them in one tap. Honest, anonymous, and
            free of agendas hiding in the background.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 flex flex-wrap items-center justify-center gap-1.5 text-sm italic text-muted-foreground/80"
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
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-primary">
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
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-[var(--shadow-elegant)] transition-transform hover:scale-[1.02]"
          >
            Join early access to add yours <ArrowRight className="h-3.5 w-3.5" />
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
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.32) }}
      className="glass relative flex flex-col rounded-2xl p-5 shadow-[var(--shadow-soft)]"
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
            "conic-gradient(from 180deg, oklch(0.55 0.21 263), oklch(0.62 0.19 268), oklch(0.55 0.24 295), oklch(0.7 0.15 160), oklch(0.78 0.15 70), oklch(0.55 0.21 263))",
        }}
      />
      <Sparkles className="relative h-2 w-2 text-background mix-blend-overlay" />
    </span>
  );
}

function RainbowBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Dawn sky wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.98 0.02 80 / 0.8) 0%, oklch(0.96 0.03 280 / 0.55) 45%, transparent 100%)",
        }}
      />
      {/* Soft watercolor rainbow arc */}
      <svg
        className="absolute left-1/2 top-0 -translate-x-1/2"
        width="1400"
        height="700"
        viewBox="0 0 1400 700"
        fill="none"
      >
        <defs>
          <linearGradient id="arc-truth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.21 263)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="oklch(0.55 0.21 263)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arc-prayer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.24 295)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="oklch(0.55 0.24 295)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arc-primary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.62 0.19 268)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="oklch(0.62 0.19 268)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arc-success" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.7 0.15 160)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="oklch(0.7 0.15 160)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arc-journal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.15 70)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="oklch(0.78 0.15 70)" stopOpacity="0" />
          </linearGradient>
          <filter id="soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <g filter="url(#soft)">
          <path d="M 100 700 A 600 600 0 0 1 1300 700" stroke="url(#arc-truth)" strokeWidth="36" fill="none" />
          <path d="M 140 700 A 560 560 0 0 1 1260 700" stroke="url(#arc-prayer)" strokeWidth="34" fill="none" />
          <path d="M 180 700 A 520 520 0 0 1 1220 700" stroke="url(#arc-primary)" strokeWidth="32" fill="none" />
          <path d="M 220 700 A 480 480 0 0 1 1180 700" stroke="url(#arc-success)" strokeWidth="30" fill="none" />
          <path d="M 260 700 A 440 440 0 0 1 1140 700" stroke="url(#arc-journal)" strokeWidth="28" fill="none" />
        </g>
      </svg>
      {/* bottom fade into page */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
