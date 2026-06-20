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
      className="relative isolate overflow-hidden pb-24 pt-32 md:pb-32 md:pt-40"
      aria-labelledby="hero-title"
    >
      {/* background photo, slightly stronger now */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.28]"
        style={{
          backgroundImage: `url(${heroBible})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      {/* rainbow wash — Noah's covenant, kept soft so text reads */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-[15] opacity-[0.18] mix-blend-screen"
        style={{
          background:
            "linear-gradient(115deg, oklch(0.55 0.21 263 / 0.55) 0%, oklch(0.62 0.19 268 / 0.5) 22%, oklch(0.55 0.24 295 / 0.5) 42%, oklch(0.78 0.15 70 / 0.55) 62%, oklch(0.7 0.15 160 / 0.5) 82%, oklch(0.65 0.14 200 / 0.5) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[var(--gradient-hero)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-to-b from-background via-background/80 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-background to-transparent" />

      {/* floating dots */}
      <FloatingParticles />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:gap-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-medium uppercase tracking-wider text-muted-foreground backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Biblical truth for real struggles
          </motion.span>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="mt-6 text-balance font-display text-[42px] font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-[72px]"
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
              <a href="#waitlist">
                Join Waitlist <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="ghost" className="rounded-full px-5 text-foreground hover:bg-foreground/5">
              <a href="#truth">Explore Truth</a>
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
                  {count === 1 ? "believer" : "believers"} on the waitlist
                </>
              ) : (
                <>Be one of the first believers on the waitlist</>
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
