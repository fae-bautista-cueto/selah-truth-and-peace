import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRight, Loader2, Check, Globe2, Sparkles } from "lucide-react";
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

    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      return;
    }

    setState("loading");
    try {
      const res = await join({ data: { email: parsed.data } });
      if (res.ok) {
        setState("done");
        try {
          localStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
        queryClient.invalidateQueries({ queryKey: ["waitlist-count"] });
        toast.success("You're on the list. Look out for updates from Selah.");
        setEmail("");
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
    setError(null);
  }

  const busy = state === "loading";

  return (
    <section
      id="waitlist"
      className="relative py-24 md:py-32"
      aria-labelledby="cta-title"
    >
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[2rem] border border-primary/25 bg-background/85 p-10 text-center shadow-[var(--shadow-elegant)] backdrop-blur md:p-16"
        >
          {/* top gradient stripe */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
            style={{ backgroundImage: "var(--gradient-cta)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px -z-10 rounded-[2rem]"
            style={{
              background:
                "radial-gradient(60% 60% at 50% 0%, oklch(0.62 0.19 268 / 0.38), transparent 70%), radial-gradient(50% 50% at 100% 100%, oklch(0.55 0.24 295 / 0.28), transparent 70%), radial-gradient(45% 45% at 0% 100%, oklch(0.78 0.15 70 / 0.18), transparent 70%)",
            }}
          />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl animate-glow-pulse" />

          <motion.div
            variants={fadeUp}
            className="mx-auto grid h-14 w-14 place-items-center rounded-full text-white shadow-[var(--shadow-elegant)]"
            style={{ backgroundImage: "var(--gradient-cta)" }}
          >
            <Globe2 className="h-6 w-6" aria-hidden />
          </motion.div>
          <motion.h2
            id="cta-title"
            variants={fadeUp}
            className="mt-5 text-balance font-display text-3xl font-semibold leading-tight md:text-5xl"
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
            className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-foreground/75"
          >
            Selah is being built right now. Join the waitlist to help shape it and
            get early access when we launch in late 2026.
          </motion.p>

          {state === "done" ? (
            <motion.div
              variants={fadeUp}
              role="status"
              aria-live="polite"
              className="mx-auto mt-10 flex max-w-md flex-col items-center gap-3 rounded-3xl border border-primary/25 bg-background/70 px-6 py-8 text-foreground shadow-[var(--shadow-elegant)] backdrop-blur"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-5 w-5" aria-hidden />
              </span>
              <p className="font-display text-xl font-semibold">You're on the list.</p>
              <p className="text-sm text-foreground/70">
                We'll send a quiet note when Selah is ready. No spam, ever.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-1 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-foreground/70 underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                <Sparkles className="h-3 w-3" aria-hidden /> Add another email
              </button>
            </motion.div>
          ) : (
            <>
              <motion.form
                variants={fadeUp}
                onSubmit={onSubmit}
                noValidate
                className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
                aria-describedby={error ? "waitlist-error" : undefined}
              >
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
                  className="h-12 rounded-full border-border bg-background/80 px-5 text-base focus-visible:ring-2 focus-visible:ring-primary/40"
                  autoComplete="email"
                  aria-invalid={error ? true : undefined}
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
                      Join Waitlist <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
                    </>
                  )}
                </Button>
              </motion.form>

              <div
                id="waitlist-error"
                role="alert"
                aria-live="polite"
                className="mx-auto mt-3 min-h-[1.25rem] max-w-md text-sm text-destructive"
              >
                {error}
              </div>

              <motion.p variants={fadeUp} className="mt-2 text-xs text-muted-foreground">
                No spam. Unsubscribe anytime.
              </motion.p>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
