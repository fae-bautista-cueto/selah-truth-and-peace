import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, Check, Loader2 } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { fadeUp, stagger, useSafeReducedMotion, viewportOnce } from "@/lib/landing/animations";
import { joinWaitlist } from "@/lib/landing/waitlist.functions";

const STORAGE_KEY = "selah-waitlist-joined";
const LIVE_APP_URL = "https://selah-prayer-app.lovable.app/";
const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Please enter a valid email address.")
  .max(255);

const GLOBE_PRAYER_DOTS = [
  { id: "americas", cx: 192, cy: 198, color: "#D98A4E", delay: "0s" },
  { id: "europe", cx: 306, cy: 158, color: "#4F6BF6", delay: "0.7s" },
  { id: "africa", cx: 328, cy: 274, color: "#3E9A74", delay: "1.4s" },
  { id: "south-asia", cx: 416, cy: 226, color: "#7C6FF0", delay: "0.4s" },
  { id: "se-asia", cx: 462, cy: 288, color: "#D98A4E", delay: "1.9s" },
  { id: "latam", cx: 238, cy: 332, color: "#4F6BF6", delay: "1.1s" },
];

const CONSTELLATION_STARS = [
  { cx: 112, cy: 118, r: 1.8, color: "#645E55" },
  { cx: 248, cy: 96, r: 2.1, color: "#D98A4E" },
  { cx: 468, cy: 132, r: 1.9, color: "#4F6BF6" },
  { cx: 138, cy: 406, r: 1.8, color: "#7C6FF0" },
  { cx: 386, cy: 446, r: 2.0, color: "#3E9A74" },
];

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const globeY = useTransform(
    scrollYProgress,
    [0, 1],
    [prefersReducedMotion ? 0 : -20, prefersReducedMotion ? 0 : 20],
  );

  const [email, setEmail] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const join = useServerFn(joinWaitlist);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (localStorage.getItem(STORAGE_KEY) === "1") setState("done");
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setError(null);

    if (honeypot.trim().length > 0) {
      setError("We couldn't process your request. Please try again.");
      return;
    }

    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      return;
    }

    if (!ageConfirmed) {
      setError("Please confirm you are at least 13 years old and agree to the Privacy Policy.");
      return;
    }

    setState("loading");
    try {
      const res = await join({
        data: {
          email: parsed.data,
          ageConfirmed: true,
          website: honeypot,
        },
      });
      if (res.ok) {
        setState("done");
        try {
          localStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
        queryClient.invalidateQueries({ queryKey: ["waitlist-count"] });
        toast.success(
          "You're on the list. Look out for early access updates from Selah Guided Way.",
        );
        setEmail("");
        setAgeConfirmed(false);
        setHoneypot("");
      } else {
        setState("idle");
        setError(res.message ?? "Couldn't join right now.");
      }
    } catch (err) {
      setState("idle");
      const msg = err instanceof Error ? err.message : "Please enter a valid email.";
      setError(msg);
    }
  }

  function reset() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setState("idle");
    setEmail("");
    setAgeConfirmed(false);
    setHoneypot("");
    setError(null);
  }

  const busy = state === "loading";

  return (
    <section
      ref={sectionRef}
      id="waitlist"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-[#1F1C18]/[0.08] bg-[#FAF8F3] py-20 text-[#1F1C18] md:py-28 lg:py-32"
      aria-labelledby="cta-title"
    >
      {/* Expansive soft muted-rainbow halo (sky, lavender, warm peach) glowing gently from the right */}
      <motion.div
        aria-hidden="true"
        style={{ y: globeY }}
        className={`pointer-events-none absolute -inset-x-6 -inset-y-10 -z-10 ${
          prefersReducedMotion ? "" : "animate-selah-drift-alt"
        }`}
      >
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(48% 58% at 88% 36%, rgba(220, 234, 254, 0.62) 0%, transparent 70%), radial-gradient(46% 56% at 80% 62%, rgba(235, 229, 252, 0.56) 0%, transparent 72%), radial-gradient(44% 52% at 68% 78%, rgba(251, 234, 214, 0.52) 0%, transparent 72%)",
          }}
        />
      </motion.div>

      {/* Delicate warm-stone wireframe globe + soft prayer dots bleeding off the right edge */}
      <LightGlobeMotif globeY={globeY} prefersReducedMotion={Boolean(prefersReducedMotion)} />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-xs font-medium uppercase tracking-[0.11em] text-[#645E55]"
          >
            Early Access · Selah Guided Way
          </motion.p>

          <motion.h2
            id="cta-title"
            variants={fadeUp}
            className="mt-4 text-balance font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-[#1F1C18] md:text-5xl lg:text-[54px]"
          >
            Build a more prayerful world — together.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-lg font-sans text-base leading-relaxed text-[#645E55] md:text-lg"
          >
            Selah Guided Way is opening in stages. Join early access to help shape it and be one of
            the first in.
          </motion.p>

          {state === "done" ? (
            <motion.div
              variants={fadeUp}
              role="status"
              aria-live="polite"
              className="mt-10 rounded-2xl border border-[#1F1C18]/[0.08] bg-white/85 p-6 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#DFF2E8] text-[#3E9A74] ring-1 ring-[#3E9A74]/25">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-serif text-2xl font-medium text-[#1F1C18]">
                    You&apos;re on the list.
                  </p>
                  <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#645E55]">
                    We&apos;ll send a quiet note as soon as Selah Guided Way opens your early access
                    spot. No spam, ever.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a
                      href={LIVE_APP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1F1C18]/20 bg-white px-5 py-2.5 font-sans text-sm font-medium text-[#1F1C18] transition-all duration-300 ease-out hover:border-[#1F1C18]/45 hover:bg-[#FAF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/40"
                    >
                      Open the Live App{" "}
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex min-h-[44px] items-center whitespace-nowrap font-sans text-xs font-medium text-[#645E55] underline-offset-4 transition-colors duration-300 hover:text-[#1F1C18] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/40"
                    >
                      Add another email
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <>
              <motion.form
                variants={fadeUp}
                onSubmit={onSubmit}
                noValidate
                className="relative mt-9 flex max-w-lg flex-col gap-3.5"
                aria-describedby={error ? "waitlist-error" : undefined}
              >
                {/* Hidden honeypot field — ignored by humans, rejected if filled by bots */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="waitlist-website">Website</label>
                  <input
                    id="waitlist-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="waitlist-email" className="sr-only">
                    Email address
                  </label>
                  <Input
                    id="waitlist-email"
                    type="email"
                    required
                    inputMode="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    className="h-12 flex-1 rounded-full border-[#1F1C18]/15 bg-white/90 px-5 font-sans text-base text-[#1F1C18] placeholder:text-[#645E55]/75 shadow-[var(--shadow-soft)] transition-all duration-300 focus-visible:border-[#4F6BF6]/55 focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/20"
                    autoComplete="email"
                    aria-invalid={error && !email.trim() ? true : undefined}
                    aria-errormessage={error ? "waitlist-error" : undefined}
                    disabled={busy}
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    aria-busy={busy}
                    className="group inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1F1C18] px-6 font-sans text-sm font-medium text-[#FAF8F3] shadow-[0_12px_30px_-12px_rgba(31,28,24,0.34)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#312C26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F3] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {busy ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Joining…</span>
                      </>
                    ) : (
                      <>
                        <span>Join Early Access</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>

                <label
                  htmlFor="waitlist-age-confirm"
                  className="mt-0.5 flex cursor-pointer items-start gap-2.5 px-1 text-left font-sans text-xs leading-relaxed text-[#645E55]"
                >
                  <input
                    id="waitlist-age-confirm"
                    type="checkbox"
                    required
                    checked={ageConfirmed}
                    onChange={(e) => {
                      setAgeConfirmed(e.target.checked);
                      if (error) setError(null);
                    }}
                    disabled={busy}
                    aria-invalid={error && !ageConfirmed ? true : undefined}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#1F1C18]/25 bg-white accent-[#1F1C18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/50"
                  />
                  <span>
                    I confirm I am at least 13 years old and agree to the{" "}
                    <a
                      href="/privacy"
                      className="font-medium text-[#1F1C18] underline underline-offset-4 transition-colors duration-300 hover:text-[#4F6BF6]"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>

                <div className="flex flex-col gap-1 px-1">
                  {error && (
                    <div
                      id="waitlist-error"
                      role="alert"
                      aria-live="polite"
                      className="font-sans text-sm text-rose-700"
                    >
                      {error}
                    </div>
                  )}
                  <p className="font-sans text-xs text-[#645E55]">No spam. Unsubscribe anytime.</p>
                </div>
              </motion.form>

              {/* Secondary CTA cleanly separated below */}
              <motion.div
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#1F1C18]/[0.08] pt-7"
              >
                <span className="font-sans text-sm text-[#645E55]">Ready to explore right now?</span>
                <a
                  href={LIVE_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border border-[#1F1C18]/20 bg-white/75 px-5 py-2.5 font-sans text-sm font-medium text-[#1F1C18] shadow-[var(--shadow-soft)] backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#1F1C18]/45 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4F6BF6]/40"
                >
                  Open the Live App{" "}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function LightGlobeMotif({
  globeY,
  prefersReducedMotion,
}: {
  globeY: ReturnType<typeof useTransform<number, number>>;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      style={{ y: globeY }}
      className="pointer-events-none absolute -bottom-28 -right-24 -z-10 h-[360px] w-[360px] opacity-40 sm:h-[440px] sm:w-[440px] md:-right-20 md:bottom-auto md:top-1/2 md:h-[520px] md:w-[520px] md:-translate-y-1/2 md:opacity-65 lg:-right-24 lg:h-[640px] lg:w-[640px] lg:opacity-90"
    >
      <svg
        viewBox="0 0 600 600"
        className={`h-full w-full ${prefersReducedMotion ? "" : "animate-selah-drift"}`}
        fill="none"
      >
        <defs>
          <radialGradient id="sanctuary-light-globe-fade" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="58%" stopColor="#EBE5FC" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FAF8F3" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft luminous sphere wash */}
        <circle cx="300" cy="300" r="248" fill="url(#sanctuary-light-globe-fade)" opacity="0.65" />

        {/* Outer delicate coordinate ring & faint constellation web */}
        <circle
          cx="300"
          cy="300"
          r="272"
          stroke="rgba(31, 28, 24, 0.1)"
          strokeDasharray="2 7"
        />
        <g stroke="rgba(31, 28, 24, 0.11)" strokeWidth="0.9" strokeDasharray="2 5">
          <line x1="112" y1="118" x2="192" y2="198" />
          <line x1="248" y1="96" x2="306" y2="158" />
          <line x1="468" y1="132" x2="416" y2="226" />
          <line x1="138" y1="406" x2="238" y2="332" />
          <line x1="386" y1="446" x2="328" y2="274" />
        </g>
        {CONSTELLATION_STARS.map((star, idx) => (
          <circle key={idx} cx={star.cx} cy={star.cy} r={star.r} fill={star.color} opacity="0.55" />
        ))}

        {/* Thin delicate warm-stone wireframe meridians & parallels (#1F1C18 at 10%–15%) */}
        <g transform="rotate(-14 300 300)" stroke="rgba(31, 28, 24, 0.12)" strokeWidth="1">
          <circle cx="300" cy="300" r="240" stroke="rgba(31, 28, 24, 0.16)" />
          <ellipse cx="300" cy="300" rx="188" ry="240" />
          <ellipse cx="300" cy="300" rx="126" ry="240" />
          <ellipse cx="300" cy="300" rx="60" ry="240" />
          <line x1="300" y1="60" x2="300" y2="540" />
          <ellipse cx="300" cy="300" rx="240" ry="64" />
          <ellipse cx="300" cy="215" rx="224" ry="44" />
          <ellipse cx="300" cy="385" rx="224" ry="44" />
          <ellipse cx="300" cy="138" rx="176" ry="26" />
          <ellipse cx="300" cy="462" rx="176" ry="26" />
        </g>

        {/* Delicate prayer arcs linking soft-colored prayer markers */}
        <g
          stroke="rgba(124, 111, 240, 0.28)"
          strokeWidth="1.05"
          strokeDasharray="3 5"
          strokeLinecap="round"
        >
          <path d="M 192 198 Q 252 136 306 158" />
          <path d="M 306 158 Q 374 166 416 226" />
          <path d="M 416 226 Q 446 250 462 288" />
          <path d="M 238 332 Q 286 286 328 274" />
        </g>

        {/* Tiny soft-colored pulsing prayer markers */}
        {GLOBE_PRAYER_DOTS.map((dot) => (
          <g key={dot.id} transform={`translate(${dot.cx} ${dot.cy})`}>
            <circle
              r="11"
              fill={dot.color}
              opacity="0.24"
              className="animate-selah-pulse"
              style={{ animationDelay: dot.delay, transformOrigin: "0px 0px" }}
            />
            <circle r="5.5" fill={dot.color} opacity="0.28" />
            <circle r="2.8" fill={dot.color} opacity="0.92" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}
