import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, animate } from "framer-motion";
import { Send, MapPin, HandHeart, CheckCircle2, Globe2, Flame } from "lucide-react";
import { toast } from "sonner";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { prayerMarkers, prayerStats, samplePrayers } from "@/lib/landing/mock-data";
import { PrayerActions } from "./prayer-actions";
import { WorldMap } from "./world-map";

type Card = {
  id: string;
  country?: string;
  category: string;
  body: string;
  praying: number;
  fresh?: boolean;
};

const CATEGORIES = ["Anxiety", "Family", "Faith", "Healing", "Provision", "Direction"];

export function PrayerMap() {
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [cards, setCards] = useState<Card[]>(
    samplePrayers.map((p, i) => ({ id: `seed-${i}`, ...p })),
  );
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [body, setBody] = useState("");
  const [pulseId, setPulseId] = useState<string | null>(null);
  const [extraMarker, setExtraMarker] = useState<{ x: number; y: number; id: string } | null>(null);

  const filtered = useMemo(() => {
    if (!active) return cards;
    const marker = prayerMarkers.find((m) => m.id === active);
    if (!marker) return cards;
    return cards.filter((c) => !c.country || c.country === marker.country);
  }, [active, cards]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    const id = `live-${Date.now()}`;
    const x = 15 + Math.random() * 70;
    const y = 25 + Math.random() * 55;
    setCards((c) => [{ id, category, body: body.trim(), praying: 1, fresh: true }, ...c]);
    setExtraMarker({ x, y, id });
    setPulseId(id);
    setBody("");
    toast("Demo only — your real requests stay private.", { duration: 3000 });
    setTimeout(() => setPulseId(null), 3500);
    setTimeout(() => setExtraMarker(null), 6000);
  }

  return (
    <section id="prayer-map" className="relative py-24 md:py-32" aria-labelledby="map-title">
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
            className="inline-flex items-center gap-2 rounded-full bg-[var(--gradient-prayer)] px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary-foreground shadow-[var(--shadow-soft)]"
          >
            <MapPin className="h-3 w-3" /> The Prayer Map
          </motion.span>
          <motion.h2
            id="map-title"
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Prayer around the world.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted-foreground">
            See what people across the globe are carrying. Tap a country to read prayers from there.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="glass relative aspect-[16/10] overflow-hidden rounded-3xl shadow-[var(--shadow-soft)]">
              {/* tint wash */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background:
                    "radial-gradient(50% 50% at 30% 30%, oklch(0.55 0.24 295 / 0.18), transparent 70%), radial-gradient(40% 40% at 80% 70%, oklch(0.62 0.19 268 / 0.18), transparent 70%)",
                }}
              />
              {/* World map */}
              <WorldMap className="absolute inset-0 h-full w-full text-foreground/25" />

              {prayerMarkers.map((m) => {
                const isActive = active === m.id;
                const isHover = hover === m.id;
                const size = 10 + Math.min(20, m.count / 30);
                return (
                  <button
                    key={m.id}
                    onClick={() => setActive(active === m.id ? null : m.id)}
                    onMouseEnter={() => setHover(m.id)}
                    onMouseLeave={() => setHover(null)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${m.x}%`, top: `${m.y}%` }}
                    aria-label={`${m.country} — ${m.count} prayers`}
                  >
                    <span
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-prayer/40 animate-selah-pulse"
                      style={{ width: size, height: size }}
                    />
                    <span
                      className={`block rounded-full ring-2 ring-background transition-all ${
                        isActive
                          ? "scale-125 bg-gradient-to-br from-primary to-prayer shadow-[0_0_0_4px_oklch(0.62_0.19_268/0.25)]"
                          : "bg-prayer"
                      }`}
                      style={{ width: size, height: size }}
                    />
                    {(isHover || isActive) && (
                      <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-foreground/90 px-2.5 py-1 text-[10px] font-medium text-background shadow-md">
                        {m.country} · {m.category} · {m.count}
                      </span>
                    )}
                  </button>
                );
              })}

              {extraMarker && (
                <span
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${extraMarker.x}%`, top: `${extraMarker.y}%` }}
                >
                  <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-success/50 animate-selah-pulse" />
                  <span className="block h-3 w-3 rounded-full bg-success ring-2 ring-background" />
                </span>
              )}
            </div>

            {/* Submit form */}
            <form onSubmit={submit} className="glass mt-4 rounded-2xl p-4 shadow-[var(--shadow-soft)]">
              <div className="flex flex-col gap-2 sm:flex-row">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-10 rounded-full border border-border bg-background/70 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-prayer/30"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  type="text"
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Share a request — we'll pray with you…"
                  className="h-10 flex-1 rounded-full border border-border bg-background/70 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-prayer/30"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[var(--gradient-prayer)] px-4 text-sm font-medium text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02]"
                >
                  <Send className="h-3.5 w-3.5" /> Post
                </button>
              </div>
            </form>
          </motion.div>

          <div className="space-y-3">
            {active && (
              <button
                onClick={() => setActive(null)}
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                ← Clear filter ({prayerMarkers.find((m) => m.id === active)?.country})
              </button>
            )}
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <PrayerCard key={p.id} {...p} pulse={pulseId === p.id} />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Dashboard tally */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12"
        >
          <motion.div variants={fadeUp} className="mb-5 text-center">
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Your faith journey, in numbers
            </span>
          </motion.div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
            <StatCard
              icon={<HandHeart className="h-4 w-4" />}
              tone="prayer"
              label="Prayers requested"
              value={prayerStats.requested}
            />
            <StatCard
              icon={<CheckCircle2 className="h-4 w-4" />}
              tone="success"
              label="Prayers answered"
              value={prayerStats.answered}
            />
            <StatCard
              icon={<Globe2 className="h-4 w-4" />}
              tone="truth"
              label="Countries praying"
              value={prayerStats.countries}
            />
            <StatCard
              icon={<Flame className="h-4 w-4" />}
              tone="primary"
              label="Praying right now"
              value={prayerStats.prayingNow}
              live
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  tone,
  label,
  value,
  live,
}: {
  icon: React.ReactNode;
  tone: "prayer" | "success" | "truth" | "primary";
  label: string;
  value: number;
  live?: boolean;
}) {
  const toneClass = {
    prayer: "bg-prayer/10 text-prayer",
    success: "bg-success/15 text-success",
    truth: "bg-truth/10 text-truth",
    primary: "bg-primary/10 text-primary",
  }[tone];

  return (
    <motion.div
      variants={fadeUp}
      className="glass rounded-2xl p-5 shadow-[var(--shadow-soft)]"
    >
      <div className="flex items-center justify-between">
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${toneClass}`}>{icon}</span>
        {live && (
          <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-success">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
              <span className="relative rounded-full bg-success" style={{ width: 8, height: 8 }} />
            </span>
            Live
          </span>
        )}
      </div>
      <div className="mt-4 font-display text-2xl font-semibold md:text-3xl">
        <CountUp value={value} />
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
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

function PrayerCard({
  category,
  body,
  praying,
  fresh,
  pulse,
  country,
}: Card & { pulse?: boolean }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: fresh ? 0.96 : 1 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
      className={`glass rounded-2xl p-5 shadow-[var(--shadow-soft)] ${pulse ? "ring-2 ring-success/50" : ""}`}
    >
      <div className="flex items-center gap-2">
        <span className="inline-block rounded-full bg-prayer/10 px-2.5 py-0.5 text-xs font-medium text-prayer">
          {category}
        </span>
        {country && <span className="text-xs text-muted-foreground">· {country}</span>}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-foreground/85">"{body}"</p>
      <PrayerActions initialPraying={praying} />
    </motion.div>
  );
}
