import { motion, type Variants } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SELAH_EASE, useSafeReducedMotion, viewportOnce } from "@/lib/landing/animations";

interface RoadmapStage {
  id: string;
  phase: string;
  phaseDetail: string;
  title: string;
  description: string;
  statusLabel: string;
  accentHex: string;
  pillBg: string;
  pillText: string;
  pillBorder: string;
  washClass: string;
  hoverGlow: string;
  dotVariant: "now" | "next" | "later";
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: "now",
    phase: "NOW",
    phaseDetail: "Live Preview",
    title: "Truth Search & Prayer Board",
    description:
      "Verbatim Scripture search with historical context, anonymous global Prayer Board, and zero ads.",
    statusLabel: "Available now",
    accentHex: "#3E9A74",
    pillBg: "rgba(223, 242, 232, 0.72)",
    pillText: "#2B7556",
    pillBorder: "rgba(62, 154, 116, 0.24)",
    washClass: "bg-gradient-to-br from-[#DFF2E8]/65 via-white/45 to-transparent",
    hoverGlow:
      "radial-gradient(85% 75% at 14% 12%, rgba(223, 242, 232, 0.45), rgba(255, 255, 255, 0.24) 55%, transparent 85%)",
    dotVariant: "now",
  },
  {
    id: "next",
    phase: "NEXT",
    phaseDetail: "Early Access",
    title: "Your Personal Quiet Space",
    description:
      "Saved bookmarks, personal prayer list with answered-prayer tracking, and offline reading for when you need to step away.",
    statusLabel: "Opening soon",
    accentHex: "#4F6BF6",
    pillBg: "rgba(220, 234, 254, 0.72)",
    pillText: "#3550C9",
    pillBorder: "rgba(79, 107, 246, 0.22)",
    washClass: "bg-gradient-to-br from-[#DCEAFE]/60 via-[#EBE5FC]/40 to-transparent",
    hoverGlow:
      "radial-gradient(85% 75% at 14% 12%, rgba(220, 234, 254, 0.45), rgba(235, 229, 252, 0.28) 55%, transparent 85%)",
    dotVariant: "next",
  },
  {
    id: "later",
    phase: "LATER",
    phaseDetail: "Looking Ahead",
    title: "Multi-Language & Small Groups",
    description:
      "Verified UI and translations in English, Suomi, and Tagalog, plus quiet sharing tools for local churches and small groups.",
    statusLabel: "In planning",
    accentHex: "#D98A4E",
    pillBg: "rgba(251, 234, 214, 0.78)",
    pillText: "#A45B23",
    pillBorder: "rgba(217, 138, 78, 0.26)",
    washClass: "bg-gradient-to-br from-[#FBEAD6]/60 via-white/45 to-transparent",
    hoverGlow:
      "radial-gradient(85% 75% at 14% 12%, rgba(251, 234, 214, 0.48), rgba(255, 255, 255, 0.24) 55%, transparent 85%)",
    dotVariant: "later",
  },
];

const headerStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
};

const stageListStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const stageFadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: SELAH_EASE },
  },
};

export function SocialProof() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section
      id="roadmap"
      className="relative scroll-mt-20 border-t border-[#1F1C18]/[0.08] bg-[#FAF8F3] py-24 text-[#1F1C18]"
      aria-labelledby="roadmap-title"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Editorial Header */}
        <motion.div
          variants={headerStagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-2xl"
        >
          <motion.p
            variants={stageFadeUp}
            className="font-sans text-xs font-medium uppercase tracking-[0.11em] text-[#645E55]"
          >
            Roadmap · Opening in stages
          </motion.p>
          <motion.h2
            id="roadmap-title"
            variants={stageFadeUp}
            className="mt-4 text-balance font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-[#1F1C18] md:text-4xl lg:text-[44px]"
          >
            Where Selah is going.
          </motion.h2>
          <motion.p
            variants={stageFadeUp}
            className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[#645E55] md:text-lg"
          >
            We are building slowly and deliberately—shaped by early readers rather than ads or
            algorithms.
          </motion.p>
        </motion.div>

        {/* Open 3-Stage Editorial Timeline (Horizontal on Desktop, Vertical on Mobile) */}
        <div className="relative mt-14 md:mt-16">
          {/* Desktop 1px horizontal hairline track drawing left-to-right behind the status nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[11px] hidden h-px overflow-hidden md:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.95, ease: SELAH_EASE }}
              className="h-full w-full origin-left bg-[#1F1C18]/[0.15]"
            />
          </div>

          {/* Mobile 1px vertical hairline track drawing top-to-bottom behind the status nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 left-[11px] top-9 w-px overflow-hidden md:hidden"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.9, ease: SELAH_EASE }}
              className="h-full w-full origin-top bg-[#1F1C18]/[0.15]"
            />
          </div>

          <motion.ol
            variants={stageListStagger}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-7 lg:gap-9"
          >
            {ROADMAP_STAGES.map((stage) => (
              <motion.li
                key={stage.id}
                variants={stageFadeUp}
                className="relative flex items-start gap-4 md:flex-col md:items-stretch md:gap-0"
              >
                {/* Circular Status Node sitting cleanly on the 1px hairline track above each frosted panel */}
                <div className="relative z-10 mt-6 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FAF8F3] md:mb-5 md:ml-1 md:mt-0">
                  <StageStatusDot
                    variant={stage.dotVariant}
                    prefersReducedMotion={prefersReducedMotion}
                  />
                </div>

                {/* Soft semi-glassmorphic translucent gradient-wash panel dissolving into warm ivory */}
                <div
                  className={`group relative flex min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-2xl border border-[#1F1C18]/[0.04] p-6 shadow-[0_8px_30px_rgb(31,28,24,0.03)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1F1C18]/[0.08] sm:p-7 ${stage.washClass}`}
                >
                  {/* Subtle hover brightening wash */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100"
                    style={{ background: stage.hoverGlow }}
                  />
                  {/* Soft bottom dissolve into the #FAF8F3 ivory canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FAF8F3]/70 via-[#FAF8F3]/20 to-transparent"
                  />

                  <div className="relative z-10">
                    <div className="flex flex-wrap items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.11em]">
                      <span style={{ color: stage.pillText }}>{stage.phase}</span>
                      <span className="text-[#645E55]/45" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-[#645E55]">{stage.phaseDetail}</span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-xl font-medium leading-[1.28] tracking-[-0.012em] text-[#1F1C18] lg:text-[22px]">
                      {stage.title}
                    </h3>

                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#645E55] lg:text-[15px]">
                      {stage.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6">
                    <span
                      className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-sans text-[11px] font-medium backdrop-blur-sm"
                      style={{
                        backgroundColor: stage.pillBg,
                        color: stage.pillText,
                        borderColor: stage.pillBorder,
                      }}
                    >
                      {stage.statusLabel}
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </motion.ol>
        </div>

        {/* Subtle Bottom Bridge to Final CTA */}
        <motion.div
          variants={stageFadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1C18]/[0.08] pt-7 font-sans text-sm text-[#645E55]"
        >
          <p>Early access members help decide what gets built next.</p>
          <a
            href="#waitlist"
            onClick={(e) => {
              const target = document.getElementById("waitlist");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#1F1C18] underline-offset-4 transition-colors duration-300 ease-out hover:text-[#4F6BF6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/40"
          >
            <span>Join early access below</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function StageStatusDot({
  variant,
  prefersReducedMotion,
}: {
  variant: "now" | "next" | "later";
  prefersReducedMotion: boolean;
}) {
  if (variant === "now") {
    return (
      <span className="relative flex h-3.5 w-3.5 items-center justify-center">
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute -inset-1 rounded-full bg-[#3E9A74] opacity-35 animate-selah-pulse"
          />
        )}
        <span className="relative h-2.5 w-2.5 rounded-full bg-[#3E9A74] ring-4 ring-[#FAF8F3]" />
      </span>
    );
  }

  if (variant === "next") {
    return (
      <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#4F6BF6]/65 bg-[#DCEAFE] ring-4 ring-[#FAF8F3]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#4F6BF6]" />
      </span>
    );
  }

  return (
    <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border-[1.75px] border-[#D98A4E] bg-[#FBEAD6]/50 ring-4 ring-[#FAF8F3]" />
  );
}
