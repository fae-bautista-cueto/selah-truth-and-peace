import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/#truth", label: "Truth" },
  { href: "/#prayer-map", label: "Prayer Map" },
  { href: "/#circles", label: "Circles" },
  { href: "/#journal", label: "Journal" },
  { href: "/about", label: "About", route: true as const },
];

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
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-primary to-prayer text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          Selah
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              {"route" in l && l.route ? (
                <Link
                  to={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  activeProps={{ className: "text-sm text-foreground" }}
                >
                  {l.label}
                </Link>
              ) : (
                <a
                  href={l.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        <Button asChild size="sm" className="rounded-full px-5">
          <a href="/#waitlist">Join Waitlist</a>
        </Button>
      </nav>
    </motion.header>
  );
}
