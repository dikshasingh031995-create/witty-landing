import { createFileRoute, Link } from "@tanstack/react-router";

import { BulletList, InfoCard, PageIntro, Section } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: pageMeta(
      "Weekly Guide | WittyWhiz — Brain Upliftment",
      "A simple rhythm for short daily practice at home or after class.",
    ),
  }),
  component: GuidePage,
});

const DAYS = [
  {
    day: "Monday",
    time: "20–25 min",
    title: "Number warm-up",
    text: "Count from 29 to 49, then backwards from 49. Solve 16 + 8 by making 20 first (16 + 4 + 4 = 24). End by writing one number in hundreds, tens, and ones.",
  },
  {
    day: "Tuesday",
    time: "20 min",
    title: "Writing focus",
    text: "Copy one short sentence twice. The first copy is for accuracy; the second is for one chosen target: letter height, spacing, or sitting on the line. Circle the clearest word.",
  },
  {
    day: "Wednesday",
    time: "20 min",
    title: "Speech practice",
    text: "Choose three words with one target sound, such as ship, shop, and shell. Hear the word, say it slowly, then read one short sentence using one of the words.",
  },
  {
    day: "Thursday",
    time: "20–25 min",
    title: "Puzzle day",
    text: "Give a pattern such as 5, 10, 17, 26, __. Ask the child to write the gaps: +5, +7, +9, so the next gap is +11 and the answer is 37.",
  },
  {
    day: "Friday",
    time: "20 min",
    title: "Mixed review",
    text: "Repeat one number task and one writing or speech task from the week. Finish by asking the child what felt easier than it did on Monday.",
  },
] as const;

const LEVELS = [
  {
    title: "For a child who is starting",
    items: [
      "Use numbers below 20 and show objects or fingers when needed.",
      "Give two choices in a puzzle rather than an open question.",
      "Copy three words instead of a full sentence.",
    ],
  },
  {
    title: "For a child who is ready to stretch",
    items: [
      "Ask for the method as well as the answer.",
      "Include a two-step word problem or a pattern with changing gaps.",
      "Let the child write a new question for the adult to solve.",
    ],
  },
  {
    title: "When a task feels too hard",
    items: [
      "Return to the last step that was successful.",
      "Work one example together, then offer a similar one alone.",
      "Stop after a small win and revisit the skill tomorrow.",
    ],
  },
] as const;

const REVIEW_PROMPTS = ["Easier this week:", "Practise again:", "Child’s question or idea:"];

function GuidePage() {
  return (
    <>
      <PageIntro eyebrow="Weekly Guide" title="A week that feels repeatable.">
        The point of a weekly plan is not to load more work onto the child. It is to make the same
        small practice feel obvious enough to repeat.
      </PageIntro>

      <section aria-label="Weekday plan" className="page-shell py-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {DAYS.map((d) => (
            <article key={d.day} className="surface-card p-5">
              <p className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold tracking-widest uppercase">
                <span className="text-primary">{d.day}</span>
                <span className="text-muted-foreground">{d.time}</span>
              </p>
              <h2 className="mt-2 text-lg font-bold text-foreground">{d.title}</h2>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {d.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <Section
        title="Set up each session"
        subtitle="A familiar setup saves time and gives the child a clear signal that practice has started."
      >
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Prepare only four things">
            Keep a pencil, eraser, notebook and timer ready. For abacus practice, add the abacus.
            Avoid bringing out a pile of worksheets; one activity is enough.
          </InfoCard>
          <InfoCard title="Use a visible finish line">
            Before beginning, say exactly what will be finished: “three sums and one pattern” or
            “one sentence copied twice.” Cross off each part as it is done.
          </InfoCard>
          <InfoCard title="Give one kind of feedback">
            Choose one observation rather than a general judgement: “You checked the tens first,”
            “your spaces are clearer,” or “you kept trying after a wrong answer.”
          </InfoCard>
        </div>
      </Section>

      <Section
        title="Make the same task easier or harder"
        subtitle="The right level is one that needs attention but still lets the child finish with confidence."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {LEVELS.map((l) => (
            <InfoCard key={l.title} title={l.title}>
              <BulletList items={l.items} />
            </InfoCard>
          ))}
        </div>
      </Section>

      <Section title="A two-minute parent review">
        <div className="surface-card p-6">
          <p className="leading-relaxed text-muted-foreground">
            At the end of Friday, write three quick notes in a notebook: one skill that felt easier,
            one task that needs another try, and one question the child asked. This small record
            helps you choose next week’s starting point without turning practice into a test.
          </p>
          <ul className="mt-5 space-y-4">
            {REVIEW_PROMPTS.map((p) => (
              <li key={p} className="flex items-end gap-3 font-bold text-foreground">
                <span className="shrink-0">• {p}</span>
                <span aria-hidden className="h-px max-w-56 flex-1 bg-foreground/40" />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <section className="page-shell flex flex-wrap items-center gap-4 py-6">
        <p className="font-semibold text-muted-foreground">
          Want the short answer version for parents?
        </p>
        <Button asChild variant="pill" size="pill">
          <Link to="/faq">Open Parent FAQ</Link>
        </Button>
      </section>
    </>
  );
}
