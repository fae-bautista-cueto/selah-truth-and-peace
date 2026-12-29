import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { MapPin, HandHeart, CheckCircle2, Users, Bookmark, Sparkles, ArrowRight, X } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import {
  prayerMarkers,
  prayerStats,
  samplePrayers,
  categoryTone,
  type PrayerCategory,
} from "@/lib/landing/mock-data";
import { WorldMap, WORLD_MAP_DIMENSIONS } from "./world-map";

const REGION_SAMPLE_PRAYERS: Record<string, string> = {
  us: "Praying for peace before a hospital visit tomorrow. I keep imagining the worst.",
  br: "My son hasn't spoken to me in months. Asking for softening on both sides.",
  uk: "Walking through a season of grief and doubt. Pray I'd be honest with God instead of hiding.",
  ng: "Starting over after a tough season financially. Praying for steady provision for our family.",
  in: "Waiting on test results for my dad this week. Asking for strength and calm while we wait.",
  ph: "Trying to hold onto faith when prayers feel unanswered. Grateful for anyone standing with me.",
  kr: "Recovering from burnout and health struggles. Asking for steady healing one day at a time.",
  au: "Two job offers, one big move. I don't want to make this decision out of fear.",
  mx: "Praying for unity and patience in our home during a stressful month.",
  ca: "First year after losing my grandmother. Asking for quiet comfort tonight.",
  za: "Praying for my sister's recovery after surgery — grateful for every small sign of progress.",
  ke: "Trusting God for tuition and rent this term. Asking for peace and open doors.",
  de: "Rebuilding my faith after years away. Praying for honest community around me.",
  es: "At a crossroads with work and calling. Asking for clarity for the next right step.",
  eg: "My mind won't slow down at night. Praying for real rest and trust.",
  id: "Praying for my mom's health and energy as she starts a new treatment.",
};

const CATEGORIES: PrayerCategory[] = [
  "Anxiety",
  "Family",
  "Faith",
  "Healing",
  "Provision",
  "Direction",
];

// Curated arcs — suggest a global prayer network without becoming a mesh.
const CONNECTIONS: [string, string][] = [
  ["us", "br"],
  ["us", "uk"],
  ["uk", "ng"],
  ["ng", "in"],
  ["in", "ph"],
  ["ph", "kr"],
  ["kr", "au"],
  ["br", "ng"],
];


export function PrayerMap() {
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<PrayerCategory | null>(null);

  const selectedMarker = active ? prayerMarkers.find((m) => m.id === active) ?? null : null;
  const selectedPrayerBody = selectedMarker
    ? REGION_SAMPLE_PRAYERS[selectedMarker.id] ??
      samplePrayers.find((p) => p.category === selectedMarker.category)?.body ??
      "Asking for peace, wisdom, and strength for the week ahead."
    : null;

  return (
    <section id="prayer-map" className="relative scroll-mt-20 py-14 md:py-16" aria-labelledby="map-title">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-prayer)] px-3 py-1 font-sans text-xs font-medium uppercase tracking-[0.1em] text-primary-foreground shadow-[var(--shadow-soft)]"
          >
            <MapPin className="h-3 w-3" /> Prayer Map
          </motion.span>
          <motion.h2
            id="map-title"
            variants={fadeUp}
            className="mt-4 font-serif text-3xl font-medium leading-[1.14] tracking-[-0.015em] text-foreground md:text-[42px]"
          >
            Prayer around the world.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 font-sans text-lg leading-relaxed text-muted-foreground">
            See what people across the globe are carrying — and praying for.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mt-12"
        >
          <div className="glass relative overflow-hidden rounded-3xl shadow-[var(--shadow-soft)]" style={{ aspectRatio: `${WORLD_MAP_DIMENSIONS.width} / ${WORLD_MAP_DIMENSIONS.height}` }}>
            {/* tint wash */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-50"
              style={{
                background:
                  "radial-gradient(50% 50% at 30% 30%, rgba(235, 229, 252, 0.35), transparent 70%), radial-gradient(42% 42% at 80% 70%, rgba(220, 234, 254, 0.35), transparent 70%)",
              }}
            />

            <WorldMap
              className="absolute inset-0 h-full w-full text-foreground/40"
              connections={(project) => (
                <>
                  {CONNECTIONS.map(([aId, bId], i) => {
                    const a = prayerMarkers.find((m) => m.id === aId);
                    const b = prayerMarkers.find((m) => m.id === bId);
                    if (!a || !b) return null;
                    const pa = project(a.coordinates);
                    const pb = project(b.coordinates);
                    if (!pa || !pb) return null;
                    const [x1, y1] = pa;
                    const [x2, y2] = pb;
                    // Lift the control point above the midpoint for a gentle arc.
                    const mx = (x1 + x2) / 2;
                    const my = (y1 + y2) / 2;
                    const dx = x2 - x1;
                    const dy = y2 - y1;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    const lift = Math.min(140, dist * 0.35);
                    const cx = mx;
                    const cy = my - lift;
                    const d = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
                    const pathId = `prayer-arc-${i}`;
                    const dashDur = 8 + (i % 4) * 2;
                    const dotDur = 6 + (i % 3) * 1.5;
                    return (
                      <g key={`${aId}-${bId}`}>
                        <path
                          id={pathId}
                          d={d}
                          fill="none"
                          stroke="currentColor"
                          strokeOpacity={0.35}
                          strokeWidth={0.8}
                          strokeLinecap="round"
                          strokeDasharray="3 5"
                        >
                          <animate
                            attributeName="stroke-dashoffset"
                            from="0"
                            to="-16"
                            dur={`${dashDur}s`}
                            repeatCount="indefinite"
                          />
                        </path>
                        <circle r={1.6} fill="currentColor" fillOpacity={0.85}>
                          <animateMotion dur={`${dotDur}s`} repeatCount="indefinite" path={d} />
                        </circle>
                      </g>
                    );
                  })}
                </>
              )}

              markers={(project) => (
                <>
                  {prayerMarkers.map((m) => {
                    const p = project(m.coordinates);
                    if (!p) return null;
                    const [px, py] = p;
                    const xPct = (px / WORLD_MAP_DIMENSIONS.width) * 100;
                    const yPct = (py / WORLD_MAP_DIMENSIONS.height) * 100;
                    const isActive = active === m.id;
                    const isHover = hover === m.id;
                    const dim = categoryFilter && categoryFilter !== m.category;
                    const size = 10 + Math.min(20, m.count / 30);
                    const tone = categoryTone[m.category];
                    return (
                      <button
                        key={m.id}
                        onClick={() => setActive(active === m.id ? null : m.id)}
                        onMouseEnter={() => setHover(m.id)}
                        onMouseLeave={() => setHover(null)}
                        className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 transition-opacity ${dim ? "opacity-25" : "opacity-100"}`}
                        style={{ left: `${xPct}%`, top: `${yPct}%` }}
                        aria-label={`${m.country} — ${m.count} prayers about ${m.category}`}
                      >
                        <span
                          aria-hidden
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
                          style={{
                            width: size * 3,
                            height: size * 3,
                            background: `radial-gradient(circle, ${tone.hex} 0%, transparent 70%)`,
                            opacity: 0.55,
                          }}
                        />
                        <span
                          aria-hidden
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full animate-selah-pulse"
                          style={{ width: size, height: size, backgroundColor: tone.hex, opacity: 0.35 }}
                        />
                        <span
                          className={`block rounded-full ring-2 ring-background transition-all ${
                            isActive ? "scale-125 shadow-[0_0_0_4px_oklch(0.62_0.19_268/0.25)]" : ""
                          }`}
                          style={{ width: size, height: size, backgroundColor: tone.hex }}
                        />
                        {(isHover || isActive) && (
                          <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground/90 px-2.5 py-1 text-[10px] font-medium text-background shadow-md">
                            {m.country} · {m.category} · {m.count}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </>
              )}
            />
          </div>

          {/* Category legend */}
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {CATEGORIES.map((c) => {
              const isActive = categoryFilter === c;
              const tone = categoryTone[c];
              return (
                <button
                  key={c}
                  onClick={() => setCategoryFilter(isActive ? null : c)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-all ${
                    isActive
                      ? "border-foreground/20 bg-foreground/5 text-foreground"
                      : "border-border bg-background/50 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: tone.hex }}
                  />
                  {c}
                </button>
              );
            })}
          </div>

          {/* Sample prayer preview for tapped dot/region */}
          <AnimatePresence mode="wait">
            {selectedMarker && selectedPrayerBody ? (
              <motion.div
                key={selectedMarker.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mx-auto mt-5 max-w-xl rounded-2xl border border-border bg-background/85 p-4 text-left shadow-[var(--shadow-soft)] backdrop-blur"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      Sample prayer preview
                    </span>
                    <span className="text-xs font-medium text-foreground">
                      {selectedMarker.country}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      · {selectedMarker.category} · {selectedMarker.count} praying
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActive(null)}
                    aria-label="Close prayer preview"
                    className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-foreground/85">
                  &ldquo;{selectedPrayerBody}&rdquo;
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>Preview of what the live global prayer community looks like.</span>
                  <a
                    href="#waitlist"
                    onClick={(e) => {
                      const target = document.getElementById("waitlist");
                      if (target) {
                        e.preventDefault();
                        target.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="group inline-flex items-center gap-1 font-medium text-primary transition-all duration-300 ease-out hover:underline underline-offset-4"
                  >
                    Join early access{" "}
                    <ArrowRight
                      className="h-3 w-3 transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
                      aria-hidden
                    />
                  </a>
                </div>
              </motion.div>
            ) : (
              <p key="map-hint" className="mt-3 text-center text-xs text-muted-foreground">
                Tap any glowing dot on the map to preview a sample prayer from that region.
              </p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Separator between the map and the personal-stats preview */}
        <div className="mt-12 flex items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-border" />
          <span className="h-1.5 w-1.5 rounded-full bg-border" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent via-border to-border" />
        </div>

        {/* Personal stats */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mt-8 overflow-hidden rounded-3xl border border-border bg-background/70 p-6 shadow-[var(--shadow-soft)] backdrop-blur md:p-10"
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/5 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-truth/5 blur-3xl" />

          <motion.div variants={fadeUp} className="relative mb-8 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.1em] text-primary">
              <Sparkles className="h-2.5 w-2.5" />
              Preview
            </span>
            <h3 className="mt-3 font-serif text-2xl font-medium tracking-[-0.015em] text-foreground md:text-4xl">
              Your faith journey, in numbers
            </h3>
            <p className="mt-3 max-w-md font-sans text-sm text-muted-foreground md:text-base">
              Sample data — a glimpse of what your own dashboard will look like once you're in.
            </p>
          </motion.div>
          <div className="relative grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">

            <StatCard
              icon={<Users className="h-5 w-5" />}
              hex="#4F6BF6"
              label="People praying for me"
              value={prayerStats.prayingForMe}
              featured
            />
            <StatCard
              icon={<Bookmark className="h-5 w-5" />}
              hex="#D98A4E"
              label="Saved verses"
              value={prayerStats.savedVerses}
              featured
            />
            <StatCard
              icon={<HandHeart className="h-4 w-4" />}
              hex="#7C6FF0"
              label="Prayers requested"
              value={prayerStats.requested}
            />
            <StatCard
              icon={<CheckCircle2 className="h-4 w-4" />}
              hex="#3E9A74"
              label="Prayers answered"
              value={prayerStats.answered}
            />
          </div>

          <div className="relative mt-6 flex justify-center border-t border-border/70 pt-5 text-center">
            <a
              href="#waitlist"
              onClick={(e) => {
                const target = document.getElementById("waitlist");
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all duration-300 ease-out hover:text-primary/80 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              Join to unlock your own dashboard{" "}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
                aria-hidden
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  hex,
  label,
  value,
  suffix,
  featured,
}: {
  icon: React.ReactNode;
  hex: string;
  label: string;
  value: number;
  suffix?: string;
  featured?: boolean;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className={`relative overflow-hidden rounded-2xl border border-dashed p-4 md:p-5 ${
        featured
          ? "col-span-1 border-foreground/20 bg-background/70 shadow-[var(--shadow-soft)] backdrop-blur md:col-span-2"
          : "col-span-1 border-border bg-background/40 backdrop-blur"
      }`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl"
        style={{ background: `radial-gradient(circle, ${hex} 0%, transparent 70%)`, opacity: featured ? 0.28 : 0.16 }}
      />
      <span className="relative inline-grid place-items-center">
        {/* soft radial glow behind the icon */}
        <span
          aria-hidden
          className={`absolute rounded-full blur-md ${featured ? "h-12 w-12" : "h-10 w-10"}`}
          style={{ background: `radial-gradient(circle, ${hex} 0%, transparent 70%)`, opacity: 0.65 }}
        />
        <span
          className={`relative grid place-items-center rounded-xl ${featured ? "h-10 w-10" : "h-8 w-8"}`}
          style={{
            color: hex,
            backgroundColor: `color-mix(in oklab, ${hex} 16%, transparent)`,
            boxShadow: `inset 0 0 0 1px color-mix(in oklab, ${hex} 35%, transparent)`,
          }}
        >
          {icon}
        </span>
      </span>
      <div
        className={`relative mt-3 font-sans font-semibold tabular-nums tracking-tight ${
          featured
            ? "text-3xl text-foreground md:mt-4 md:text-4xl"
            : "text-xl text-foreground/70 md:text-2xl"
        }`}
      >
        <CountUp value={value} />
        {suffix}
      </div>
      <div
        className={`relative mt-1 ${
          featured ? "text-xs font-medium text-foreground/70 md:text-sm" : "text-[11px] text-muted-foreground"
        }`}
      >
        {label}
      </div>
    </motion.div>
  );
}



function CountUp({ value }: { value: number }) {
  const mv = useMotionValue(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.textContent = value.toLocaleString();
      return;
    }
    const controls = animate(mv, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString();
      },
    });
    return () => controls.stop();
  }, [value, mv]);

  return <span ref={ref}>0</span>;
}
