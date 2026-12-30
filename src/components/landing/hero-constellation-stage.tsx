import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import heroBibleObject from "@/assets/images/hero_bible_object_1798582493266.jpg";
import { SELAH_EASE, useSafeReducedMotion } from "@/lib/landing/animations";

interface ConstellationNode {
  id: string;
  label: string;
  caption: string;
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
    caption: "Written by Paul in Rome",
    x: 168,
    y: 132,
    color: "#F5D08A",
    labelAlign: "left",
    driftDelay: "0s",
  },
  {
    id: "philippi",
    label: "PHILIPPI",
    caption: "Sent to the church in Philippi",
    x: 122,
    y: 256,
    color: "#FBEAD6",
    labelAlign: "left",
    driftDelay: "1.2s",
  },
  {
    id: "context",
    label: "HISTORICAL CONTEXT",
    caption: "Verbatim Scripture in full context",
    x: 402,
    y: 86,
    color: "#FAF8F4",
    labelAlign: "center",
    driftDelay: "0.5s",
  },
  {
    id: "community",
    label: "ORIGINAL COMMUNITY",
    caption: "Read as its first readers heard it",
    x: 632,
    y: 144,
    color: "#DCEAFE",
    labelAlign: "right",
    driftDelay: "1.7s",
  },
  {
    id: "whole-truth",
    label: "THE WHOLE TRUTH",
    caption: "Verbatim Scripture in full context",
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

        {/* Editorial midnight-to-warm-light gradient scrim keeping the open Bible as the clear star */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(11, 16, 29, 0.72) 0%, rgba(15, 23, 42, 0.44) 40%, rgba(15, 23, 42, 0.1) 66%, rgba(11, 16, 29, 0.3) 100%)",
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

            {/* Secondary constellation lattice threads between nodes (ultra-thin 1px) */}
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
                  stroke={touchesActive ? "rgba(250, 248, 244, 0.46)" : "rgba(250, 248, 244, 0.22)"}
                  strokeWidth={1}
                  strokeDasharray="2 6"
                  style={{ transition: "stroke 300ms ease" }}
                />
              );
            })}

            {/* Ultra-thin 1px white/amber filaments rising from the open Bible pages (40%–55% opacity) */}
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
                      strokeOpacity={0.18}
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                  )}
                  <path
                    d={path}
                    stroke={isActive ? node.color : "#FAF8F4"}
                    strokeOpacity={isActive ? 0.55 : 0.4}
                    strokeWidth={1}
                    strokeLinecap="round"
                    style={{ transition: "stroke 300ms ease, stroke-opacity 300ms ease" }}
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
                r={s.r * 0.85}
                fill="#FAF8F4"
                opacity={s.o * 0.65}
              />
            ))}

            {/* Glowing origin point nestled at the center spine of the open Bible */}
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r={20} fill="url(#hero-spine-glow)" />
            <circle cx={ORIGIN.x} cy={ORIGIN.y} r={2.8} fill="#FAF8F4" />
          </svg>

          {/* Interactive starlight nodes & light, borderless tracked-out uppercase micro-labels */}
          {CONSTELLATION_NODES.map((node) => {
            const isActive = node.id === activeId;
            const leftPct = (node.x / 800) * 100;
            const topPct = (node.y / 600) * 100;
            const labelPosClass =
              node.labelAlign === "left"
                ? "left-3 top-1/2 -translate-y-1/2 text-left"
                : node.labelAlign === "right"
                  ? "right-3 top-1/2 -translate-y-1/2 text-right"
                  : "bottom-3 left-1/2 -translate-x-1/2 text-center";

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                onFocus={() => setActiveId(node.id)}
                aria-pressed={isActive}
                aria-label={`${node.label}: ${node.caption}`}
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
                    className={`absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300 ${
                      isActive ? "opacity-50 animate-selah-pulse" : "opacity-20"
                    }`}
                    style={{ backgroundColor: node.color }}
                  />
                  {/* Tiny glowing dot */}
                  <span
                    aria-hidden="true"
                    className="relative block rounded-full transition-transform duration-300 group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-[#F5D08A]"
                    style={{
                      width: isActive ? 6 : 4.5,
                      height: isActive ? 6 : 4.5,
                      backgroundColor: node.color,
                      boxShadow: `0 0 ${isActive ? 12 : 7}px ${node.color}`,
                    }}
                  />

                  {/* Borderless tracked-out uppercase micro-label (no heavy pill background) */}
                  <span
                    className={`pointer-events-none absolute whitespace-nowrap font-sans text-[10px] font-normal uppercase tracking-[0.14em] text-white/90 drop-shadow-sm transition-opacity duration-300 sm:text-[11px] ${labelPosClass} ${
                      isActive ? "opacity-100" : "opacity-75 group-hover:opacity-95"
                    }`}
                  >
                    {node.label}
                  </span>
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Clean, concise single-line caption that never truncates */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
          <div className="rounded-xl border border-white/12 bg-[#0B101D]/58 px-4 py-2.5 text-center backdrop-blur-md">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeNode.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.22, ease: SELAH_EASE }}
                className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 font-sans text-[11px] leading-snug text-white/90 sm:text-xs"
              >
                <span className="font-medium uppercase tracking-[0.12em] text-[#F5D08A]">
                  Philippians 4:6–7
                </span>
                <span className="text-white/45" aria-hidden="true">
                  ·
                </span>
                <span className="font-normal text-white/90">{activeNode.caption}</span>
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
