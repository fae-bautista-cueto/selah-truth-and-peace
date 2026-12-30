import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, BookOpen, Compass, PenLine, Users } from "lucide-react";
import {
  fadeUp,
  SELAH_EASE,
  stagger,
  useSafeReducedMotion,
  viewportOnce,
} from "@/lib/landing/animations";

type ContextNodeId = "author" | "audience" | "meaning";

interface CelestialNode {
  id: ContextNodeId;
  starTag: string;
  title: string;
  summary: string;
  calloutTitle: string;
  calloutBody: string;
  /** Muted accent used for pulsing star dot & illuminated constellation line */
  accentHex: string;
  /** High-contrast ink tone for micro-labels on light parchment/ivory */
  accentText: string;
  accentWash: string;
  accentSoft: string;
  accentBorder: string;
  washClass: string;
  verseWashClass: string;
  hoverGlow: string;
  icon: typeof PenLine;
  /** Primary multi-segment constellation path from central star to this node (viewBox 1080x760) */
  branchPath: string;
  /** Secondary dashed sub-branch extending from the main branch */
  subBranchPath: string;
  /** Star vertices along the illuminated branch */
  branchStars: { x: number; y: number; r: number }[];
  /** Node anchor coordinate on the desktop chart */
  nodeAnchor: { x: number; y: number };
  /** Verse card rim intersection point */
  rimAnchor: { x: number; y: number };
}

const CELESTIAL_NODES: CelestialNode[] = [
  {
    id: "author",
    starTag: "PAUL · ROME PRISON",
    title: "Who wrote it",
    summary: "Author, life moment, and the chains that shaped every sentence.",
    calloutTitle: "Paul · Roman house arrest, ~AD 61",
    calloutBody:
      "Paul wrote Philippians while chained to Roman guards, unsure whether his trial would end in release or execution. His calm was forged inside real constraint, not comfort.",
    accentHex: "#D98A4E",
    accentText: "#A85D25",
    accentWash: "#FBEAD6",
    accentSoft: "rgba(217, 138, 78, 0.22)",
    accentBorder: "rgba(217, 138, 78, 0.32)",
    washClass: "bg-gradient-to-br from-[#FBEAD6]/75 via-white/50 to-transparent",
    verseWashClass: "bg-gradient-to-br from-[#FBEAD6]/45 via-white/80 to-white/45",
    hoverGlow:
      "radial-gradient(85% 75% at 14% 12%, rgba(251, 234, 214, 0.55), rgba(255, 255, 255, 0.30) 55%, transparent 85%)",
    icon: PenLine,
    branchPath: "M 540 365 L 352 248 L 238 222 L 194 146",
    subBranchPath: "M 238 222 L 136 296",
    branchStars: [
      { x: 352, y: 248, r: 3.2 },
      { x: 238, y: 222, r: 2.8 },
      { x: 194, y: 146, r: 4.2 },
    ],
    nodeAnchor: { x: 194, y: 146 },
    rimAnchor: { x: 352, y: 248 },
  },
  {
    id: "audience",
    starTag: "PHILIPPIAN CHURCH",
    title: "Who it was written to",
    summary: "The original community, their fears, culture, and what they needed to hear.",
    calloutTitle: "The church in Philippi · First-century Macedonia",
    calloutBody:
      "A faithful young church in a proud Roman colony grieving Paul's imprisonment, facing external pressure, and learning how to stand steady together under fear.",
    accentHex: "#4F6BF6",
    accentText: "#3952CE",
    accentWash: "#DCEAFE",
    accentSoft: "rgba(79, 107, 246, 0.18)",
    accentBorder: "rgba(79, 107, 246, 0.28)",
    washClass: "bg-gradient-to-br from-[#DCEAFE]/70 via-[#EBE5FC]/40 to-transparent",
    verseWashClass: "bg-gradient-to-br from-[#DCEAFE]/42 via-white/80 to-white/45",
    hoverGlow:
      "radial-gradient(85% 75% at 14% 12%, rgba(220, 234, 254, 0.52), rgba(235, 229, 252, 0.30) 55%, transparent 85%)",
    icon: Users,
    branchPath: "M 540 365 L 728 258 L 844 236 L 888 176",
    subBranchPath: "M 844 236 L 946 318",
    branchStars: [
      { x: 728, y: 258, r: 3.2 },
      { x: 844, y: 236, r: 2.8 },
      { x: 888, y: 176, r: 4.2 },
    ],
    nodeAnchor: { x: 888, y: 176 },
    rimAnchor: { x: 728, y: 258 },
  },
  {
    id: "meaning",
    starTag: "CONTEXT OVER ADVICE",
    title: "What it means",
    summary: "The verse held in its setting before applied to yours.",
    calloutTitle: "Truth held in context · Before personal application",
    calloutBody:
      "Not a command to hide anxious feelings, but a lived rhythm from prison: bring every fear honestly to God with gratitude, and let His peace stand guard over a restless mind.",
    accentHex: "#7C6FF0",
    accentText: "#5B4ED1",
    accentWash: "#EBE5FC",
    accentSoft: "rgba(124, 111, 240, 0.18)",
    accentBorder: "rgba(124, 111, 240, 0.30)",
    washClass: "bg-gradient-to-br from-[#EBE5FC]/70 via-white/50 to-transparent",
    verseWashClass: "bg-gradient-to-br from-[#EBE5FC]/42 via-white/80 to-white/45",
    hoverGlow:
      "radial-gradient(85% 75% at 14% 12%, rgba(235, 229, 252, 0.54), rgba(255, 255, 255, 0.30) 55%, transparent 85%)",
    icon: Compass,
    branchPath: "M 540 365 L 540 524 L 516 572 L 558 614",
    subBranchPath: "M 516 572 L 352 586 M 558 614 L 748 576",
    branchStars: [
      { x: 540, y: 524, r: 3.2 },
      { x: 516, y: 572, r: 2.8 },
      { x: 558, y: 614, r: 4.2 },
    ],
    nodeAnchor: { x: 558, y: 614 },
    rimAnchor: { x: 540, y: 524 },
  },
];

interface MinorStar {
  id: string;
  x: number;
  y: number;
  label: string;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle" | "end";
  branchId?: ContextNodeId;
}

/** 8 minor secondary stars positioned in open parchment channels along the star-chart lines */
const MINOR_STARS: MinorStar[] = [
  {
    id: "philippians",
    x: 536,
    y: 108,
    label: "PHILIPPIANS",
    labelX: 536,
    labelY: 94,
    anchor: "middle",
  },
  {
    id: "date",
    x: 238,
    y: 222,
    label: "61–62 AD",
    labelX: 226,
    labelY: 214,
    anchor: "end",
    branchId: "author",
  },
  {
    id: "esv",
    x: 136,
    y: 296,
    label: "ESV",
    labelX: 124,
    labelY: 300,
    anchor: "end",
    branchId: "author",
  },
  {
    id: "epistle",
    x: 168,
    y: 454,
    label: "PRISON EPISTLE",
    labelX: 156,
    labelY: 458,
    anchor: "end",
  },
  {
    id: "macedonia",
    x: 844,
    y: 236,
    label: "MACEDONIA · 41°N",
    labelX: 856,
    labelY: 228,
    anchor: "start",
    branchId: "audience",
  },
  {
    id: "chapter",
    x: 946,
    y: 318,
    label: "CH. 4:6–7",
    labelX: 958,
    labelY: 322,
    anchor: "start",
    branchId: "audience",
  },
  {
    id: "merimnao",
    x: 352,
    y: 586,
    label: "GREEK: MERIMNAO",
    labelX: 340,
    labelY: 590,
    anchor: "end",
    branchId: "meaning",
  },
  {
    id: "verbatim",
    x: 748,
    y: 576,
    label: "VERBATIM",
    labelX: 760,
    labelY: 580,
    anchor: "start",
    branchId: "meaning",
  },
];

interface FieldStar {
  x: number;
  y: number;
  size: number;
  kind: "dot" | "sparkle";
  color: string;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
}

/** 42 minuscule scattered dots & 4-point sparkle stars (1px–3px) on warm parchment */
const STARFIELD: FieldStar[] = [
  { x: 54, y: 66, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.24, duration: 5.2, delay: 0.2 },
  { x: 112, y: 42, size: 2.6, kind: "sparkle", color: "#D98A4E", minOpacity: 0.22, maxOpacity: 0.44, duration: 6.1, delay: 0.8 },
  { x: 358, y: 46, size: 1.1, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.24, duration: 4.8, delay: 1.4 },
  { x: 438, y: 62, size: 1.4, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 6.4, delay: 0.4 },
  { x: 492, y: 34, size: 2.4, kind: "sparkle", color: "#4F6BF6", minOpacity: 0.20, maxOpacity: 0.38, duration: 5.8, delay: 2.1 },
  { x: 616, y: 44, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.23, duration: 4.6, delay: 1.1 },
  { x: 696, y: 66, size: 1.5, kind: "dot", color: "#D98A4E", minOpacity: 0.18, maxOpacity: 0.34, duration: 6.7, delay: 0.5 },
  { x: 756, y: 32, size: 1.1, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 5.0, delay: 1.9 },
  { x: 962, y: 44, size: 2.5, kind: "sparkle", color: "#4F6BF6", minOpacity: 0.20, maxOpacity: 0.40, duration: 6.2, delay: 0.7 },
  { x: 1034, y: 88, size: 1.3, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 4.4, delay: 1.6 },
  { x: 68, y: 184, size: 1.5, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 5.6, delay: 2.3 },
  { x: 108, y: 224, size: 2.8, kind: "sparkle", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.26, duration: 6.8, delay: 0.3 },
  { x: 386, y: 138, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 5.1, delay: 1.2 },
  { x: 468, y: 158, size: 1.6, kind: "dot", color: "#D98A4E", minOpacity: 0.20, maxOpacity: 0.36, duration: 4.9, delay: 2.5 },
  { x: 632, y: 154, size: 2.5, kind: "sparkle", color: "#1F1C18", minOpacity: 0.16, maxOpacity: 0.26, duration: 6.0, delay: 0.9 },
  { x: 714, y: 144, size: 1.2, kind: "dot", color: "#4F6BF6", minOpacity: 0.18, maxOpacity: 0.34, duration: 5.4, delay: 1.8 },
  { x: 998, y: 212, size: 1.4, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 6.3, delay: 0.6 },
  { x: 1044, y: 268, size: 1.1, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.23, duration: 4.5, delay: 2.0 },
  { x: 48, y: 342, size: 1.3, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 5.7, delay: 1.5 },
  { x: 88, y: 394, size: 2.6, kind: "sparkle", color: "#D98A4E", minOpacity: 0.20, maxOpacity: 0.40, duration: 6.5, delay: 0.1 },
  { x: 204, y: 334, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 4.7, delay: 2.2 },
  { x: 234, y: 406, size: 1.4, kind: "dot", color: "#4F6BF6", minOpacity: 0.18, maxOpacity: 0.34, duration: 5.9, delay: 1.0 },
  { x: 866, y: 344, size: 1.3, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 5.3, delay: 0.4 },
  { x: 988, y: 396, size: 2.7, kind: "sparkle", color: "#4F6BF6", minOpacity: 0.20, maxOpacity: 0.38, duration: 6.6, delay: 1.7 },
  { x: 1036, y: 446, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.24, duration: 4.8, delay: 2.4 },
  { x: 66, y: 508, size: 1.1, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 5.5, delay: 0.8 },
  { x: 118, y: 562, size: 1.5, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 6.1, delay: 1.3 },
  { x: 226, y: 522, size: 2.4, kind: "sparkle", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 4.6, delay: 2.6 },
  { x: 282, y: 638, size: 1.2, kind: "dot", color: "#D98A4E", minOpacity: 0.18, maxOpacity: 0.34, duration: 6.9, delay: 0.5 },
  { x: 184, y: 676, size: 2.6, kind: "sparkle", color: "#D98A4E", minOpacity: 0.20, maxOpacity: 0.38, duration: 5.2, delay: 1.9 },
  { x: 96, y: 696, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.23, duration: 4.4, delay: 0.9 },
  { x: 326, y: 716, size: 1.3, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 6.0, delay: 1.6 },
  { x: 432, y: 556, size: 1.1, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 5.0, delay: 0.2 },
  { x: 642, y: 552, size: 1.4, kind: "dot", color: "#4F6BF6", minOpacity: 0.18, maxOpacity: 0.32, duration: 6.4, delay: 2.1 },
  { x: 786, y: 648, size: 1.3, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.25, duration: 4.9, delay: 0.7 },
  { x: 856, y: 534, size: 2.5, kind: "sparkle", color: "#1F1C18", minOpacity: 0.16, maxOpacity: 0.26, duration: 5.8, delay: 1.4 },
  { x: 928, y: 618, size: 1.5, kind: "dot", color: "#D98A4E", minOpacity: 0.18, maxOpacity: 0.35, duration: 6.7, delay: 0.3 },
  { x: 992, y: 552, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.24, duration: 4.5, delay: 2.3 },
  { x: 964, y: 696, size: 2.4, kind: "sparkle", color: "#4F6BF6", minOpacity: 0.20, maxOpacity: 0.38, duration: 6.2, delay: 1.1 },
  { x: 842, y: 718, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 5.4, delay: 1.8 },
  { x: 1038, y: 654, size: 1.1, kind: "dot", color: "#1F1C18", minOpacity: 0.14, maxOpacity: 0.22, duration: 4.7, delay: 0.6 },
  { x: 298, y: 174, size: 1.2, kind: "dot", color: "#1F1C18", minOpacity: 0.15, maxOpacity: 0.24, duration: 5.6, delay: 2.0 },
];

function roundCoord(value: number, decimals = 2): number {
  return Number(value.toFixed(decimals));
}

/** 12 subtle astronomical compass ticks along the outer 348px guide circle */
const COMPASS_TICKS = Array.from({ length: 12 }, (_, idx) => {
  const angle = (idx * 30 * Math.PI) / 180;
  const cx = 540;
  const cy = 365;
  const rInner = 342;
  const rOuter = 354;
  return {
    x1: roundCoord(cx + Math.cos(angle) * rInner),
    y1: roundCoord(cy + Math.sin(angle) * rInner),
    x2: roundCoord(cx + Math.cos(angle) * rOuter),
    y2: roundCoord(cy + Math.sin(angle) * rOuter),
  };
});

function sparklePath(cx: number, cy: number, s: number) {
  const top = roundCoord(cy - s, 1);
  const right = roundCoord(cx + s, 1);
  const bottom = roundCoord(cy + s, 1);
  const left = roundCoord(cx - s, 1);
  return `M ${cx} ${top} Q ${cx} ${cy} ${right} ${cy} Q ${cx} ${cy} ${cx} ${bottom} Q ${cx} ${cy} ${left} ${cy} Q ${cx} ${cy} ${cx} ${top} Z`;
}

export function ContextLayer() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<ContextNodeId>("author");
  const prefersReducedMotion = useSafeReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const chartY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReducedMotion ? 0 : -16, prefersReducedMotion ? 0 : 18],
  );

  const activeNode = CELESTIAL_NODES.find((n) => n.id === activeId) ?? CELESTIAL_NODES[0];
  const ActiveIcon = activeNode.icon;

  return (
    <section
      ref={sectionRef}
      id="context"
      className="relative isolate scroll-mt-20 overflow-hidden border-y border-[#1F1C18]/[0.08] bg-[#F7F4EE] py-20 text-[#1F1C18] md:py-28"
      aria-labelledby="context-title"
    >
      {/* Luminous warm celestial pastel halo radiating behind the verse card & constellation lines */}
      <motion.div
        aria-hidden="true"
        style={{ y: chartY }}
        className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10"
      >
        {/* Warm Sunrise Amber (~50% opacity) in center-left behind "Who wrote it" node */}
        <div
          className="pointer-events-none absolute left-[6%] top-[20%] h-[460px] w-[480px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(60% 58% at 50% 50%, rgba(251, 234, 214, 0.62) 0%, rgba(251, 234, 214, 0.34) 48%, transparent 78%)",
          }}
        />
        {/* Soft Sky (~50% opacity) toward top-right behind "Who it was written to" node */}
        <div
          className="pointer-events-none absolute right-[6%] top-[16%] h-[460px] w-[480px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(60% 58% at 50% 50%, rgba(220, 234, 254, 0.62) 0%, rgba(220, 234, 254, 0.32) 48%, transparent 78%)",
          }}
        />
        {/* Faint Lavender (~45% opacity) blooming softly under the central verse card */}
        <div
          className="pointer-events-none absolute left-1/2 top-[58%] h-[440px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(60% 56% at 50% 50%, rgba(235, 229, 252, 0.56) 0%, rgba(235, 229, 252, 0.28) 50%, transparent 78%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        {/* Centered Editorial Header */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-xs font-medium uppercase tracking-[0.11em] text-[#645E55]"
          >
            Bible · Read the whole truth
          </motion.p>
          <motion.h2
            id="context-title"
            variants={fadeUp}
            className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-[#1F1C18] md:text-5xl lg:text-[54px]"
          >
            Read the whole truth.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-[#645E55] md:text-lg"
          >
            Verses out of context can wound. Selah anchors Scripture in the people, place, and
            purpose it was first given to.
          </motion.p>
        </motion.div>

        {/* DESKTOP EDITORIAL CELESTIAL STAR CHART (lg+) */}
        <div className="relative mt-14 hidden lg:block lg:min-h-[760px]">
          {/* Literal Custom SVG Constellation Diagram printed on warm parchment */}
          <svg
            viewBox="0 0 1080 760"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="parchment-star-center-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                <stop offset="42%" stopColor={activeNode.accentHex} stopOpacity="0.16" />
                <stop offset="100%" stopColor="#F7F4EE" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* 1. Faint Concentric Astronomical Guide Arcs & Compass Ticks */}
            <g>
              <circle
                cx="540"
                cy="365"
                r="348"
                stroke="#1F1C18"
                strokeOpacity="0.08"
                strokeWidth="1"
                strokeDasharray="2 7"
              />
              <circle
                cx="540"
                cy="365"
                r="242"
                stroke="#1F1C18"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
              {/* Subtle celestial meridian curve */}
              <path
                d="M 248 64 Q 540 162 832 64"
                stroke="#1F1C18"
                strokeOpacity="0.06"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
              {COMPASS_TICKS.map((tick, idx) => (
                <line
                  key={idx}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke="#1F1C18"
                  strokeOpacity="0.12"
                  strokeWidth="1"
                />
              ))}
            </g>

            {/* 2. Tiny Background Starfield (42 minuscule dots & 4-point sparkle stars with slow twinkle) */}
            <g>
              {STARFIELD.map((star, idx) =>
                star.kind === "sparkle" ? (
                  <motion.path
                    key={`sp-${idx}`}
                    d={sparklePath(star.x, star.y, star.size)}
                    fill={star.color}
                    initial={{ opacity: star.minOpacity }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: star.maxOpacity }
                        : { opacity: [star.minOpacity, star.maxOpacity, star.minOpacity] }
                    }
                    transition={{
                      duration: star.duration,
                      delay: star.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ) : (
                  <motion.circle
                    key={`dt-${idx}`}
                    cx={star.x}
                    cy={star.y}
                    r={star.size}
                    fill={star.color}
                    initial={{ opacity: star.minOpacity }}
                    animate={
                      prefersReducedMotion
                        ? { opacity: star.maxOpacity }
                        : { opacity: [star.minOpacity, star.maxOpacity, star.minOpacity] }
                    }
                    transition={{
                      duration: star.duration,
                      delay: star.delay,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ),
              )}
            </g>

            {/* 3. Outer Star-Chart Constellation Lattice (crisp 1px solid & dashed parchment ink lines) */}
            <g stroke="#1F1C18" strokeWidth="1" strokeLinecap="round">
              {/* Upper ridge linking Top-Left -> PHILIPPIANS -> Top-Right */}
              <path
                d="M 308 92 L 536 108 L 774 114"
                strokeOpacity="0.22"
                strokeDasharray="3 5"
              />
              {/* Left wing constellation chord */}
              <path d="M 136 296 L 168 454 L 352 586" strokeOpacity="0.2" />
              {/* Right wing constellation chord */}
              <path d="M 946 318 L 912 462 L 748 576" strokeOpacity="0.2" />
              {/* Subtle vertical celestial sightline from PHILIPPIANS star down toward central star */}
              <path
                d="M 536 108 L 540 218"
                strokeOpacity="0.22"
                strokeDasharray="2 5"
              />
            </g>

            {/* 4. Central Glowing Star Node anchored directly behind the Philippians 4:6–7 verse card */}
            <g>
              <circle cx="540" cy="365" r="196" fill="url(#parchment-star-center-glow)" />
              {/* Delicate star-chart cardinal rays peeking subtly around the verse card */}
              <line
                x1="540"
                y1="196"
                x2="540"
                y2="544"
                stroke="#1F1C18"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
              <line
                x1="224"
                y1="365"
                x2="856"
                y2="365"
                stroke="#1F1C18"
                strokeOpacity="0.14"
                strokeWidth="1"
                strokeDasharray="2 6"
              />
              {/* Crisp 4-point crown star perched at top seam of the central verse card */}
              <path
                d={sparklePath(540, 214, 7.5)}
                fill={activeNode.accentHex}
                opacity="0.72"
                style={{ transition: "fill 300ms ease" }}
              />
              <circle cx="540" cy="214" r="2.2" fill="#FAF8F3" />
            </g>

            {/* 5. Interactive Constellation Branch Lines (illuminate smoothly on hover/click) */}
            {CELESTIAL_NODES.map((node) => {
              const isActive = node.id === activeId;
              return (
                <g key={node.id}>
                  {/* Soft tinted glow halo when this branch is active */}
                  <path
                    d={node.branchPath}
                    stroke={node.accentHex}
                    strokeOpacity={isActive ? 0.2 : 0}
                    strokeWidth={5.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ transition: "stroke-opacity 300ms ease-out" }}
                  />
                  {/* Primary constellation branch line (solid 1px ink -> 1.5px accent at 0.85 opacity) */}
                  <path
                    d={node.branchPath}
                    stroke={isActive ? node.accentHex : "#1F1C18"}
                    strokeOpacity={isActive ? 0.85 : 0.26}
                    strokeWidth={isActive ? 1.5 : 1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                      transition:
                        "stroke 300ms ease-out, stroke-opacity 300ms ease-out, stroke-width 300ms ease-out",
                    }}
                  />
                  {/* Secondary dashed branch extending to minor stars */}
                  <path
                    d={node.subBranchPath}
                    stroke={isActive ? node.accentHex : "#1F1C18"}
                    strokeOpacity={isActive ? 0.58 : 0.22}
                    strokeWidth={isActive ? 1.2 : 1}
                    strokeDasharray="3 5"
                    strokeLinecap="round"
                    style={{
                      transition:
                        "stroke 300ms ease-out, stroke-opacity 300ms ease-out, stroke-width 300ms ease-out",
                    }}
                  />
                  {/* Star vertices along this branch */}
                  {node.branchStars.map((pt, i) => (
                    <g key={i}>
                      {isActive && i === 0 && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="9"
                          fill={node.accentHex}
                          opacity="0.2"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? pt.r + 0.6 : pt.r}
                        fill={isActive ? node.accentHex : "#1F1C18"}
                        fillOpacity={isActive ? 0.9 : 0.34}
                        style={{
                          transition:
                            "fill 300ms ease-out, fill-opacity 300ms ease-out",
                        }}
                      />
                    </g>
                  ))}
                </g>
              );
            })}

            {/* 6. Minor Secondary Stars + Museum-Grade Tracked Uppercase Coordinate Tags (35% opacity) */}
            <g>
              {MINOR_STARS.map((star) => {
                const branchActive = star.branchId === activeId;
                const activeAccent = branchActive
                  ? CELESTIAL_NODES.find((n) => n.id === star.branchId)?.accentText ?? "#1F1C18"
                  : "#1F1C18";
                return (
                  <g key={star.id}>
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={branchActive ? 3.2 : 2.3}
                      fill={branchActive ? activeAccent : "#1F1C18"}
                      fillOpacity={branchActive ? 0.8 : 0.35}
                      style={{ transition: "fill 300ms ease-out, fill-opacity 300ms ease-out" }}
                    />
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r={6.5}
                      stroke={branchActive ? activeAccent : "#1F1C18"}
                      strokeOpacity={branchActive ? 0.3 : 0.12}
                      strokeWidth="0.8"
                      style={{ transition: "stroke 300ms ease-out, stroke-opacity 300ms ease-out" }}
                    />
                    <text
                      x={star.labelX}
                      y={star.labelY}
                      textAnchor={star.anchor}
                      fill={branchActive ? activeAccent : "#1F1C18"}
                      fillOpacity={branchActive ? 0.72 : 0.36}
                      fontFamily='"Plus Jakarta Sans", system-ui, sans-serif'
                      fontSize="9.5"
                      fontWeight="600"
                      letterSpacing="0.14em"
                      style={{ transition: "fill 300ms ease-out, fill-opacity 300ms ease-out" }}
                    >
                      {star.label}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Desktop Interactive Constellation Nodes (Organic Star-Chart Placement) + Central Verse Card */}
          <div className="relative z-10 flex min-h-[760px] flex-col justify-between py-2">
            {/* Top Organic Row: Node 1 (Top-Left, higher) + Node 2 (Top-Right, offset slightly lower) */}
            <div
              role="tablist"
              aria-label="Constellation scripture context nodes"
              className="flex items-start justify-between gap-8"
            >
              <div className="w-[304px] shrink-0">
                <StarNodeCard
                  node={CELESTIAL_NODES[0]}
                  isActive={activeId === CELESTIAL_NODES[0].id}
                  onActivate={() => setActiveId(CELESTIAL_NODES[0].id)}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
              </div>

              <div className="mt-8 w-[304px] shrink-0">
                <StarNodeCard
                  node={CELESTIAL_NODES[1]}
                  isActive={activeId === CELESTIAL_NODES[1].id}
                  onActivate={() => setActiveId(CELESTIAL_NODES[1].id)}
                  prefersReducedMotion={Boolean(prefersReducedMotion)}
                />
              </div>
            </div>

            {/* Centerpiece: Philippians 4:6–7 Frosted Verse Card anchored over the central star */}
            <div className="mx-auto my-8 w-full max-w-[590px]">
              <CentralVerseCard activeNode={activeNode} ActiveIcon={ActiveIcon} />
            </div>

            {/* Bottom Organic Row: Node 3 (Bottom-Center, subtle star-chart offset) */}
            <div className="mx-auto w-[344px] translate-x-5">
              <StarNodeCard
                node={CELESTIAL_NODES[2]}
                isActive={activeId === CELESTIAL_NODES[2].id}
                onActivate={() => setActiveId(CELESTIAL_NODES[2].id)}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
                centered
              />
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET RESPONSIVE CONSTELLATION (below lg) */}
        <div className="relative mt-12 lg:hidden">
          {/* Central Verse Card cleanly on top */}
          <CentralVerseCard
            activeNode={activeNode}
            ActiveIcon={ActiveIcon}
            idPrefix="mobile-"
          />

          {/* Clean vertical connecting SVG star-line flowing down between the 3 interactive nodes */}
          <div className="relative mt-6 pl-9 sm:pl-11">
            {/* Vertical constellation spine SVG */}
            <svg
              viewBox="0 0 32 360"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-6 left-1 top-0 h-[calc(100%-1.5rem)] w-8"
              fill="none"
              aria-hidden="true"
            >
              {/* Faint background dashed spine */}
              <line
                x1="16"
                y1="0"
                x2="16"
                y2="360"
                stroke="#1F1C18"
                strokeOpacity="0.22"
                strokeWidth="1"
                strokeDasharray="3 5"
                vectorEffect="non-scaling-stroke"
              />
              {/* Illuminated vertical progress line matching active node */}
              <line
                x1="16"
                y1="0"
                x2="16"
                y2={activeId === "author" ? 64 : activeId === "audience" ? 185 : 312}
                stroke={activeNode.accentHex}
                strokeOpacity="0.85"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                style={{ transition: "stroke 300ms ease-out" }}
              />
            </svg>

            <div
              role="tablist"
              aria-label="Constellation scripture context nodes"
              className="flex flex-col gap-4"
            >
              {CELESTIAL_NODES.map((node, index) => {
                const isActive = node.id === activeId;
                const mobileCoord =
                  index === 0 ? "61–62 AD" : index === 1 ? "CH. 4:6–7" : "GREEK: MERIMNAO";
                return (
                  <div key={node.id} className="relative">
                    {/* Star vertex marker on the vertical connecting star-line */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -left-[29px] top-6 flex h-4 w-4 items-center justify-center sm:-left-[37px]"
                    >
                      {isActive && !prefersReducedMotion && (
                        <span
                          className="absolute inset-0 rounded-full opacity-35 animate-selah-pulse"
                          style={{ backgroundColor: node.accentHex }}
                        />
                      )}
                      <span
                        className="relative h-2.5 w-2.5 rounded-full border border-[#F7F4EE] transition-all duration-300"
                        style={{
                          backgroundColor: isActive ? node.accentHex : "rgba(31, 28, 24, 0.32)",
                        }}
                      />
                    </span>

                    <div className="mb-1.5 flex items-center gap-2 font-sans text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#1F1C18]/40">
                      <span>{mobileCoord}</span>
                      <span aria-hidden="true">·</span>
                      <span>ESV</span>
                    </div>

                    <StarNodeCard
                      node={node}
                      isActive={isActive}
                      onActivate={() => setActiveId(node.id)}
                      prefersReducedMotion={Boolean(prefersReducedMotion)}
                      idPrefix="mobile-"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom link in tracked uppercase sans */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 border-t border-[#1F1C18]/[0.08] pt-8 text-center font-sans text-xs uppercase tracking-[0.11em] text-[#645E55]"
        >
          <span>Want to search your own struggle?</span>
          <a
            href="#truth"
            onClick={(e) => {
              const target = document.getElementById("truth");
              if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-[#1F1C18] underline-offset-4 transition-all duration-300 ease-out hover:text-[#4F6BF6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/40"
          >
            Try Truth Search{" "}
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function CentralVerseCard({
  activeNode,
  ActiveIcon,
  idPrefix = "",
}: {
  activeNode: CelestialNode;
  ActiveIcon: typeof PenLine;
  idPrefix?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="relative"
    >
      {/* Subtle parchment light glow behind central verse card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-[2rem] blur-2xl transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(58% 54% at 50% 48%, rgba(255, 255, 255, 0.78), ${activeNode.accentSoft} 52%, transparent 78%)`,
        }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-[#1F1C18]/[0.06] bg-white/85 p-6 shadow-[0_8px_30px_rgb(31,28,24,0.04)] backdrop-blur-md transition-all duration-300 ease-out sm:p-8">
        {/* Soft ambient pastel tint sheen responding gently to active node */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-45 transition-all duration-300 ease-out ${activeNode.verseWashClass}`}
        />
        {/* Subtle open-book center spine crease */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#1F1C18]/[0.06] to-transparent sm:block"
        />
        {/* Delicate top accent hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-12 top-0 h-px transition-all duration-300 ease-out"
          style={{
            background: `linear-gradient(90deg, transparent, ${activeNode.accentHex}, transparent)`,
            opacity: 0.5,
          }}
        />

        {/* Top scripture reference row */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-[#645E55]">
          <div className="flex items-center gap-2">
            <BookOpen
              className="h-3.5 w-3.5 transition-colors duration-300 ease-out"
              style={{ color: activeNode.accentText }}
              aria-hidden="true"
            />
            <span className="font-semibold text-[#1F1C18]">Philippians 4:6–7</span>
            <span aria-hidden="true">·</span>
            <span>Verbatim Scripture</span>
          </div>
          <span
            className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors duration-300 ease-out"
            style={{ color: activeNode.accentText }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: activeNode.accentHex }}
              aria-hidden="true"
            />
            {activeNode.starTag}
          </span>
        </div>

        {/* Scripture passage */}
        <blockquote className="relative z-10 mt-5 font-serif text-xl font-normal leading-[1.44] tracking-[-0.01em] text-[#1F1C18] sm:text-2xl md:text-[26px]">
          &ldquo;Do not be anxious about anything, but in every situation, by prayer and petition,
          with thanksgiving, present your requests to God. And the peace of God, which transcends
          all understanding, will guard your hearts and your minds in Christ Jesus.&rdquo;
        </blockquote>

        {/* Crisp Editorial Annotation Panel updated smoothly for the active star node */}
        <div
          id={`${idPrefix}context-anchor-panel`}
          role="tabpanel"
          aria-labelledby={`${idPrefix}context-tab-${activeNode.id}`}
          className="relative z-10 mt-6 rounded-xl border bg-white/55 p-4 backdrop-blur-sm transition-colors duration-300 ease-out sm:p-5"
          style={{ borderColor: activeNode.accentBorder }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, ease: SELAH_EASE }}
            >
              <div className="flex flex-wrap items-center gap-2 font-sans text-xs font-semibold">
                <ActiveIcon
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: activeNode.accentText }}
                  aria-hidden="true"
                />
                <span style={{ color: activeNode.accentText }}>{activeNode.title}</span>
                <span className="text-[#645E55]/60" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-[#1F1C18]">{activeNode.calloutTitle}</span>
              </div>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#645E55]">
                {activeNode.calloutBody}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

function StarNodeCard({
  node,
  isActive,
  onActivate,
  prefersReducedMotion,
  centered = false,
  idPrefix = "",
}: {
  node: CelestialNode;
  isActive: boolean;
  onActivate: () => void;
  prefersReducedMotion: boolean;
  centered?: boolean;
  idPrefix?: string;
}) {
  const Icon = node.icon;

  return (
    <button
      id={`${idPrefix}context-tab-${node.id}`}
      type="button"
      role="tab"
      aria-selected={isActive}
      aria-controls={`${idPrefix}context-anchor-panel`}
      onClick={onActivate}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className="group relative w-full cursor-pointer overflow-hidden rounded-2xl border border-[#1F1C18]/[0.06] bg-white/85 p-5 text-left shadow-[0_8px_30px_rgb(31,28,24,0.04)] backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#1F1C18]/[0.11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/45 sm:p-6"
      style={isActive ? { borderColor: node.accentBorder } : undefined}
    >
      {/* Subtle pastel light wash tint on hover or active */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out ${
          isActive ? "opacity-75" : "opacity-35 group-hover:opacity-75"
        } ${node.washClass}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{ background: node.hoverGlow }}
      />

      <div className={`relative z-10 flex items-start gap-3 ${centered ? "sm:items-center" : ""}`}>
        {/* Icon chip */}
        <span
          className="relative mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl border transition-all duration-300 ease-out"
          style={{
            backgroundColor: isActive ? node.accentWash : "rgba(255, 255, 255, 0.65)",
            borderColor: isActive ? node.accentBorder : "rgba(31, 28, 24, 0.06)",
            color: isActive ? node.accentText : "#645E55",
          }}
        >
          <Icon className="relative h-4 w-4" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.11em] transition-colors duration-300 ease-out"
              style={{ color: isActive ? node.accentText : "#645E55" }}
            >
              {/* Small pulsing star dot in node's muted accent color */}
              <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
                {!prefersReducedMotion && (
                  <span
                    aria-hidden="true"
                    className={`absolute -inset-1 rounded-full animate-selah-pulse ${
                      isActive ? "opacity-55" : "opacity-30"
                    }`}
                    style={{ backgroundColor: node.accentHex }}
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative h-2 w-2 rounded-full"
                  style={{ backgroundColor: node.accentHex }}
                />
              </span>
              {node.starTag}
            </span>
          </div>
          <h3 className="mt-1 font-sans text-[15px] font-semibold text-[#1F1C18]">{node.title}</h3>
          <p className="mt-1 font-sans text-xs leading-relaxed text-[#645E55] sm:text-[13px]">
            {node.summary}
          </p>
        </div>
      </div>
    </button>
  );
}
