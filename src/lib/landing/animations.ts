import { useEffect, useState } from "react";
import { useReducedMotion, type Variants } from "framer-motion";

export const SELAH_EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: SELAH_EASE },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.7, ease: SELAH_EASE } },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: SELAH_EASE },
  },
};

export const viewportOnce = { once: true, amount: 0.15 } as const;

/**
 * SSR-safe reduced-motion hook.
 * Framer Motion's raw `useReducedMotion()` returns `null` during SSR and
 * reads `window.matchMedia` synchronously on initial client render, which can
 * trigger React hydration mismatches when a visitor has Reduce Motion enabled.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted && Boolean(prefersReduced);
}
