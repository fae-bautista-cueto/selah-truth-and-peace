import { motion } from "framer-motion";
import {
  Database,
  Workflow,
  EyeOff,
  ShieldCheck,
  UserCheck,
  Lock,
  Sparkles,
  Ban,
  type LucideIcon,
} from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { LegalHero } from "./legal-hero";

const trustItems: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Sparkles,
    title: "Minimal data",
    body: "We collect the least we need to make Selah work.",
  },
  {
    icon: EyeOff,
    title: "Anonymous prayer",
    body: "Share prayer requests without revealing who you are.",
  },
  {
    icon: Ban,
    title: "No selling",
    body: "Your personal data is never sold or rented to third parties.",
  },
];

const sections: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Database,
    title: "Information we collect",
    body:
      "Only what's needed: your email when you join the waitlist or sign in, the prayers and reflections you choose to share, and basic technical information your browser sends (like device type) to keep the service reliable.",
  },
  {
    icon: Workflow,
    title: "How we use your data",
    body:
      "To run the platform, deliver scripture and prayer support, improve the experience, and protect Selah from abuse. We don't use your data to build advertising profiles.",
  },
  {
    icon: EyeOff,
    title: "Prayer anonymity",
    body:
      "Prayer requests can be submitted anonymously. When you share one, your identity is not attached to the content other believers see.",
  },
  {
    icon: ShieldCheck,
    title: "Data security",
    body:
      "Your data is stored on encrypted, access-controlled infrastructure. We use industry-standard safeguards and review them as Selah grows.",
  },
  {
    icon: UserCheck,
    title: "Your rights",
    body:
      "You can request a copy of your data, ask us to correct it, or delete your account at any time. Reach out and a real person will help.",
  },
];

export function PrivacyPage() {
  return (
    <main className="relative pb-24">
      <LegalHero
        label="Privacy"
        title="Your data is treated with care."
        subtitle="Selah is built to protect your privacy—not exploit it."
      />

      {/* Trust strip */}
      <section className="mx-auto max-w-5xl px-6 py-8">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {trustItems.map((t) => (
            <motion.div
              key={t.title}
              variants={fadeUp}
              className="glass flex items-start gap-3 rounded-2xl p-5"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <t.icon className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-base font-semibold">{t.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Section cards */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="space-y-5"
        >
          {sections.map((s) => (
            <motion.article
              key={s.title}
              variants={fadeUp}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]"
            >
              <div className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/15 to-prayer/15 text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-semibold">{s.title}</h2>
                  <p className="mt-2 text-base leading-relaxed text-foreground/85">{s.body}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>

      {/* Final note */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <motion.blockquote
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-start gap-4 border-l-2 border-primary/60 pl-6 font-display text-2xl leading-snug text-foreground md:text-3xl"
        >
          <Lock className="mt-2 h-5 w-5 text-primary" aria-hidden />
          <span>We believe privacy is part of dignity.</span>
        </motion.blockquote>
      </section>
    </main>
  );
}
