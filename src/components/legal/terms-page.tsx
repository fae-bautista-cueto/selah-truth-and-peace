import { motion } from "framer-motion";
import {
  Compass,
  HeartHandshake,
  FileText,
  AlertCircle,
  RefreshCw,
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
    value: "use",
    icon: Compass,
    title: "Use of the platform",
    body:
      "Selah is offered as a quiet space for biblical truth, prayer, and reflection. You agree to use it for its intended purpose and to follow applicable laws while you're here.",
  },
  {
    value: "conduct",
    icon: HeartHandshake,
    title: "Respectful conduct",
    body:
      "Selah is a community shaped by care. Harassment, hateful behavior, doctrinal abuse, or weaponizing scripture against others is not welcome. Treat every person here as someone God loves.",
  },
  {
    value: "content",
    icon: FileText,
    title: "Content responsibility",
    body:
      "You're responsible for what you share—prayers, reflections, and messages. We may remove content that violates these terms or puts the community at risk.",
  },
  {
    value: "limits",
    icon: AlertCircle,
    title: "Platform limitations",
    body:
      "Selah supports your faith journey but does not replace pastoral care, professional counseling, or emergency services. If you're in crisis, please reach out to a qualified person or local emergency line.",
  },
  {
    value: "updates",
    icon: RefreshCw,
    title: "Updates to these terms",
    body:
      "We may update these terms as Selah grows. When something material changes, we'll let you know. Continued use after an update means you accept the revised terms.",
  },
];

export function TermsPage() {
  return (
    <main className="relative pb-24">
      <LegalHero
        label="Terms"
        title="Clear guidelines for a safe space."
        subtitle="A short, plain-English agreement so we can build Selah together in peace."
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
          Selah exists to support—not harm.
        </motion.blockquote>
      </section>
    </main>
  );
}
