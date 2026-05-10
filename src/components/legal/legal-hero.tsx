import { motion } from "framer-motion";
import { fadeUp, stagger } from "@/lib/landing/animations";

type Props = {
  label: string;
  title: string;
  subtitle?: string;
};

export function LegalHero({ label, title, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "var(--gradient-hero)" }}
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="mx-auto max-w-3xl px-6 text-center"
      >
        <motion.span
          variants={fadeUp}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          {label}
        </motion.span>
        <motion.h1
          variants={fadeUp}
          className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] md:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
