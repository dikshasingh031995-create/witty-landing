import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BulletList, InfoCard, PageIntro, Section } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/site";

export const Route = createFileRoute("/lessons")({
  head: () => ({
    meta: pageMeta(
      "Lessons | WittyWhiz — Brain Upliftment",
      "Sample sessions for maths, abacus, writing, speech, and puzzles.",
    ),
  }),
  component: LessonsPage,
});

const STEPS: { time: string; title: string; text: string; sum?: string }[] = [
  {
    time: "Minute 1–5",
    title: "Count forwards and backwards",
    text: "Say 36 to 46 together. Then count backwards from 46 to 36. If that feels easy, start at 67 instead.",
  },
  {
    time: "Minute 6–12",
    title: "Make the number",
    text: "Ask: “What number has 4 hundreds, 3 tens and 7 ones?” The child writes 437, then says 400 + 30 + 7.",
    sum: "437 = 400 + 30 + 7",
  },
  {
    time: "Minute 13–18",
    title: "Split an addition",
    text: "Try 38 + 27. Add the tens first: 38 + 20 = 58. Then add 7: 58 + 7 = 65. Ask the child to explain the split aloud.",
    sum: "38 + 20 = 58 → 58 + 7 = 65",
  },
  {
    time: "Minute 19–23",
    title: "Small challenge",
    text: "Write 64, 46 and 56. Ask the child to circle the greatest number, then explain which digit they compared first.",
  },
  {
    time: "Minute 24–25",
    title: "Review and close",
    text: "Finish with: “Today I can…” Let the child name one skill, such as counting backwards or splitting an addition.",
  },
];

const ACTIVITIES = [
  {
    title: "Abacus: add without rushing",
    text: "Set 43 on an abacus. Add 12 by adding one ten first, then two ones. The answer is 55. Ask the child to say the tens and ones movement before touching the beads.",
    notes: ["Try next: 25 + 13", "Check: 38"],
  },
  {
    title: "Maths: spot the operation",
    text: "Read: “Riya has 18 stickers. Her aunt gives her 9 more. How many does she have now?” Circle the words gives and more, then write 18 + 9 = 27.",
    notes: ["Ask why addition fits the story.", "Change 9 to 12 for a second round."],
  },
  {
    title: "Handwriting: the three-line reset",
    text: "Choose one short sentence: “I can write neatly.” First trace it slowly, then copy it once, leaving a finger-width space between words. On the second copy, focus only on the height of the small letters.",
    notes: ["Notice one letter that improved.", "Do not erase every imperfection."],
  },
  {
    title: "Pronunciation: hear, mirror, say",
    text: "Pick a word such as “ship.” Say it normally, then slowly: sh-i-p. Let the child watch their mouth in a mirror, repeat it three times, and use it in a sentence: “The ship is blue.”",
    notes: ["Use one sound family at a time.", "Keep correction gentle and specific."],
  },
  {
    title: "Puzzle: find the growing gap",
    text: "Complete the pattern: 2, 6, 12, 20, __. The gaps are +4, +6 and +8, so the next gap is +10. The answer is 30.",
    notes: ["Ask the child to write the gaps underneath.", "Create a new pattern together."],
  },
  {
    title: "Thinking aloud: explain one choice",
    text: "Show three objects—a paper clip, a spoon and a ruler—and ask: “Which two could help you make a bookmark?” There is no single perfect answer; the goal is to hear the child explain a sensible choice.",
    notes: ["Ask “What makes you think that?”", "Accept a different workable idea."],
  },
] as const;

function LessonsPage() {
  return (
    <>
      <PageIntro eyebrow="Learning Library" title="Lessons that stay short and useful.">
        Each WittyWhiz lesson mixes number work, language, writing, and logic in a tight format that
        is easy for children to finish and easy for parents to follow.
      </PageIntro>

      <section className="page-shell py-4">
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Warm start">
            Quick counting, memory prompts, or pattern recall to get attention lined up.
          </InfoCard>
          <InfoCard title="Core practice">
            One focused skill such as abacus, handwriting, pronunciation, or problem solving.
          </InfoCard>
          <InfoCard title="Clean finish">
            A short review that shows what changed and what to repeat tomorrow.
          </InfoCard>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-brand-soft px-4 py-2 font-display text-sm font-bold text-brand">
            20–25 Minutes Daily
          </span>
          <Button asChild variant="cta" size="pill">
            <a href="#number-lesson">
              <ArrowRight />
              Start Practice
            </a>
          </Button>
          <Button asChild variant="pill" size="pill">
            <Link to="/guide">View Weekly Guide</Link>
          </Button>
        </div>
      </section>

      <div id="number-lesson" className="scroll-mt-24">
        <Section
          title="A ready-to-use 25-minute number lesson"
          subtitle="Use this as a calm practice session at home. Read one step at a time and let the child write or say each answer before moving on."
        >
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.time} className="surface-card p-5">
                <p className="text-xs font-bold tracking-widest text-primary uppercase">{s.time}</p>
                <h3 className="mt-1.5 text-lg font-bold text-foreground">{s.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
                {s.sum ? (
                  <p className="mt-3 rounded-lg bg-accent px-3 py-2 font-display font-bold text-foreground">
                    {s.sum}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </Section>
      </div>

      <Section
        title="Six focused mini-practices"
        subtitle="These activities give families a useful starting point. Keep the level easy enough for a successful finish, then make just one part harder next time."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ACTIVITIES.map((a, i) => (
            <article key={a.title} className="surface-card p-5">
              <p className="text-xs font-bold tracking-widest text-brand uppercase">
                Activity {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-1.5 text-lg leading-snug font-bold text-foreground">{a.title}</h3>
              <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                {a.text}
              </p>
              <div className="mt-3 text-sm font-semibold text-foreground">
                <BulletList items={a.notes} />
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section title="How to record progress without pressure">
        <div className="surface-card p-6">
          <p className="leading-relaxed text-muted-foreground">
            At the end of a session, write the date and one observation: “counted backwards from 46
            without help,” “left clearer spaces,” or “explained the pattern.” A short note is more
            helpful than a score because it tells you what to repeat. If a task causes frustration
            twice, make it easier for a day and return to it later.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="pill" size="pill">
              <Link to="/guide">Open Weekly Guide</Link>
            </Button>
            <Button asChild variant="pill" size="pill">
              <Link to="/faq">Read Parent FAQ</Link>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
