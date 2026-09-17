import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BookOpen, Sparkles, HandHeart } from "lucide-react";

const EXAMPLES = [
  "I'm anxious about the future.",
  "I'm grieving someone I lost.",
  "I'm wrestling with doubt.",
  "I feel completely alone.",
  "I can't forgive myself.",
];

export function HeroMockup() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const rotate = setInterval(() => {
      setIndex((i) => (i + 1) % EXAMPLES.length);
    }, 3200);

    const t1 = setTimeout(() => setStep(1), 1500);
    const t2 = setTimeout(() => setStep(2), 2500);
    const t3 = setTimeout(() => setStep(3), 3500);
    return () => {
      clearInterval(rotate);
      [t1, t2, t3].forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* glow */}
      <div className="pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-[var(--gradient-hero)] blur-2xl" />

      {/* Layer 1: search */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative rounded-2xl border border-border/80 bg-popover/95 p-4 shadow-[var(--shadow-soft)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-3 rounded-xl bg-background/60 px-3 py-2.5 ring-1 ring-border">
          <Search className="h-4 w-4 text-muted-foreground" />
          <div className="relative h-5 flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="absolute inset-0 flex items-center text-sm text-muted-foreground"
              >
                {EXAMPLES[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="h-4 w-px animate-pulse bg-foreground/70" />
        </div>
      </motion.div>


      {/* Layer 2: verses */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            key="verses"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative mt-4 rounded-2xl border border-truth/20 bg-[var(--hero-card-truth)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-truth">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-journal/20 text-journal">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              Verses
            </div>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-journal" />
                <span><span className="font-medium">Philippians 4:6–7</span> — peace that guards your heart</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-truth" />
                <span><span className="font-medium">Matthew 6:34</span> — do not worry about tomorrow</span>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 3: context */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            key="context"
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative ml-6 mt-4 rounded-2xl border border-prayer/20 bg-[var(--hero-card-prayer)] p-5 shadow-[var(--shadow-soft)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-prayer/20 text-prayer">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              Context
            </div>
            <p className="mt-3 text-sm text-foreground/80">
              Paul writes from a Roman prison to the Philippian church — anxiety meets a rhythm of prayer and thanksgiving, and a peace beyond understanding stands guard.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 4: prayer */}
      <AnimatePresence>
        {step >= 3 && (
          <motion.div
            key="prayer"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
            className="relative ml-12 mt-4 flex items-center gap-3 rounded-2xl border border-success/25 bg-[var(--hero-card-success)] p-4 shadow-[var(--shadow-soft)] backdrop-blur-xl"
          >
            <div className="relative grid h-10 w-10 place-items-center rounded-full bg-prayer/15">
              <HandHeart className="h-5 w-5 text-prayer" />
              <span className="absolute inset-0 rounded-full bg-prayer/30 animate-selah-pulse" />
            </div>
            <div>
              <div className="text-sm font-medium">Join believers praying</div>
              <div className="text-xs text-muted-foreground">from around the world</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
