import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight, Loader2, Check, Sparkles } from "lucide-react";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { joinWaitlist } from "@/lib/landing/waitlist.functions";

const STORAGE_KEY = "selah-waitlist-joined";
const emailSchema = z.string().trim().toLowerCase().email("Please enter a valid email address.").max(255);


export function CtaSection() {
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
        toast.success("You're on the list. Look out for early access updates from Selah Guided Way.");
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
      id="waitlist"
      className="relative scroll-mt-20 py-12 md:py-16"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-background/85 p-6 shadow-[var(--shadow-elegant)] backdrop-blur md:p-8"
        >
          {/* top gradient stripe */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
            style={{ backgroundImage: "var(--gradient-cta)" }}
          />
          <CtaBackdrop />

          {/* inner dark box */}
          <div className="relative rounded-[1.5rem] bg-slate-950/90 px-6 py-10 text-white shadow-[0_24px_80px_-20px_rgba(0,0,0,0.35)] backdrop-blur md:px-14 md:py-14">
            {/* subtle inner glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[1.5rem] opacity-60"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 0%, oklch(0.62 0.19 268 / 0.2), transparent 60%), radial-gradient(ellipse at 80% 100%, oklch(0.55 0.24 295 / 0.12), transparent 45%)",
              }}
            />

            <div className="relative text-center">
              <motion.div
                variants={fadeUp}
                className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary to-prayer text-primary-foreground shadow-lg shadow-primary/25"
              >
                <Sparkles className="h-6 w-6" aria-hidden />
              </motion.div>

              <motion.h2
                id="cta-title"
                variants={fadeUp}
                className="mt-5 text-balance font-display text-3xl font-semibold leading-tight text-white md:text-5xl"
              >
                Build a more{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: "var(--gradient-cta)" }}
                >
                  prayerful world
                </span>{" "}
                — together.
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate-200/80"
              >
                Selah Guided Way is opening in stages. Join early access to help shape it and
                be one of the first in.
              </motion.p>

              {state === "done" ? (
                <motion.div
                  variants={fadeUp}
                  role="status"
                  aria-live="polite"
                  className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-6 py-8 text-white shadow-[var(--shadow-elegant)] backdrop-blur"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-5 w-5" aria-hidden />
                  </span>
                  <p className="font-display text-xl font-semibold">You're on the list.</p>
                  <p className="text-sm text-slate-300">
                    We'll send a quiet note as soon as Selah Guided Way opens your early access spot. No spam, ever.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="rounded-full border-white/20 bg-white/10 px-4 text-white hover:bg-white/15 hover:text-white"
                    >
                      <a
                        href="https://selah-prayer-app.lovable.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Try the App <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                      </a>
                    </Button>
                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                      <Sparkles className="h-3 w-3" aria-hidden /> Add another email
                    </button>
                  </div>
                </motion.div>
              ) : (
                <>
                  <motion.form
                    variants={fadeUp}
                    onSubmit={onSubmit}
                    noValidate
                    className="relative mx-auto mt-10 flex max-w-md flex-col gap-3"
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
                        className="h-12 rounded-full border-white/10 bg-white/10 px-5 text-base text-white placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-primary/40"
                        autoComplete="email"
                        aria-invalid={error && !email.trim() ? true : undefined}
                        aria-errormessage={error ? "waitlist-error" : undefined}
                        disabled={busy}
                      />
                      <Button
                        type="submit"
                        size="lg"
                        disabled={busy}
                        aria-busy={busy}
                        className="h-12 rounded-full px-6 shadow-[var(--shadow-elegant)]"
                      >
                        {busy ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                            <span className="sr-only">Joining…</span>
                          </>
                        ) : (
                          <>
                            Join Early Access <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                          </>
                        )}
                      </Button>
                    </div>

                    <label
                      htmlFor="waitlist-age-confirm"
                      className="mt-1 flex cursor-pointer items-start gap-2.5 px-1 text-left text-xs leading-relaxed text-slate-300"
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
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-white/10 accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                      />
                      <span>
                        I confirm I am at least 13 years old and agree to the{" "}
                        <a
                          href="/privacy"
                          className="text-white underline underline-offset-4 transition-colors hover:text-slate-200"
                        >
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>
                  </motion.form>

                  <div
                    id="waitlist-error"
                    role="alert"
                    aria-live="polite"
                    className="mx-auto mt-3 min-h-[1.25rem] max-w-md text-sm text-red-300"
                  >
                    {error}
                  </div>

                  <motion.p variants={fadeUp} className="mt-2 text-xs text-slate-400">
                    No spam. Unsubscribe anytime.
                  </motion.p>

                  <motion.div
                    variants={fadeUp}
                    className="mt-6 flex flex-col items-center justify-center gap-2 border-t border-white/10 pt-6 sm:flex-row sm:gap-3"
                  >
                    <span className="text-xs text-slate-300">Ready to test it now?</span>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="rounded-full border-white/20 bg-white/10 px-4 text-white hover:bg-white/15 hover:text-white"
                    >
                      <a
                        href="https://selah-prayer-app.lovable.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Try the App <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                      </a>
                    </Button>
                  </motion.div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CtaBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[2rem]">
      {/* faint dawn wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.98 0.02 80 / 0.75) 0%, oklch(0.96 0.03 280 / 0.4) 55%, transparent 100%)",
        }}
      />
      {/* rainbow covenant arc, echoing the Shared Prayers wall */}
      <svg
        className="absolute left-1/2 top-0 w-[140%] -translate-x-1/2 opacity-70"
        viewBox="0 0 1400 700"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
      >
        <defs>
          <linearGradient id="cta-arc-truth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.21 263)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="oklch(0.55 0.21 263)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cta-arc-prayer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.24 295)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="oklch(0.55 0.24 295)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cta-arc-primary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.62 0.19 268)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="oklch(0.62 0.19 268)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cta-arc-success" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.7 0.15 160)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="oklch(0.7 0.15 160)" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cta-arc-journal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.15 70)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="oklch(0.78 0.15 70)" stopOpacity="0" />
          </linearGradient>
          <filter id="cta-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>
        <g filter="url(#cta-soft)">
          <path d="M 100 700 A 600 600 0 0 1 1300 700" stroke="url(#cta-arc-truth)" strokeWidth="36" fill="none" />
          <path d="M 140 700 A 560 560 0 0 1 1260 700" stroke="url(#cta-arc-prayer)" strokeWidth="34" fill="none" />
          <path d="M 180 700 A 520 520 0 0 1 1220 700" stroke="url(#cta-arc-primary)" strokeWidth="32" fill="none" />
          <path d="M 220 700 A 480 480 0 0 1 1180 700" stroke="url(#cta-arc-success)" strokeWidth="30" fill="none" />
          <path d="M 260 700 A 440 440 0 0 1 1140 700" stroke="url(#cta-arc-journal)" strokeWidth="28" fill="none" />
        </g>
      </svg>
      {/* soft bottom fade so the inner dark box stays crisp */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-background/95 via-background/75 to-transparent" />
    </div>
  );
}
