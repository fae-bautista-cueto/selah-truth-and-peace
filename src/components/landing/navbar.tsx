import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/#truth", label: "Truth" },
  { href: "/#prayer-map", label: "Prayer Map" },
  { href: "/#wall", label: "Shared Prayers" },
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl shadow-[0_1px_0_0_oklch(0_0_0/0.04)]"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-6 md:px-10">
        <a
          href="/#top"
          className="flex shrink-0 items-center gap-2 font-display text-base font-semibold tracking-tight sm:text-lg"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-prayer text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <span>Selah Guided Way</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-md text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <Button
            asChild
            size="sm"
            variant="ghost"
            className="hidden rounded-full px-3.5 text-foreground/75 hover:bg-foreground/5 hover:text-foreground sm:inline-flex"
          >
            <a href="/#waitlist" onClick={(e) => scrollToSection(e, "waitlist")}>
              Join Early Access
            </a>
          </Button>
          <Button asChild size="sm" className="rounded-full px-4 shadow-[var(--shadow-soft)] sm:px-5">
            <a href="/#truth" onClick={(e) => scrollToSection(e, "truth")}>
              Try Truth Search <ArrowRight className="ml-1 h-3.5 w-3.5" aria-hidden />
            </a>
          </Button>
        </div>
      </nav>
    </motion.header>
  );
}
