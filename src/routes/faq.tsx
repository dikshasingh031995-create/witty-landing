import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { InfoCard, PageIntro, Section } from "@/components/page-parts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: pageMeta(
      "Parent FAQ | WittyWhiz — Brain Upliftment",
      "Plain answers for parents about age groups, format, and support.",
    ),
  }),
  component: FaqPage,
});

const FAQS = [
  {
    id: "ages",
    question: "What ages is WittyWhiz for?",
    answer:
      "These home activities suit children who can follow a short instruction, hold a pencil, and talk about a simple answer. The right level depends more on the child’s current comfort with the task than on one exact age. Start with an easy example and increase only one part at a time.",
  },
  {
    id: "duration",
    question: "How long is one practice session?",
    answer:
      "Most of the examples on this site fit into 20 to 25 minutes. For a younger or tired child, 10 focused minutes is more useful than pushing through a longer session. Stop after a clear finish, not after frustration has already taken over.",
  },
  {
    id: "activities",
    question: "What does the child actually do?",
    answer:
      "Each session has a warm-up, one main activity, a small challenge, and a quick review. For example, a number lesson may include counting backwards, building a three-digit number, solving one addition by splitting tens and ones, and explaining the method aloud.",
  },
  {
    id: "only-maths",
    question: "Is it only about maths?",
    answer:
      "No. The learning library includes number sense, abacus practice, handwriting, pronunciation, pattern puzzles, and thinking-aloud prompts. The activities are designed to be small enough that a family can choose one focus for the day.",
  },
  {
    id: "level",
    question: "How do I know which level to choose?",
    answer:
      "Choose a version that the child can complete with some thought but without repeated guessing. If a child misses two similar questions in a row, reduce the range of numbers, show one worked example, or shorten the task. If the work is very easy, ask the child to explain the answer or create a new example.",
  },
  {
    id: "mistakes",
    question: "Should I correct every mistake?",
    answer:
      "No. Pick the most important point for that activity. During handwriting, you might focus on spacing and ignore one uneven letter. During maths, ask the child to show where the method changed rather than immediately giving the answer. One useful correction is easier to remember than many at once.",
  },
  {
    id: "stuck",
    question: "What should I say when the child gets stuck?",
    answer:
      "Use a question that returns them to the next small step: “What do you already know?”, “Can you show that with tens and ones?”, or “What was the first gap in the pattern?” Give wait time before offering help. If needed, solve one closely related example together and then let the child try again.",
  },
  {
    id: "progress",
    question: "Can parents track progress without making it stressful?",
    answer:
      "Yes. Keep a short dated note after each session. Record one skill that felt easier and one task to revisit. Useful notes are specific: “read three sh- words clearly” or “needed a reminder to add the tens first.” This gives the next session a purpose without turning every activity into a score.",
  },
  {
    id: "enjoyment",
    question: "What if the child does not enjoy one activity?",
    answer:
      "Change the entry point, not the whole routine. A child who dislikes a written maths question may prefer moving beads, using coins, or talking through the story first. Return to the written version later in a smaller form. The goal is steady practice, not forcing the same format every day.",
  },
  {
    id: "materials",
    question: "Do I need special materials?",
    answer:
      "No. A pencil, notebook, eraser, timer and a few everyday objects are enough for most activities. An abacus is useful for abacus practice, but number work can still be done by drawing tens and ones or using counters while you build confidence.",
  },
] as const;

function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="Parent FAQ" title="Straight answers, no fluff.">
        Parents usually want three things: what the child will learn, how long it takes, and how the
        work stays manageable. This page keeps those answers in one place.
      </PageIntro>

      <section className="page-shell py-4">
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Clear scope">
            The lessons stay focused on a few practical brain and language skills.
          </InfoCard>
          <InfoCard title="Simple rhythm">
            Practice is meant to fit into short daily sessions rather than long homework blocks.
          </InfoCard>
          <InfoCard title="Easy contact">
            If a parent wants to ask something direct, the phone link stays right in the header.
          </InfoCard>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <p className="font-semibold text-muted-foreground">
            Prefer speaking directly with us about your child’s learning routine?
          </p>
          <Button asChild variant="pill" size="pill">
            <a href={PHONE_HREF}>
              <Phone />
              {PHONE_DISPLAY}
            </a>
          </Button>
        </div>
      </section>

      <Section
        title="Common questions"
        subtitle="Short answers first, because most parent questions do not need a long speech."
      >
        <Accordion
          type="single"
          collapsible
          defaultValue="ages"
          className="surface-card px-5"
        >
          {FAQS.map((f) => (
            <AccordionItem key={f.id} value={f.id} className="last:border-b-0">
              <AccordionTrigger className="font-display text-lg font-bold text-foreground">
                {f.question}
              </AccordionTrigger>
              <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">
                {f.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <Section title="A simple way to use this library">
        <div className="surface-card p-6">
          <p className="leading-relaxed text-muted-foreground">
            Start with one ready-to-use activity from the lessons page. Then use the weekly guide to
            spread number work, writing, speech, and puzzles across the week. Keep the same small
            routine for two weeks before deciding whether to make it harder.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="pill" size="pill">
              <Link to="/lessons">Open Lessons</Link>
            </Button>
            <Button asChild variant="pill" size="pill">
              <Link to="/guide">Open Weekly Guide</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
