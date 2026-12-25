import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";

export function VerseBand() {
  return (
    <section
      aria-labelledby="verse-band-title"
      className="relative isolate overflow-hidden border-y border-border/60 py-14 md:py-16"
    >
      {/* soft parchment tint so the section isn't flat white */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.985 0.012 85 / 0.9) 0%, oklch(0.98 0.016 280 / 0.7) 100%)",
        }}
      />
      {/* very light grain texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(oklch(0.55 0.24 295 / 0.07) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      {/* animated soft wash */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 30% 20%, oklch(0.62 0.19 268 / 0.14), transparent 70%), radial-gradient(50% 50% at 80% 90%, oklch(0.55 0.24 295 / 0.12), transparent 70%)",
        }}
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-prayer/40 to-transparent" />


      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mx-auto max-w-3xl px-6 text-center md:px-10"
      >
        <h2 id="verse-band-title" className="sr-only">
          The verse Selah is built on
        </h2>

        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 text-muted-foreground">
          <span aria-hidden className="h-px w-10 bg-border" />
          <span className="text-xs font-medium uppercase tracking-[0.18em]">
            The verse this is built on
          </span>
          <span aria-hidden className="h-px w-10 bg-border" />
        </motion.div>

        <motion.blockquote
          variants={fadeUp}
          className="mt-8 font-display text-2xl font-medium leading-relaxed text-balance text-foreground md:text-[34px] md:leading-[1.25]"
        >
          <span aria-hidden className="mr-2 align-top text-3xl text-primary/40">"</span>
          For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.
          <span aria-hidden className="ml-1 align-top text-3xl text-prayer/40">"</span>
        </motion.blockquote>

        <motion.p variants={fadeUp} className="mx-auto mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground">
          Everything here — the search, the context, the prayers — starts from this promise: love that
          reaches first, offered to anyone. It's why Selah leads with scripture in its own setting
          rather than advice.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-4 py-1.5 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-truth" />
            <span className="text-sm font-medium text-truth">John 3:16</span>
            <span className="text-sm text-muted-foreground">· ESV</span>
          </span>
          <a
            href="#truth"
            onClick={(e) => {
              const target = document.getElementById("truth");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-truth/30 bg-truth/10 px-4 py-1.5 text-sm font-medium text-truth transition-colors hover:bg-truth/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-truth/40"
          >
            See it in context <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
