import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const LINKS = [
  { to: "/lessons", label: "Lessons" },
  { to: "/guide", label: "Guide" },
  { to: "/faq", label: "FAQ" },
  { to: "/privacy", label: "Privacy" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-card">
      <div className="page-shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold text-foreground">WittyWhiz</p>
          <p className="font-display text-sm font-bold text-brand">Brain Upliftment</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to} className="text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-2 font-display text-base font-bold text-foreground hover:text-primary"
        >
          <Phone className="size-4" />
          {PHONE_DISPLAY}
        </a>
      </div>
      <div className="border-t border-border">
        <p className="page-shell py-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
          Focus • Confidence • Concentration • Creativity
        </p>
      </div>
    </footer>
  );
}
