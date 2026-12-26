import { useState } from "react";
import { motion } from "framer-motion";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, Copy, HandHeart, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { LegalHero } from "@/components/legal/legal-hero";
import { submitContact } from "@/lib/landing/contact.functions";

const DIRECT_EMAIL = "cuetofaemariam@gmail.com";

const schema = z.object({
  name: z.string().trim().min(1, "Please share your name.").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid email.").max(255),
  message: z.string().trim().min(5, "Please write a bit more.").max(2000),
  ageConfirmed: z.literal(true, {
    message: "Please confirm you are at least 13 years old and agree to the Privacy Policy.",
  }),
});

type Errors = Partial<Record<"name" | "email" | "message" | "ageConfirmed", string>>;

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    ageConfirmed: false,
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const send = useServerFn(submitContact);

  function field(k: "name" | "email" | "message") {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
      if (submitError) setSubmitError(null);
    };
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(DIRECT_EMAIL);
      setCopied(true);
      toast.success("Email copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(`Couldn't copy automatically. You can reach us at ${DIRECT_EMAIL}.`);
    }
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setSubmitError(null);

    if (form.website.trim().length > 0) {
      toast.error("We couldn't process your request. Please try again.");
      return;
    }

    const parsed = schema.safeParse({
      name: form.name,
      email: form.email,
      message: form.message,
      ageConfirmed: form.ageConfirmed,
    });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (k && !next[k]) next[k] = issue.message;
      }
      setErrors(next);
      return;
    }
    setState("loading");
    try {
      const res = await send({
        data: {
          ...parsed.data,
          website: form.website,
        },
      });
      if (res.ok) {
        setState("done");
        setSubmitError(null);
        toast.success("Thanks, we'll be in touch.");
      } else {
        setState("idle");
        const msg = res.message ?? "Couldn't send right now.";
        setSubmitError(msg);
        toast.error(msg);
      }
    } catch (err) {
      setState("idle");
      const msg = err instanceof Error ? err.message : "Couldn't send right now.";
      setSubmitError(msg);
      toast.error(msg);
    }
  }

  return (
    <main className="relative pb-24">
      <LegalHero
        label="Contact"
        title="We're here to listen."
        subtitle="Selah Guided Way is in its quiet beginning. Send a note with questions, feedback, or just a hello, and we'll read every word."
      />

      <section className="mx-auto grid max-w-5xl gap-8 px-6 py-12 md:grid-cols-[1.1fr_1fr]">
        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass relative overflow-hidden rounded-3xl p-7 md:p-9"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-56 w-[120%] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
            style={{ background: "var(--gradient-hero)" }}
          />

          {state === "done" ? (
            <div role="status" aria-live="polite" className="flex flex-col items-center gap-3 py-10 text-center">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                <Check className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="font-display text-2xl font-semibold">Message received.</h2>
              <p className="max-w-sm text-sm text-foreground/75">
                Thank you for reaching out. We'll reply as soon as we can.
              </p>
              <Button
                variant="ghost"
                onClick={() => {
                  setForm({ name: "", email: "", message: "", ageConfirmed: false, website: "" });
                  setErrors({});
                  setSubmitError(null);
                  setState("idle");
                }}
                className="mt-2 rounded-full"
              >
                Send another message
              </Button>
            </div>
          ) : (
            <>
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-prayer text-primary-foreground shadow-[var(--shadow-elegant)]">
                <HandHeart className="h-5 w-5" aria-hidden />
              </span>
              <h2 className="mt-5 font-display text-2xl font-semibold leading-tight">
                Send us a note.
              </h2>
              <p className="mt-2 text-sm text-foreground/70">
                We read every message and usually reply within a few days.
              </p>

              <form onSubmit={onSubmit} noValidate className="relative mt-6 space-y-4">
                {/* Hidden honeypot field — ignored by humans, rejected if filled by bots */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
                >
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                  />
                </div>
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-foreground/80">
                    Your name
                  </label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={field("name")}
                    placeholder="Jane Doe"
                    autoComplete="name"
                    aria-invalid={errors.name ? true : undefined}
                    aria-errormessage={errors.name ? "contact-name-err" : undefined}
                    className="h-11 rounded-xl"
                  />
                  {errors.name && (
                    <p id="contact-name-err" className="mt-1 text-xs text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-foreground/80">
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    type="email"
                    inputMode="email"
                    value={form.email}
                    onChange={field("email")}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={errors.email ? true : undefined}
                    aria-errormessage={errors.email ? "contact-email-err" : undefined}
                    className="h-11 rounded-xl"
                  />
                  {errors.email && (
                    <p id="contact-email-err" className="mt-1 text-xs text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-foreground/80">
                    Message
                  </label>
                  <Textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={field("message")}
                    placeholder="What's on your heart?"
                    aria-invalid={errors.message ? true : undefined}
                    aria-errormessage={errors.message ? "contact-message-err" : undefined}
                    className="rounded-xl"
                  />
                  {errors.message && (
                    <p id="contact-message-err" className="mt-1 text-xs text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-age-confirm"
                    className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-foreground/80"
                  >
                    <input
                      id="contact-age-confirm"
                      type="checkbox"
                      required
                      checked={form.ageConfirmed}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, ageConfirmed: e.target.checked }));
                        if (errors.ageConfirmed) {
                          setErrors((er) => ({ ...er, ageConfirmed: undefined }));
                        }
                      }}
                      aria-invalid={errors.ageConfirmed ? true : undefined}
                      aria-errormessage={errors.ageConfirmed ? "contact-age-err" : undefined}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    />
                    <span>
                      I confirm I am at least 13 years old and agree to the{" "}
                      <a
                        href="/privacy"
                        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      >
                        Privacy Policy
                      </a>
                      .
                    </span>
                  </label>
                  {errors.ageConfirmed && (
                    <p id="contact-age-err" className="mt-1.5 text-xs text-destructive">
                      {errors.ageConfirmed}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={state === "loading"}
                  aria-busy={state === "loading"}
                  className="w-full rounded-full shadow-[var(--shadow-elegant)]"
                >
                  {state === "loading" ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="ml-2 h-4 w-4" aria-hidden />
                    </>
                  )}
                </Button>

                {submitError && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className="rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-xs leading-relaxed text-foreground/85"
                  >
                    <p className="font-medium text-foreground">{submitError}</p>
                    <p className="mt-1 text-foreground/75">
                      Don&rsquo;t want to wait? Email us directly at{" "}
                      <a
                        href={`mailto:${DIRECT_EMAIL}`}
                        className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                      >
                        {DIRECT_EMAIL}
                      </a>
                      .
                    </p>
                  </div>
                )}
              </form>
            </>
          )}
        </motion.div>

        {/* Sidebar */}
        <motion.aside
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col gap-6"
        >
          <motion.div variants={fadeUp} className="glass rounded-2xl p-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-4 w-4" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold">
              Email us directly
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              Prefer your own inbox? Send questions, feedback, or partnership notes straight to us.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${DIRECT_EMAIL}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5 text-primary" aria-hidden />
                {DIRECT_EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 py-2 text-xs font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-success" aria-hidden />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden />
                    Copy
                  </>
                )}
              </button>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="glass rounded-2xl p-6">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/10 text-primary">
              <MessageCircle className="h-4 w-4" aria-hidden />
            </span>
            <h3 className="mt-4 font-display text-lg font-semibold">
              Want early access first?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/75">
              Selah Guided Way is currently in early access on iOS, Android, and the web. Join early access and be one of the first in.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button asChild size="sm" className="rounded-full">
                <a href="/#waitlist">
                  Join Early Access <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                </a>
              </Button>
              <Button
                asChild
                size="sm"
                variant="ghost"
                className="rounded-full text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
              >
                <a href="/#truth">
                  Try Truth Search <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.figure variants={fadeUp} className="glass rounded-2xl p-6">
            <blockquote className="font-display text-lg italic leading-relaxed text-foreground/90">
              "Someone prayed for me here when I needed it most."
            </blockquote>
            <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-foreground/60">
              Early Selah Guided Way supporter
            </figcaption>
          </motion.figure>
        </motion.aside>
      </section>
    </main>
  );
}
