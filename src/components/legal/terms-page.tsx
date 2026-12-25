import { motion } from "framer-motion";
import {
  Compass,
  HeartHandshake,
  FileText,
  AlertCircle,
  RefreshCw,
  HardDriveDownload,
  UserCheck,
  ShieldBan,
  type LucideIcon,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fadeUp, viewportOnce } from "@/lib/landing/animations";
import { LegalHero } from "./legal-hero";

const sections: {
  value: string;
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    value: "as-is",
    icon: Compass,
    title: 'Free personal project ("as is")',
    body:
      'Selah Guided Way is a free, independent personal project offered as a quiet space for Truth Search, Bible context, Saved Bookmarks, and community prayer. It is provided "as is" and "as available," without warranties of any kind—including uptime, uninterrupted access, accuracy, or fitness for a particular purpose.',
  },
  {
    value: "offline-data",
    icon: HardDriveDownload,
    title: "Offline data loss disclaimer",
    body:
      "Selah Guided Way uses local device storage so Saved Bookmarks and core views can work offline. Clearing browser data, uninstalling the PWA, switching devices, or automatic browser storage eviction (especially on iOS Safari after periods of inactivity) can permanently wipe locally stored offline data. Please keep your own backup of anything important to you.",
  },
  {
    value: "age",
    icon: UserCheck,
    title: "Age minimum",
    body:
      "Selah Guided Way is not directed at children under 13 years of age. By joining early access, submitting forms, or creating an account, you confirm that you are at least 13 years old. Users under 18 should use Selah Guided Way with the permission of a parent or legal guardian, especially when participating in community features like the Prayer Board and mutual Connections.",
  },
  {
    value: "acceptable-use",
    icon: ShieldBan,
    title: "Acceptable use & termination",
    body:
      "You agree to use Selah Guided Way lawfully and in good faith. We reserve the right to rate-limit, block, suspend, or terminate abusive traffic, spam, automated scraping, or accounts that exploit or attempt to exhaust our free backend and API quotas.",
  },
  {
    value: "conduct",
    icon: HeartHandshake,
    title: "Respectful conduct",
    body:
      "Selah Guided Way is a community shaped by care. Harassment, hateful behavior, doctrinal abuse, or weaponizing Scripture against others is not welcome. Treat every person here as someone God loves.",
  },
  {
    value: "content",
    icon: FileText,
    title: "Content responsibility",
    body:
      "You're responsible for what you share—Prayer Board requests, encouragements, and mutual Connections. We may remove content that violates these terms or puts the community at risk.",
  },
  {
    value: "limits",
    icon: AlertCircle,
    title: "Platform limitations",
    body:
      "Selah Guided Way supports your faith journey but is not a substitute for pastoral care, professional counseling, medical advice, or emergency services. If you're in crisis, please reach out to a qualified professional or local emergency line.",
  },
  {
    value: "updates",
    icon: RefreshCw,
    title: "Updates to these terms",
    body:
      "We may update these terms as Selah Guided Way grows. When something material changes, we'll update this page and let users know where appropriate. Continued use after an update means you accept the revised terms.",
  },
];

export function TermsPage() {
  return (
    <main className="relative pb-24">
      <LegalHero
        label="Terms"
        title="Clear guidelines for a safe space."
        subtitle="A short, plain-English agreement so we can build Selah Guided Way together in peace."
      />

      <section className="mx-auto max-w-3xl px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="glass overflow-hidden rounded-2xl"
        >
          <Accordion type="single" collapsible className="w-full">
            {sections.map((s, i) => (
              <AccordionItem
                key={s.value}
                value={s.value}
                className={i === sections.length - 1 ? "border-b-0" : ""}
              >
                <AccordionTrigger className="px-6 py-5 text-left transition-colors hover:bg-foreground/[0.03] hover:no-underline">
                  <span className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <s.icon className="h-4 w-4" />
                    </span>
                    <span className="font-display text-base font-semibold md:text-lg">
                      {s.title}
                    </span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 pl-[4.25rem] text-base leading-relaxed text-foreground/85">
                  {s.body}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <motion.blockquote
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="border-l-2 border-primary/60 pl-6 font-display text-2xl leading-snug text-foreground md:text-3xl"
        >
          Selah Guided Way exists to support—not harm.
        </motion.blockquote>
      </section>
    </main>
  );
}
