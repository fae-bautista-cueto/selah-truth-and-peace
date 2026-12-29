import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import heroBibleObject from "@/assets/images/hero_bible_object_1798582493266.jpg";
import { SELAH_EASE, useSafeReducedMotion } from "@/lib/landing/animations";

interface ConstellationNode {
  id: string;
  label: string;
  sublabel: string;
  note: string;
  /** Percentage coordinates within the 4:3 stage (viewBox 800x600) */
  x: number;
  y: number;
  color: string;
  labelAlign: "left" | "center" | "right";
  driftDelay: string;
}

const ORIGIN = { x: 404, y: 378 };

const CONSTELLATION_NODES: ConstellationNode[] = [
  {
    id: "paul",
    label: "PAUL IN PRISON",
    sublabel: "Rome · ~AD 61",
    note: "Written while chained to Roman guards — joy and peace anchored in real constraint.",
    x: 168,
    y: 132,
    color: "#F5D08A",
    labelAlign: "left",
    driftDelay: "0s",
  },
  {
    id: "philippi",
    label: "PHILIPPI",
    sublabel: "Macedonia",
    note: "A young Roman-colony church anxious for Paul and standing firm under local pressure.",
    x: 122,
    y: 256,
    color: "#FBEAD6",
    labelAlign: "left",
    driftDelay: "1.2s",
  },
  {
    id: "context",
    label: "HISTORICAL CONTEXT",
    sublabel: "People & Place",
    note: "Every passage read inside the real letter, moment, and covenant it was given to.",
    x: 402,
    y: 86,
    color: "#FAF8F4",
    labelAlign: "center",
    driftDelay: "0.5s",
  },
  {
    id: "community",
    label: "ORIGINAL COMMUNITY",
    sublabel: "First Readers",
    note: "Hearing what the earliest believers needed before applying the words to today.",
    x: 632,
    y: 144,
    color: "#A5B4FC",
    labelAlign: "right",
    driftDelay: "1.7s",
  },
  {
    id: "whole-truth",
    label: "THE WHOLE TRUTH",
    sublabel: "Philippians 4:6–7",
    note: "Verbatim Scripture kept intact — never clipped into hollow advice or noise.",
    x: 658,
    y: 266,
    color: "#F5D08A",
    labelAlign: "right",
    driftDelay: "0.9s",
  },
];

const CONSTELLATION_LINKS: [number, number][] = [
  [0, 1],
  [0, 2],
  [2, 3],
  [3, 4],
  [1, 2],
  [2, 4],
];

const STAR_ACCENTS = [
  { x: 256, y: 178, r: 1.6, o: 0.7 },
  { x: 318, y: 124, r: 1.3, o: 0.55 },
  { x: 492, y: 118, r: 1.5, o: 0.65 },
  { x: 548, y: 196, r: 1.8, o: 0.72 },
  { x: 294, y: 248, r: 1.4, o: 0.6 },
  { x: 516, y: 258, r: 1.4, o: 0.62 },
  { x: 368, y: 214, r: 1.9, o: 0.75 },
  { x: 446, y: 204, r: 1.5, o: 0.65 },
];

export function HeroConstellationStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>("context");
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const constellationY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReducedMotion ? 0 : 12, prefersReducedMotion ? 0 : -22],
  );
  const photoScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : 1.035],
  );

  const activeNode =
    CONSTELLATION_NODES.find((node) => node.id === activeId) ?? CONSTELLATION_NODES[2];

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-[600px]">
      {/* Soft warm-amber & periwinkle architectural halo behind the showcase frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.75rem] blur-3xl"
        style={{
          background:
            "radial-gradient(56% 52% at 28% 24%, rgba(245, 208, 138, 0.28), transparent 72%), radial-gradient(52% 52% at 78% 72%, rgba(165, 180, 252, 0.24), transparent 74%)",
        }}
      />

      {/* Frameless luxury showcase stage */}
      <div
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border border-black/[0.08] shadow-[0_32px_90px_-28px_rgba(11,16,29,0.36)]"
        style={{
          background: "linear-gradient(180deg, #0B101D 0%, #171E31 55%, #2B241D 100%)",
        }}
      >
        {/* Tactile Hero Object Bible photography */}
        <motion.img
          src={heroBibleObject}
          alt="Open leather-bound Bible with gold-leaf page edges and a draped silk ribbon bookmark on warm travertine"
          referrerPolicy="no-referrer"
          style={{ scale: photoScale }}
          className="h-full w-full object-cover object-center will-change-transform"
        />

        {/* Editorial midnight-to-warm-light gradient scrim: crisp contrast in upper sky, luminous Bible below */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 16, 29, 0.86) 0%, rgba(15, 23, 42, 0.62) 42%, rgba(15, 23, 42, 0.14) 68%, rgba(11, 16, 29, 0.34) 100%)",
          }}
        />

        {/* Warm starlight bloom rising gently off the open center spine */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-[56%] h-44 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${
            prefersReducedMotion ? "" : "animate-selah-drift"
          }`}
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(245, 208, 138, 0.34) 0%, rgba(251, 234, 214, 0.14) 45%, transparent 74%)",
          }}
        />

        {/* Interactive Glowing SVG Constellation Network rising from the open pages */}
        <motion.div
          style={{ y: constellationY }}
          className="absolute inset-0 will-change-transform"
        >
          <svg
            viewBox="0 0 800 600"
            className="pointer-events-none h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hero-spine-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FAF8F4" stopOpacity="0.9" />
                <stop offset="35%" stopColor="#F5D08A" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F5D08A" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="hero-arc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F5D08A" stopOpacity="0.06" />
                <stop offset="50%" stopColor="#FAF8F4" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#A5B4FC" stopOpacity="0.06" />
              </linearGradient>
            </defs>

            {/* Delicate geometric celestial arcs framing the upper constellation */}
            <path
              d="M 110 340 A 305 265 0 0 1 698 340"
              stroke="url(#hero-arc-stroke)"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
            <path
              d="M 188 358 A 222 195 0 0 1 620 358"
              stroke="rgba(250, 248, 244, 0.14)"
              strokeWidth="0.9"
            />

            {/* Secondary constellation lattice threads between nodes */}
            {CONSTELLATION_LINKS.map(([aIdx, bIdx]) => {
              const a = CONSTELLATION_NODES[aIdx];
              const b = CONSTELLATION_NODES[bIdx];
              const touchesActive = a.id === activeId || b.id === activeId;
              return (
                <line
                  key={`${a.id}-${b.id}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={touchesActive ? "rgba(250, 248, 244, 0.42)" : "rgba(250, 248, 244, 0.16)"}
                  strokeWidth={touchesActive ? 1.15 : 0.8}
                  strokeDasharray="2 5"
                  style={{ transition: "stroke 300ms ease, stroke-width 300ms ease" }}
                />
              );
            })}

            {/* Luminous primary filaments rising from the open Bible pages to each node */}
            {CONSTELLATION_NODES.map((node) => {
              const isActive = node.id === activeId;
              const ctrlX = (ORIGIN.x + node.x) / 2;
              const ctrlY = Math.min(ORIGIN.y, node.y) + (ORIGIN.y - node.y) * 0.42;
              const path = `M ${ORIGIN.x} ${ORIGIN.y} Q ${ctrlX} ${ctrlY} ${node.x} ${node.y}`;
              return (
                <g key={node.id}>
                  {isActive && (
                    <path
                      d={path}
                      stroke={node.color}
                      strokeOpacity={0.28}
                      strokeWidth={4.5}
                      strokeLinecap="round"
                    />
                  )}
                  <path
                    d={path}
                    stroke={isActive ? node.color : "rgba(250, 248, 244, 0.26)"}
                    strokeWidth={isActive ? 1.55 : 0.9}
                    strokeLinecap="round"
                    style={{ transition: "stroke 300ms ease, stroke-width 300ms ease" }}
                  />
                </g>
              );
            })}

            {/* Faint ambient starlight dust along intersections */}
            {STAR_ACCENTS.map((s, idx) => (
              <circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#FAF8F4"
                opacity={s.o}
              />
            ))}

            {/* Glowing origin point nestled at the center spine of the open Bible */}
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r={22} fill="url(#hero-spine-glow)" />
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r={3.2} fill="#FAF8F4" />
          </svg>

          {/* Interactive pulsing starlight nodes & floating illuminated micro-labels */}
          {CONSTELLATION_NODES.map((node) => {
            const isActive = node.id === activeId;
            const leftPct = (node.x / 800) * 100;
            const topPct = (node.y / 600) * 100;
            const labelPosClass =
              node.labelAlign === "left"
                ? "left-3.5 top-1/2 -translate-y-1/2 text-left"
                : node.labelAlign === "right"
                  ? "right-3.5 top-1/2 -translate-y-1/2 text-right"
                  : "bottom-3.5 left-1/2 -translate-x-1/2 text-center";

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                aria-pressed={isActive}
                aria-label={`${node.label}: ${node.note}`}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-3 focus-visible:outline-none"
              >
                <span
                  className={`relative block ${
                    prefersReducedMotion ? "" : "animate-selah-drift"
                  }`}
                  style={prefersReducedMotion ? undefined : { animationDelay: node.driftDelay }}
                >
                  {/* Soft pulsing starlight halo */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 ${
                      isActive ? "opacity-55 animate-selah-pulse" : "opacity-25"
                    }`}
                    style={{ backgroundColor: node.color }}
                  />
                  {/* Starlight core point */}
                  <span
                    aria-hidden="true"
                    className="relative block rounded-full transition-transform duration-300 group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-[#F5D08A]"
                    style={{
                      width: isActive ? 9 : 6,
                      height: isActive ? 9 : 6,
                      backgroundColor: node.color,
                      boxShadow: `0 0 ${isActive ? 16 : 9}px ${node.color}`,
                    }}
                  />

                  {/* Illuminated small-caps micro-label */}
                  <span
                    className={`pointer-events-none absolute whitespace-nowrap font-sans text-[9px] font-semibold uppercase tracking-[0.11em] transition-all duration-300 sm:text-[10px] ${labelPosClass}`}
                    style={{
                      color: isActive ? "#FAF8F4" : "rgba(248, 247, 244, 0.72)",
                      textShadow: isActive
                        ? `0 0 14px ${node.color}, 0 1px 6px rgba(11, 16, 29, 0.9)`
                        : "0 1px 6px rgba(11, 16, 29, 0.85)",
                    }}
                  >
                    {node.label}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Quiet glassmorphic caption bar displaying the active constellation insight */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
          <div className="rounded-xl border border-white/14 bg-[#0B101D]/72 px-4 py-2.5 text-[#F8F7F4] shadow-lg backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: SELAH_EASE }}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.1em]">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: activeNode.color }}
                  />
                  <span style={{ color: activeNode.color }}>{activeNode.label}</span>
                  <span className="text-slate-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-300/90">{activeNode.sublabel}</span>
                </div>
                <p className="line-clamp-1 text-xs text-slate-200/90 sm:text-right">
                  {activeNode.note}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
