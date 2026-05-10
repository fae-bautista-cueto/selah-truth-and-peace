import { motion } from "framer-motion";
import { Home, Church, BookHeart, Users } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { circles } from "@/lib/landing/mock-data";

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

export function CirclesSection() {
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
          <motion.span variants={fadeUp} className="text-xs font-medium uppercase tracking-wider text-primary">
            Private Circles
          </motion.span>
          <motion.h2
            id="circles-title"
            variants={fadeUp}
            className="mt-3 font-display text-3xl font-semibold leading-tight md:text-[42px]"
          >
            You are not alone.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Create private prayer circles for trusted community — family, church, friends, the people who already know your story.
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
            return (
              <motion.article
                key={c.name}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 120, damping: 16 }}
                className="glass group relative rounded-2xl p-6 shadow-[var(--shadow-soft)]"
              >
                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${hueClass[c.hue]}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold">{c.name}</h3>
                <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">Members</dt>
                    <dd className="mt-1 font-medium">{c.members}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-muted-foreground">Active</dt>
                    <dd className="mt-1 font-medium">{c.active}</dd>
                  </div>
                </dl>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
