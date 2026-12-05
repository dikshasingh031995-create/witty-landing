import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const NAV = [
  { to: "/lessons", label: "Lessons" },
  { to: "/guide", label: "Guide" },
  { to: "/faq", label: "FAQ" },
  { to: "/privacy", label: "Privacy" },
  { to: "/contact", label: "Contact" },
] as const;

const linkClass =
  "rounded-full border border-border bg-card px-4 py-2 font-display text-base font-bold text-foreground shadow-soft transition-colors hover:bg-accent";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-md">
      <div className="page-shell flex items-center justify-between gap-3 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img
            src="/favicon.png"
            alt=""
            width={48}
            height={48}
            className="size-12 shrink-0 rounded-full bg-card object-contain"
          />
          <span className="min-w-0 leading-none">
            <span className="block font-display text-2xl font-extrabold text-foreground">
              WittyWhiz
            </span>
            <span className="block font-display text-sm font-bold text-brand">
              Brain Upliftment
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-2 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeProps={{ className: "bg-accent" }}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="cta" size="pill">
            <Link to="/lessons">
              <ArrowRight />
              Start Practice
            </Link>
          </Button>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-soft lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav aria-label="Mobile" className="page-shell flex flex-col gap-2 pb-4 lg:hidden">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeProps={{ className: "bg-accent" }}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Button asChild variant="cta" size="pill">
            <Link to="/lessons" onClick={() => setOpen(false)}>
              <ArrowRight />
              Start Practice
            </Link>
          </Button>
        </nav>
      ) : null}
    </header>
  );
}
