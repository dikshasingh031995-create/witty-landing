import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";

import { InfoCard, PageIntro } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta(
      "Privacy Policy | WittyWhiz — Brain Upliftment",
      "Privacy matters. We use the contact details you share only to respond to your enquiry.",
    ),
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Privacy & Trust" title="Privacy Policy">
        Privacy matters at WittyWhiz. We keep our website clean, transparent, and parent-friendly
        with responsible claims and straightforward contact details.
      </PageIntro>

      <section className="page-shell grid max-w-4xl gap-4 py-4">
        <InfoCard title="How we use your contact details">
          We use the contact details you share only to respond to your parent or school enquiry. We
          do not sell personal contact details or send unsolicited third-party promotions.
        </InfoCard>
        <InfoCard title="Original learning purpose">
          WittyWhiz Mind Gym provides student brain-practice activities for maths, abacus, puzzles,
          Rubik’s Cube, handwriting, and pronunciation. Every lesson and weekly plan on this site is
          created for genuine student enrichment and clear home guidance.
        </InfoCard>
        <InfoCard title="Questions or privacy requests">
          If you have any question about our privacy notice or learning programs, call us directly
          on{" "}
          <a href={PHONE_HREF} className="font-bold text-foreground underline underline-offset-4">
            {PHONE_DISPLAY}
          </a>{" "}
          (English and Hindi support available).
        </InfoCard>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button asChild variant="cta" size="pill">
            <a href={PHONE_HREF}>
              <Phone />
              Call {PHONE_DISPLAY}
            </a>
          </Button>
          <Button asChild variant="pill" size="pill">
            <Link to="/">Back to Home</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
