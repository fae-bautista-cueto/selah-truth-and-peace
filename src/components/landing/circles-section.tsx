import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, Church, BookHeart, Users, Sparkles } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { circles, circleMessages, circleTyping, circleTimeline } from "@/lib/landing/mock-data";
import { Share2, CalendarCheck, CheckCircle2, UserPlus } from "lucide-react";
import { PrayerActions } from "./prayer-actions";

const iconMap = {
  Family: Home,
  Church: Church,
  "Bible Study": BookHeart,
  Friends: Users,
} as const;

const hueClass = {
  primary: "from-primary/20 to-primary/5 text-primary",
  prayer: "from-prayer/20 to-prayer/5 text-prayer",
  truth: "from-truth/20 to-truth/5 text-truth",
  journal: "from-journal/25 to-journal/5 text-journal",
} as const;

const hueBorder = {
  primary: "border-t-primary",
  prayer: "border-t-prayer",
  truth: "border-t-truth",
  journal: "border-t-journal",
} as const;

export function CirclesSection() {
  const [active, setActive] = useState<string>(circles[0].name);
  const messages = circleMessages[active] ?? [];
  const typing = circleTyping[active];
  const activeCircle = circles.find((c) => c.name === active);

  return (
    <section id="circles" className="relative py-24 md:py-32" aria-labelledby="circles-title">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-foreground shadow-[var(--shadow-soft)]"
          >
            <Sparkles className="h-3 w-3 text-primary" /> Private Circles
          </motion.span>
          <motion.h2
            id="circles-title"
            variants={fadeUp}
            className="mt-4 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            You are not alone.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Create private prayer circles for trusted community — family, church, friends, the people who already know your story. Tap a circle to peek inside.
          </motion.p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {circles.map((c) => {
            const Icon = iconMap[c.name as keyof typeof iconMap];
            const isActive = c.name === active;
            return (
              <motion.button
                key={c.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                onClick={() => setActive(c.name)}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className={`glass group relative flex flex-col rounded-2xl border-t-[3px] p-6 text-left shadow-[var(--shadow-soft)] transition-all ${hueBorder[c.hue]} ${isActive ? "ring-2 ring-primary/40" : ""}`}
              >
                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${hueClass[c.hue]}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{c.name}</h3>
                <dl className="mt-auto grid grid-cols-2 gap-2 pt-4 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">Members</dt>
                    <dd className="mt-1 font-medium">{c.members}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">Active</dt>
                    <dd className="mt-1 font-medium">{c.active}</dd>
                  </div>
                </dl>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Inline live preview */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-3xl p-6 shadow-[var(--shadow-soft)] md:p-8"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Inside</div>
                  <div className="mt-1 font-display text-xl font-semibold">{active} Circle</div>
                </div>
                {activeCircle && (
                  <span className="text-xs text-muted-foreground">
                    {activeCircle.active} active now
                  </span>
                )}
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr]">
                {/* Left: chat thread */}
                <div className="md:border-r md:border-border md:pr-6">
                  <ul className="space-y-3 md:max-h-[360px] md:overflow-y-auto md:pr-1">
                    {messages.map((m, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="flex items-start gap-3"
                      >
                        <span
                          className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br ${m.ring} text-xs font-semibold text-white ring-2 ring-background`}
                        >
                          {m.author.slice(0, 1)}
                        </span>
                        <div className="rounded-2xl rounded-tl-sm bg-background/60 px-4 py-2.5">
                          <div className="text-xs font-medium text-foreground/70">{m.author}</div>
                          <div className="mt-0.5 text-sm text-foreground/90">{m.text}</div>
                        </div>
                      </motion.li>
                    ))}
                    {typing && (
                      <li className="flex items-center gap-3 pl-11 text-xs text-muted-foreground">
                        <span className="flex gap-1">
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:0ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:120ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60 [animation-delay:240ms]" />
                        </span>
                        {typing}
                      </li>
                    )}
                  </ul>
                </div>

                {/* Right: activity + pray together */}
                <div className="flex flex-col gap-5">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Recent activity
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {(circleTimeline[active] ?? []).map((item, i) => {
                        const meta = {
                          share: { Icon: Share2, color: "text-journal bg-journal/15" },
                          commit: { Icon: CalendarCheck, color: "text-success bg-success/15" },
                          answered: { Icon: CheckCircle2, color: "text-primary bg-primary/10" },
                          join: { Icon: UserPlus, color: "text-truth bg-truth/10" },
                        }[item.kind];
                        const Icon = meta.Icon;
                        return (
                          <li key={i} className="flex items-center gap-3 text-xs">
                            <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${meta.color}`}>
                              <Icon className="h-3 w-3" />
                            </span>
                            <span className="flex-1 text-foreground/80">{item.text}</span>
                            <span className="text-muted-foreground">{item.when}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Pray together
                    </div>
                    <PrayerActions initialPraying={activeCircle?.active ?? 0} />
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
