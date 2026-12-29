import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const links: { href: string; id?: string; label: string }[] = [
  { href: "/#truth", id: "truth", label: "Truth Search" },
  { href: "/#prayer-map", id: "prayer-map", label: "Prayer Map" },
  { href: "/#wall", id: "wall", label: "Prayer Board" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id?: string) {
  if (!id) return;
  const target = document.getElementById(id);
  if (target) {
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleMobileNav(e: React.MouseEvent<HTMLAnchorElement>, id?: string) {
    setMobileOpen(false);
    if (!id) return;
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 160);
    }
  }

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
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:px-10"
      >
        <a
          href="/#top"
          onClick={(e) => scrollToSection(e, "top")}
          className="flex shrink-0 items-center gap-2 font-sans text-base font-semibold tracking-tight sm:text-lg"
        >
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-prayer text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
          </span>
          <span>Selah Guided Way</span>
        </a>

        <ul className="hidden items-center gap-4 md:flex lg:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => scrollToSection(e, l.id)}
                className="whitespace-nowrap rounded-md text-sm text-foreground/70 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
            className="hidden rounded-full px-3 text-foreground/75 hover:bg-foreground/5 hover:text-foreground md:inline-flex"
          >
            <a href="/#waitlist" onClick={(e) => scrollToSection(e, "waitlist")}>
              Join Early Access
            </a>
          </Button>
          <Button
            asChild
            size="sm"
            className="group hidden rounded-full px-4 shadow-[var(--shadow-soft)] transition-all duration-300 ease-out hover:-translate-y-0.5 sm:inline-flex sm:px-5"
          >
            <a href="/#truth" onClick={(e) => scrollToSection(e, "truth")}>
              Try Truth Search{" "}
              <ArrowRight
                className="ml-1 h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
                aria-hidden
              />
            </a>
          </Button>

          {/* Mobile menu drawer trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background/80 text-foreground/85 shadow-[var(--shadow-soft)] backdrop-blur transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 md:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[84vw] max-w-xs flex-col justify-between p-6">
              <div>
                <SheetHeader className="text-left">
                  <SheetTitle className="flex items-center gap-2 font-sans text-base font-semibold">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-prayer text-primary-foreground">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden />
                    </span>
                    Selah Guided Way
                  </SheetTitle>
                  <SheetDescription className="text-xs text-muted-foreground">
                    A quiet guided way for honest faith.
                  </SheetDescription>
                </SheetHeader>

                <ul className="mt-6 space-y-1">
                  {links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        onClick={(e) => handleMobileNav(e, l.id)}
                        className="flex min-h-[44px] items-center rounded-xl px-3 py-2.5 text-base font-medium text-foreground/85 transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-2 border-t border-border pt-6">
                  <Button
                    asChild
                    size="lg"
                    className="w-full rounded-full shadow-[var(--shadow-soft)]"
                  >
                    <a href="/#truth" onClick={(e) => handleMobileNav(e, "truth")}>
                      Try Truth Search <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="ghost"
                    className="w-full rounded-full text-foreground/80 hover:bg-foreground/5 hover:text-foreground"
                  >
                    <a href="/#waitlist" onClick={(e) => handleMobileNav(e, "waitlist")}>
                      Join Early Access
                    </a>
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
                <a href="/privacy" onClick={() => setMobileOpen(false)} className="hover:text-foreground">
                  Privacy
                </a>
                <a href="/terms" onClick={() => setMobileOpen(false)} className="hover:text-foreground">
                  Terms
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  );
}
