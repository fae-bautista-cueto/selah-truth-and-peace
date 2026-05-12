import { useState } from "react";
import { motion } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Loader2, Check, Globe2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { joinWaitlist } from "@/lib/landing/waitlist.functions";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const join = useServerFn(joinWaitlist);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    try {
      const res = await join({ data: { email } });
      if (res.ok) {
        setState("done");
        toast.success("You're on the list. Look out for updates from Selah.");
        setEmail("");
      } else {
        setState("idle");
        toast.error(res.message ?? "Couldn't join right now.");
      }
    } catch (err) {
      setState("idle");
      const msg = err instanceof Error ? err.message : "Please enter a valid email.";
      toast.error(msg);
    }
  }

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

          <motion.div variants={fadeUp} className="mx-auto grid h-14 w-14 place-items-center rounded-full text-white shadow-[var(--shadow-elegant)]" style={{ backgroundImage: "var(--gradient-cta)" }}>
            <Globe2 className="h-6 w-6" />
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
            Selah is being built right now. Join the waitlist to help shape it and get early access when we launch.
          </motion.p>

          <motion.form
            variants={fadeUp}
            onSubmit={onSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <Input
              id="waitlist-email"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 rounded-full border-border bg-background/80 px-5 text-base"
              autoComplete="email"
            />
            <Button
              type="submit"
              size="lg"
              disabled={state === "loading"}
              className="h-12 rounded-full px-6 shadow-[var(--shadow-elegant)]"
            >
              {state === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : state === "done" ? (
                <>
                  <Check className="mr-1 h-4 w-4" /> You're in
                </>
              ) : (
                <>
                  Join Waitlist <ArrowRight className="ml-1 h-4 w-4" />
                </>
              )}
            </Button>
          </motion.form>

          <motion.p variants={fadeUp} className="mt-4 text-xs text-muted-foreground">
            No spam. Unsubscribe anytime.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
