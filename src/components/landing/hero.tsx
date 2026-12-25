import { motion } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { HeroMockup } from "./hero-mockup";
import heroBible from "@/assets/hero-bible.jpg";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { getWaitlistCount } from "@/lib/landing/waitlist.functions";

export function Hero() {
  const fetchCount = useServerFn(getWaitlistCount);
  const { data } = useQuery({
    queryKey: ["waitlist-count"],
    queryFn: () => fetchCount(),
    staleTime: 30_000,
  });
  const count = data?.count ?? 0;

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36"
      aria-labelledby="hero-title"
    >
      {/* Warm photographic foundation */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.28]"
        style={{
          backgroundImage: `url(${heroBible})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* Warm-to-violet wash keeps the photograph present without losing contrast */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[15] bg-[var(--gradient-hero-photo)]"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-24 -z-[14] h-80 w-80 rounded-full bg-journal/15 blur-3xl"
        animate={{ x: [0, 34, 0], y: [0, -18, 0], opacity: [0.45, 0.7, 0.45] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[12%] top-16 -z-[14] h-96 w-96 rounded-full bg-prayer/15 blur-3xl"
        animate={{ x: [0, -26, 0], y: [0, 20, 0], opacity: [0.4, 0.65, 0.4] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[13] opacity-[0.16] mix-blend-soft-light"
        style={{
          backgroundImage:
            "radial-gradient(oklch(1 0 0 / 0.75) 0.7px, transparent 0.7px)",
          backgroundSize: "7px 7px",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-52 bg-gradient-to-b from-background/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-background via-background/65 to-transparent" />

      {/* floating dots */}
      <FloatingParticles />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:gap-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="relative"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Selah Guided Way · Biblical truth for real struggles
          </motion.span>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="mt-6 text-balance font-hero text-[42px] font-semibold leading-[1.02] md:text-6xl lg:text-[72px]"
          >
            Find biblical truth when you need it most.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          >
            Search your struggle, understand scripture in context, and receive prayer support from believers around the world.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6 shadow-[var(--shadow-elegant)]">
              <a
                href="#truth"
                onClick={(e) => {
                  const target = document.getElementById("truth");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                Try Truth Search <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="rounded-full px-5 text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
            >
              <a
                href="#waitlist"
                onClick={(e) => {
                  const target = document.getElementById("waitlist");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                Join Early Access
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-3 text-sm text-muted-foreground"
          >
            <div className="flex -space-x-2">
              {[
                "from-primary to-prayer",
                "from-truth to-primary",
                "from-journal to-prayer",
              ].map((g, i) => (
                <span
                  key={i}
                  className={`h-7 w-7 rounded-full bg-gradient-to-br ${g} ring-2 ring-background`}
                />
              ))}
            </div>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" />
              {count > 0 ? (
                <>
                  <span className="font-medium text-foreground">{count.toLocaleString()}</span>{" "}
                  {count === 1 ? "believer" : "believers"} in early access
                </>
              ) : (
                <>Join early access — be one of the first in</>
              )}
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={fadeUp}
          className="relative"
        >
          <HeroMockup />
        </motion.div>
      </div>
    </section>
  );
}

function FloatingParticles() {
  const dots = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {dots.map((i) => {
        const left = (i * 73) % 100;
        const top = (i * 41) % 100;
        const delay = (i % 6) * 0.7;
        return (
          <motion.span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-primary/40"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 6 + (i % 4), repeat: Infinity, delay, ease: "easeInOut" }}
          />
        );
      })}
    </div>
  );
}
