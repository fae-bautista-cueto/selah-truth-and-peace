import { Sparkles } from "lucide-react";

const links = [
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-10">
        <div className="flex items-center gap-2 font-display text-base font-semibold">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-primary to-prayer text-primary-foreground">
            <Sparkles className="h-3 w-3" />
          </span>
          Selah Guided Way
        </div>
        <ul className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">
          Built for biblical truth, prayer, and community.
        </p>
      </div>
    </footer>
  );
}
