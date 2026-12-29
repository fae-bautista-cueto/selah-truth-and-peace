import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";

export function VerseBand() {
  return (
    <section
      aria-labelledby="verse-band-title"
      className="relative isolate overflow-hidden border-y border-border/60 py-14 md:py-16"
    >
      {/* soft sanctuary ivory wash transitioning gently from Hero into Truth Search */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(250, 248, 243, 0.92) 0%, rgba(235, 229, 252, 0.18) 50%, rgba(250, 248, 243, 0.94) 100%)",
        }}
      />
      {/* very light paper grain texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.3]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(31, 28, 24, 0.045) 0.75px, transparent 0.75px)",
          backgroundSize: "14px 14px",
        }}
      />
      {/* animated soft pastel wash */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(56% 62% at 24% 28%, rgba(220, 234, 254, 0.30), transparent 72%), radial-gradient(50% 54% at 80% 78%, rgba(251, 234, 214, 0.30), transparent 72%)",
        }}
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#4F6BF6]/25 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-px bg-gradient-to-r from-transparent via-[#7C6FF0]/25 to-transparent" />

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
          <span className="font-sans text-xs font-medium uppercase tracking-[0.11em]">
            The verse this is built on
          </span>
          <span aria-hidden className="h-px w-10 bg-border" />
        </motion.div>

        <motion.blockquote
          variants={fadeUp}
          className="mt-8 font-serif text-2xl font-normal leading-relaxed tracking-[-0.01em] text-balance text-foreground md:text-[34px] md:leading-[1.3]"
        >
          <span aria-hidden className="mr-2 align-top text-3xl text-[#4F6BF6]/45">"</span>
          For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.
          <span aria-hidden className="ml-1 align-top text-3xl text-[#7C6FF0]/45">"</span>
        </motion.blockquote>

        <motion.p variants={fadeUp} className="mx-auto mt-7 max-w-xl text-pretty font-sans text-base leading-relaxed text-muted-foreground">
          Everything here — the search, the context, the prayers — starts from this promise: love that
          reaches first, offered to anyone. It's why Selah leads with scripture in its own setting
          rather than advice.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/[0.08] bg-white/80 px-4 py-1.5 backdrop-blur-md">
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
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#4F6BF6]/25 bg-[#DCEAFE]/60 px-4 py-1.5 text-sm font-medium text-[#3450C8] transition-all duration-300 ease-out hover:bg-[#DCEAFE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-truth/40"
          >
            See it in context{" "}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
