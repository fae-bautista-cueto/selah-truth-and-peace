import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Database,
  EyeOff,
  ShieldCheck,
  UserCheck,
  Lock,
  Sparkles,
  Ban,
  Building2,
  HardDrive,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/landing/animations";
import { LegalHero } from "./legal-hero";

const trustItems: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Sparkles,
    title: "Minimal data",
    body: "We collect only what's needed to run Selah Guided Way — and never record keystrokes.",
  },
  {
    icon: EyeOff,
    title: "Anonymous Prayer Board",
    body: "Browse and share prayer requests without revealing who you are.",
  },
  {
    icon: Ban,
    title: "Zero ad trackers",
    body: "No third-party ad trackers, no session replay, and fonts are self-hosted locally.",
  },
];

const sections: { icon: LucideIcon; title: string; body: ReactNode }[] = [
  {
    icon: Building2,
    title: "Data Controller & Contact",
    body: (
      <>
        Selah Guided Way is an independent personal project operated by{" "}
        <strong className="font-medium text-foreground">Fae Mariam Bautista Cueto</strong> (acting
        as Data Controller / Personal Information Controller for Selah Guided Way). For privacy
        questions, data requests, or deletion inquiries, reach out directly through our{" "}
        <a
          href="/contact"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          contact page
        </a>{" "}
        or by email at{" "}
        <a
          href="mailto:privacy@selahguidedway.com"
          className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
        >
          privacy@selahguidedway.com
        </a>
        .
      </>
    ),
  },
  {
    icon: Database,
    title: "Information we collect & legal basis",
    body: (
      <div className="space-y-3">
        <p>
          We collect only the minimum information needed to run Selah Guided Way: your{" "}
          <strong className="font-medium text-foreground">email address</strong> when you join early
          access, sign in, or contact us;{" "}
          <strong className="font-medium text-foreground">
            prayers you choose to post on the Prayer Board
          </strong>{" "}
          and Saved Bookmarks you keep; and{" "}
          <strong className="font-medium text-foreground">
            basic technical and IP logs from our hosting provider
          </strong>{" "}
          for security and reliability.
        </p>
        <p>
          Under GDPR, we process this data based on your{" "}
          <strong className="font-medium text-foreground">consent</strong> (early-access waitlist
          and optional submissions),{" "}
          <strong className="font-medium text-foreground">performance of the service</strong>{" "}
          (providing the Prayer Board, Saved Bookmarks, and account features you request), and our{" "}
          <strong className="font-medium text-foreground">legitimate interest</strong> in preventing
          spam, abuse, and security incidents.
        </p>
        <p>
          We do not record or transmit keystrokes as you type — text is sent only when you
          explicitly submit a form or message. We do not use third-party advertising or analytics
          trackers, and all fonts are self-hosted locally so no external font requests leave our
          domain.
        </p>
      </div>
    ),
  },
  {
    icon: HardDrive,
    title: "Offline PWA device storage",
    body: (
      <div className="space-y-3">
        <p>
          Because Selah Guided Way is an installable Progressive Web App (PWA), it stores app shell
          files, legal pages, and offline state — such as Saved Bookmarks and install-banner
          dismissal preferences — directly on your device using{" "}
          <strong className="font-medium text-foreground">
            Cache Storage, localStorage, and/or IndexedDB
          </strong>{" "}
          so core features continue working offline.
        </p>
        <p>
          This storage is strictly necessary for the offline functionality you use and is never used
          for cross-site tracking or advertising; accordingly, strictly necessary offline storage
          does not require a cookie consent banner.
        </p>
      </div>
    ),
  },
  {
    icon: Globe,
    title: "Third-party processors & international transfers",
    body: (
      <div className="space-y-3">
        <p>
          To keep Selah Guided Way fast, secure, and available, we rely on trusted infrastructure
          and API providers acting as processors:
        </p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong className="font-medium text-foreground">Cloudflare Pages</strong> — web hosting,
            edge delivery, and DDoS/security protection.
          </li>
          <li>
            <strong className="font-medium text-foreground">Firebase</strong> — user authentication
            and cloud database for synced account data.
          </li>
          <li>
            <strong className="font-medium text-foreground">External Bible &amp; AI APIs</strong> —
            scripture lookup and Truth Search / early-access guide responses when you explicitly
            submit a query.
          </li>
        </ul>
        <p>
          Because these providers operate globally, your data may be processed outside the
          Philippines and outside Finland / the European Economic Area (EEA), subject to those
          providers&rsquo; applicable data-protection safeguards. We never sell or rent your
          personal data.
        </p>
      </div>
    ),
  },
  {
    icon: ShieldCheck,
    title: "Prayer Board anonymity & data security",
    body: "Requests posted to the Prayer Board and shown on the Prayer Map are anonymized so your identity is not exposed publicly. Connections are strictly mutual opt-in with no unsolicited direct messages. All stored data is protected on encrypted, access-controlled infrastructure.",
  },
  {
    icon: UserCheck,
    title: "Retention & Your Rights (Philippines & Finland / EU)",
    body: (
      <div className="space-y-3">
        <p>
          Account, early-access waitlist, and contact data is kept only as long as needed to run
          Selah Guided Way or until you request deletion. Selah Guided Way is not directed at
          children under 13.
        </p>
        <p>
          Under the{" "}
          <strong className="font-medium text-foreground">
            Philippine Data Privacy Act of 2012 (RA 10173)
          </strong>{" "}
          and the{" "}
          <strong className="font-medium text-foreground">
            EU GDPR / Finnish Data Protection Act (Tietosuojalaki)
          </strong>
          , you have the right to access, correct, export, or request erasure of your personal data,
          and to withdraw consent at any time via{" "}
          <a
            href="/contact"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            /contact
          </a>
          .
        </p>
        <p>
          If you believe your privacy rights have not been respected, you also have the right to
          lodge a complaint with the{" "}
          <strong className="font-medium text-foreground">National Privacy Commission (NPC)</strong>{" "}
          in the Philippines or{" "}
          <strong className="font-medium text-foreground">
            Finland&rsquo;s Office of the Data Protection Ombudsman (Tietosuojavaltuutetun toimisto)
          </strong>
          .
        </p>
      </div>
    ),
  },
];

export function PrivacyPage() {
  return (
    <main className="relative pb-24">
      <LegalHero
        label="Privacy"
        title="Your data is treated with care."
        subtitle="Selah Guided Way is built to protect your privacy—not exploit it."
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
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-xl font-semibold">{s.title}</h2>
                  <div className="mt-2 text-base leading-relaxed text-foreground/85">{s.body}</div>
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
