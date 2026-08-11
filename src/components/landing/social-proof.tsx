import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Search, ShieldCheck } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { stats } from "@/lib/landing/mock-data";

const ACCENTS = [
  { hex: "oklch(0.55 0.21 263)", icon: BookOpen },
  { hex: "oklch(0.78 0.15 70)", icon: Search },
  { hex: "oklch(0.7 0.15 160)", icon: ShieldCheck },
];


function CountUp({ to, suffix, literal }: { to: number; suffix: string; literal?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (literal) {
      setN(to);
      return;
    }
    const start = performance.now();
    const dur = 1600;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, literal]);

  return (
    <span ref={ref}>
      {literal ? n.toString() : n.toLocaleString()}
      {suffix}
    </span>
  );
}

export function SocialProof() {
  return (
    <section className="relative py-24 md:py-32" aria-labelledby="proof-title">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 id="proof-title" className="sr-only">By the numbers</h2>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-12 text-center md:mb-16"
        >
          <motion.p variants={fadeUp} className="font-display text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
            A quiet space for honest questions.
          </motion.p>
        </motion.div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              className="glass relative overflow-hidden rounded-3xl p-8 shadow-[var(--shadow-soft)]"
            >
              <div className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
                {"text" in s && (s as { text?: string }).text ? (
                  (s as { text?: string }).text
                ) : (
                  <CountUp to={s.value} suffix={s.suffix} literal={"literal" in s ? (s as { literal?: boolean }).literal : false} />
                )}
              </div>
              <div className="mt-3 text-sm text-muted-foreground">{s.label}</div>
              <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
