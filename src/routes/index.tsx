import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, pageMeta } from "@/lib/site";

const ArrowRight = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

const Phone = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const Sparkles = (props: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
    <path d="M5 3v4M3 5h4M19 14v4m-2-2h4" />
  </svg>
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "WittyWhiz Mind Gym — Brain Upliftment",
      "A focused practice space for maths, abacus, language, handwriting, pronunciation and puzzles through short, age-appropriate activities.",
    ),
  }),
  component: Index,
});

const SKILLS = [
  {
    name: "Abacus",
    text: "Number sense and focus.",
    image: "/activity-abacus.webp",
  },
  {
    name: "Maths",
    text: "Accuracy and problem solving.",
    image: "/activity-maths.webp",
  },
  {
    name: "Puzzles",
    text: "Logic and patience.",
    image: "/activity-puzzles.webp",
  },
  {
    name: "Rubik Cube",
    text: "Patterns and spatial skill.",
    image: "/activity-rubiks.webp",
  },
  {
    name: "Handwriting",
    text: "Neat expression.",
    image: "/activity-handwriting.webp",
  },
  {
    name: "Pronunciation",
    text: "Clear speech practice.",
    image: "/activity-pronunciation.webp",
  },
] as const;

const CALLOUTS = [
  { label: "Focus", dot: "bg-skill-maths", pos: "left-0 top-[2%]" },
  { label: "Memory", dot: "bg-skill-puzzles", pos: "right-0 top-[17%]" },
  { label: "Confidence", dot: "bg-skill-abacus", pos: "-left-[4%] bottom-[10%]" },
  { label: "Creativity", dot: "bg-skill-rubik", pos: "right-[2%] bottom-[1%]" },
] as const;

const LIBRARY = [
  {
    to: "/lessons",
    title: "Lessons",
    text: "Sample sessions for maths, abacus, writing, speech, and puzzles.",
  },
  {
    to: "/guide",
    title: "Weekly guide",
    text: "A simple rhythm for short daily practice at home or after class.",
  },
  {
    to: "/faq",
    title: "FAQ",
    text: "Plain answers for parents about age groups, format, and support.",
  },
] as const;

function Index() {
  return (
    <>
      <section className="page-shell grid items-center gap-10 pt-8 pb-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-12">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-display text-sm font-bold text-brand shadow-soft">
            <Sparkles className="size-4 shrink-0" />
            Mind Gym for Growing Students
          </p>
          <h1 className="mt-5 text-[3.25rem] leading-[0.95] font-extrabold text-foreground sm:text-7xl">
            WittyWhiz
            <br />
            Mind Gym
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            A focused practice space for{" "}
            <strong className="font-bold text-foreground">
              maths, abacus, language, handwriting, pronunciation and puzzles
            </strong>{" "}
            through short, age-appropriate activities.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="cta" size="pill">
              <Link to="/contact">
                <ArrowRight />
                Connect to Mind Gym
              </Link>
            </Button>
            <Button asChild variant="pill" size="pill">
              <a href={PHONE_HREF}>
                <Phone />
                {PHONE_DISPLAY}
              </a>
            </Button>
          </div>
        </div>

        <div className="relative mx-auto aspect-[1.5] w-full max-w-2xl">
          <div
            aria-hidden="true"
            className="absolute inset-[1%_4%] rounded-[50%] border-2 border-border bg-gradient-halo shadow-soft"
          >
            <div className="absolute inset-[5%] rounded-[50%] border border-dashed border-foreground/20" />
          </div>
          <img
            src="/favicon.png"
            alt="Brain Upliftment — Focus, Confidence, Concentration, Creativity. A brain-shaped tree above a meditating figure, with Abacus, Maths, Rubik Cube, Handwriting, Pronunciation and Puzzle Solving."
            width={500}
            height={500}
            fetchPriority="high"
            className="hero-logo-float absolute top-1/2 left-1/2 aspect-square w-[56%] -translate-x-1/2 -translate-y-1/2 object-contain"
          />
          {CALLOUTS.map((c) => (
            <span
              key={c.label}
              className={`absolute z-10 ${c.pos} inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 font-display text-sm font-bold text-foreground shadow-soft md:text-base`}
            >
              <span className={`size-2.5 rounded-full ${c.dot}`} />
              {c.label}
            </span>
          ))}
        </div>
      </section>

      <section className="page-shell grid gap-4 py-4 md:grid-cols-3">
        <article className="surface-card p-5">
          <h2 className="text-lg font-bold text-foreground">Original learning purpose</h2>
          <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
            Student enrichment, not copied or auto-generated filler.
          </p>
        </article>
        <article className="surface-card p-5">
          <h2 className="text-lg font-bold text-foreground">Clear for parents</h2>
          <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
            Simple program scope, contact details and responsible claims.
          </p>
        </article>
        <article className="surface-card p-5">
          <h2 className="text-lg font-bold text-foreground">Ads and privacy</h2>
          <p className="mt-1.5 text-[0.95rem] text-muted-foreground">
            Privacy matters. We use the contact details you share only to respond to your enquiry.{" "}
            <Link to="/privacy" className="font-bold text-foreground underline underline-offset-4">
              Read our privacy notice
            </Link>
            .
          </p>
        </article>
      </section>

      <section
        aria-label="Practice skills"
        className="page-shell grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SKILLS.map((s) => (
          <article key={s.name} className="surface-card overflow-hidden">
            <img
              src={s.image}
              alt={`${s.name} learning illustration`}
              width={800}
              height={800}
              loading="lazy"
              className="aspect-[2/1] w-full border-b border-border object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl leading-tight font-bold text-foreground">{s.name}</h3>
              <p className="mt-0.5 text-[0.95rem] text-muted-foreground">{s.text}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="page-shell py-4">
        <div className="surface-card grid gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-brand uppercase">
              Publisher content
            </p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">
              Read the actual learning library.
            </h2>
            <p className="mt-2 text-[0.95rem] text-muted-foreground">
              Browse short lessons, a weekly practice guide, and parent-friendly answers before you
              reach for the ads.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {LIBRARY.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-xl border border-border bg-background p-4 transition-colors hover:border-primary hover:bg-accent"
              >
                <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
