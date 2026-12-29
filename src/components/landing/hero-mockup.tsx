import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BookOpen, Sparkles, HandHeart } from "lucide-react";
import { SELAH_EASE, useSafeReducedMotion } from "@/lib/landing/animations";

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
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    const rotate = setInterval(() => {
      setIndex((i) => (i + 1) % EXAMPLES.length);
    }, 3200);

    const t1 = setTimeout(() => setStep(1), 900);
    const t2 = setTimeout(() => setStep(2), 1650);
    const t3 = setTimeout(() => setStep(3), 2400);
    return () => {
      clearInterval(rotate);
      [t1, t2, t3].forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Subtle pastel ambient halo behind the frosted stack */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] blur-2xl"
        style={{
          background:
            "radial-gradient(58% 54% at 30% 28%, rgba(220, 234, 254, 0.45), transparent 72%), radial-gradient(54% 52% at 76% 72%, rgba(235, 229, 252, 0.4), transparent 72%), radial-gradient(48% 48% at 24% 82%, rgba(223, 242, 232, 0.3), transparent 70%)",
        }}
      />

      {/* Layer 1: search bar */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: SELAH_EASE }}
        className="relative rounded-2xl border border-black/[0.06] bg-white/80 p-4 shadow-[0_8px_28px_-14px_rgba(20,24,36,0.10)] backdrop-blur-md"
      >
        <div className="flex items-center gap-3 rounded-xl border border-black/[0.05] bg-[#FAF8F3]/85 px-3 py-2.5">
          <Search className="h-4 w-4 text-[#5B7CFA]" aria-hidden="true" />
          <div className="relative h-5 flex-1 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.5, ease: SELAH_EASE }}
                className="absolute inset-0 flex items-center text-sm text-muted-foreground"
              >
                {EXAMPLES[index]}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="h-4 w-px animate-pulse bg-foreground/60" />
        </div>
      </motion.div>

      {/* Layer 2: verses */}
      <AnimatePresence>
        {step >= 1 && (
          <motion.div
            key="verses"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SELAH_EASE }}
            className="relative mt-4"
          >
            <div
              className={`rounded-2xl border border-black/[0.06] bg-white/75 p-5 shadow-[0_8px_28px_-14px_rgba(20,24,36,0.10)] backdrop-blur-md ${
                prefersReducedMotion ? "" : "animate-selah-drift"
              }`}
            >
              <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#141824]/75">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#DCEAFE] text-[#5B7CFA]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Verses
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#141824]/85">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D98A4E]" />
                  <span>
                    <span className="font-medium text-[#141824]">Philippians 4:6–7</span> — peace
                    that guards your heart
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B7CFA]" />
                  <span>
                    <span className="font-medium text-[#141824]">Matthew 6:34</span> — do not worry
                    about tomorrow
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 3: context */}
      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            key="context"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SELAH_EASE }}
            className="relative ml-4 mt-4 sm:ml-6"
          >
            <div
              className={`rounded-2xl border border-black/[0.06] bg-white/75 p-5 shadow-[0_8px_28px_-14px_rgba(20,24,36,0.10)] backdrop-blur-md ${
                prefersReducedMotion ? "" : "animate-selah-drift-alt"
              }`}
              style={prefersReducedMotion ? undefined : { animationDelay: "0.8s" }}
            >
              <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-wider text-[#141824]/75">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#EBE5FC] text-[#7C6FF0]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                Context
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#141824]/80">
                Paul writes from a Roman prison to the Philippian church — anxiety meets a rhythm of
                prayer and thanksgiving, and a peace beyond understanding stands guard.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Layer 4: prayer */}
      <AnimatePresence>
        {step >= 3 && (
          <motion.div
            key="prayer"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: SELAH_EASE }}
            className="relative ml-8 mt-4 sm:ml-12"
          >
            <div
              className={`flex items-center gap-3.5 rounded-2xl border border-black/[0.06] bg-white/75 p-4 shadow-[0_8px_28px_-14px_rgba(20,24,36,0.10)] backdrop-blur-md ${
                prefersReducedMotion ? "" : "animate-selah-drift"
              }`}
              style={prefersReducedMotion ? undefined : { animationDelay: "1.6s" }}
            >
              <div className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DFF2E8] text-[#3E9A74]">
                <HandHeart className="h-5 w-5" aria-hidden="true" />
                <span className="absolute inset-0 rounded-full bg-[#3E9A74]/25 animate-selah-pulse" />
              </div>
              <div>
                <div className="text-sm font-medium text-[#141824]">Join believers praying</div>
                <div className="text-xs text-muted-foreground">from around the world</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
