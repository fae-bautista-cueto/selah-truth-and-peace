import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Search, ShieldCheck } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { stats } from "@/lib/landing/mock-data";

const ACCENTS = [
  { hex: "#4F6BF6", tint: "#DCEAFE", icon: BookOpen },
  { hex: "#D98A4E", tint: "#FBEAD6", icon: Search },
  { hex: "#3E9A74", tint: "#DFF2E8", icon: ShieldCheck },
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
    <section className="relative py-14 md:py-20" aria-labelledby="proof-title">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <h2 id="proof-title" className="sr-only">By the numbers</h2>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mb-8 text-center md:mb-10"
        >
          <motion.p variants={fadeUp} className="font-serif text-2xl font-medium tracking-[-0.015em] text-foreground md:text-[34px]">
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
          {stats.map((s, i) => {
            const accent = ACCENTS[i % ACCENTS.length];
            const Icon = accent.icon;
            return (
              <motion.div
                key={s.label}
                variants={fadeUp}
                className="glass relative overflow-hidden rounded-3xl p-8 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[var(--shadow-elegant)]"
                style={{
                  backgroundImage: `linear-gradient(155deg, color-mix(in srgb, ${accent.tint} 48%, transparent), transparent 62%)`,
                }}
              >
                <span className="relative inline-grid place-items-center">
                  <span
                    className="relative grid h-11 w-11 place-items-center rounded-2xl"
                    style={{
                      color: accent.hex,
                      backgroundColor: accent.tint,
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </span>
                <div className="mt-5 font-sans text-5xl font-semibold tabular-nums tracking-tight text-foreground md:text-6xl">
                  {"text" in s && (s as { text?: string }).text ? (
                    (s as { text?: string }).text
                  ) : (
                    <CountUp to={s.value} suffix={s.suffix} literal={"literal" in s ? (s as { literal?: boolean }).literal : false} />
                  )}
                </div>
                <div className="mt-3 text-sm text-muted-foreground">{s.label}</div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-2xl"
                  style={{ background: `radial-gradient(circle, ${accent.tint} 0%, transparent 70%)`, opacity: 0.75 }}
                />
              </motion.div>
            );
          })}

        </motion.div>
      </div>
    </section>
  );
}
