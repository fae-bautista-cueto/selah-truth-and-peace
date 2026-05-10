import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { prayerMarkers, samplePrayers } from "@/lib/landing/mock-data";

export function PrayerMap() {
  const [active, setActive] = useState<string | null>("in");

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
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-wider text-prayer">
            The Prayer Map
          </motion.span>
          <motion.h2
            id="map-title"
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            Prayer around the world.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted-foreground">
            See what believers are carrying, and pray for someone today.
          </motion.p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="glass relative aspect-[16/10] overflow-hidden rounded-3xl shadow-[var(--shadow-soft)]">
              {/* abstract continents */}
              <svg
                viewBox="0 0 100 60"
                className="absolute inset-0 h-full w-full opacity-30"
                aria-hidden
              >
                <defs>
                  <radialGradient id="g" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stopColor="oklch(0.62 0.19 268)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="oklch(0.62 0.19 268)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="100" height="60" fill="url(#g)" />
                {/* dotted continents */}
                {dotMap.map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r="0.45" fill="oklch(0.27 0.025 256)" opacity="0.45" />
                ))}
              </svg>

              {/* markers */}
              {prayerMarkers.map((m) => {
                const isActive = active === m.id;
                const size = 8 + Math.min(20, m.count / 30);
                return (
                  <button
                    key={m.id}
                    onClick={() => setActive(m.id)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${m.x}%`, top: `${m.y}%` }}
                    aria-label={`${m.country} — ${m.count} prayers`}
                  >
                    <span
                      className="absolute inset-0 rounded-full bg-prayer/40 animate-selah-pulse"
                      style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
                    />
                    <span
                      className={`block rounded-full ring-2 ring-background transition-all ${
                        isActive ? "bg-primary scale-125" : "bg-prayer"
                      }`}
                      style={{ width: size, height: size }}
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="space-y-3">
            <AnimatePresence mode="popLayout">
              {samplePrayers.map((p, i) => (
                <PrayerCard key={p.category + i} {...p} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function PrayerCard({
  category,
  body,
  praying,
}: {
  category: string;
  body: string;
  praying: number;
}) {
  const [count, setCount] = useState(praying);
  const [tapped, setTapped] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
      className="glass rounded-2xl p-5 shadow-[var(--shadow-soft)]"
    >
      <span className="inline-block rounded-full bg-prayer/10 px-2.5 py-0.5 text-xs font-medium text-prayer">
        {category}
      </span>
      <p className="mt-3 text-sm leading-relaxed text-foreground/85">"{body}"</p>
      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={() => {
            if (!tapped) {
              setCount((c) => c + 1);
              setTapped(true);
            }
          }}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
            tapped
              ? "bg-prayer text-primary-foreground"
              : "bg-foreground/5 text-foreground hover:bg-foreground/10"
          }`}
        >
          <Heart className={`h-3.5 w-3.5 ${tapped ? "fill-current" : ""}`} />
          Pray · {count}
        </button>
        <button className="flex items-center gap-1.5 rounded-full bg-foreground/5 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-foreground/10">
          <MessageCircle className="h-3.5 w-3.5" />
          Encourage
        </button>
      </div>
    </motion.div>
  );
}

// minimal abstract continent dots
const dotMap: Array<[number, number]> = [
  [18, 25], [20, 28], [22, 26], [24, 30], [26, 28], [21, 32], [19, 34], [23, 36],
  [28, 38], [26, 42], [29, 46], [31, 50], [33, 54],
  [46, 22], [48, 25], [50, 27], [52, 30], [54, 32], [56, 34],
  [49, 38], [51, 42], [53, 46], [55, 50],
  [62, 30], [65, 33], [68, 36], [70, 40], [66, 44], [70, 48],
  [76, 28], [78, 32], [80, 36], [78, 40],
  [82, 50], [85, 54], [80, 56], [78, 60],
];
