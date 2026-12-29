import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { HeroConstellationStage } from "./hero-constellation-stage";
import { fadeUp, stagger, useSafeReducedMotion, viewportOnce } from "@/lib/landing/animations";
import { getWaitlistCount } from "@/lib/landing/waitlist.functions";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const meshY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 44]);

  const fetchCount = useServerFn(getWaitlistCount);
  const { data } = useQuery({
    queryKey: ["waitlist-count"],
    queryFn: () => fetchCount(),
    staleTime: 30_000,
  });
  const count = data?.count ?? 0;

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative isolate overflow-hidden bg-[#FAF8F3] pb-16 pt-28 md:pb-24 md:pt-36"
      aria-labelledby="hero-title"
    >
      {/* Sunlit ambient pastel mesh gradient with soft scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: meshY }}
        className="pointer-events-none absolute -inset-x-10 -top-24 bottom-0 -z-20"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 46% at 14% 22%, rgba(220, 234, 254, 0.34) 0%, transparent 72%), radial-gradient(48% 48% at 86% 24%, rgba(235, 229, 252, 0.32) 0%, transparent 72%), radial-gradient(44% 44% at 72% 76%, rgba(223, 242, 232, 0.24) 0%, transparent 72%), radial-gradient(48% 46% at 22% 76%, rgba(251, 234, 214, 0.34) 0%, transparent 72%)",
          }}
        />
        <motion.div
          className="absolute -left-24 top-16 h-[400px] w-[400px] rounded-full blur-3xl"
          style={{ background: "rgba(251, 234, 214, 0.34)" }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -8, 0], opacity: [0.55, 0.76, 0.55] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[8%] top-12 h-[420px] w-[420px] rounded-full blur-3xl"
          style={{ background: "rgba(220, 234, 254, 0.32)" }}
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 8, 0], opacity: [0.5, 0.72, 0.5] }
          }
          transition={{ duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Ultra-subtle fine paper grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.36]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(31, 28, 24, 0.05) 0.7px, transparent 0.7px)",
          backgroundSize: "6px 6px",
        }}
      />

      {/* Seamless ivory fade into the section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-[#FAF8F3] via-[#FAF8F3]/75 to-transparent"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-[#1F1C18]/[0.08] bg-white/80 px-3.5 py-1 font-sans text-xs font-medium uppercase tracking-[0.1em] text-muted-foreground shadow-[var(--shadow-soft)] backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D98A4E]" />
            Selah Guided Way · Biblical truth for real struggles
          </motion.span>

          <motion.h1
            id="hero-title"
            variants={fadeUp}
            className="mt-6 text-balance font-serif text-[42px] font-medium leading-[1.08] tracking-[-0.015em] text-[#1F1C18] md:text-[54px] lg:text-[62px]"
          >
            Find{" "}
            <span className="relative inline-block italic text-[#1F1C18]">
              biblical truth
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-1 -z-10 h-2.5 rounded-full bg-[#FBEAD6]/90"
              />
            </span>{" "}
            when you need it most.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-pretty font-sans text-lg leading-relaxed text-muted-foreground"
          >
            Search your struggle, understand scripture in context, and receive prayer support from
            believers around the world.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#truth"
              onClick={(e) => {
                const target = document.getElementById("truth");
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              className="group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1F1C18] px-6 font-sans text-sm font-medium text-[#FAF8F3] shadow-[0_12px_30px_-12px_rgba(31,28,24,0.34)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#312C26] hover:shadow-[0_16px_36px_-12px_rgba(31,28,24,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3]"
            >
              <span>Try Truth Search</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </a>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="h-12 rounded-full px-5 text-foreground/80 transition-all duration-300 ease-out hover:bg-black/[0.045] hover:text-foreground"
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
                "from-[#FBEAD6] to-[#D98A4E]",
                "from-[#DCEAFE] to-[#4F6BF6]",
                "from-[#EBE5FC] to-[#7C6FF0]",
              ].map((g, i) => (
                <span
                  key={i}
                  className={`h-7 w-7 rounded-full bg-gradient-to-br ${g} ring-2 ring-[#FAF8F3]`}
                />
              ))}
            </div>
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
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
          <HeroConstellationStage />
        </motion.div>
      </div>
    </section>
  );
}
