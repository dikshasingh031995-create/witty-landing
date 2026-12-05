import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";

import { InfoCard, PageIntro } from "@/components/page-parts";
import { Button } from "@/components/ui/button";
import { PHONE_DISPLAY, PHONE_HREF, pageMeta } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: pageMeta(
      "Contact | WittyWhiz — Brain Upliftment",
      "Questions about your child’s practice? We’re here for parent and school enquiries in English and Hindi.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Let’s talk" title="A brighter start begins with a conversation.">
        Questions about your child’s practice? We’re here for parent and school enquiries in English
        and Hindi.
      </PageIntro>

      <section className="page-shell py-4">
        <Button asChild variant="cta" size="pill">
          <a href={PHONE_HREF}>
            <Phone />
            {PHONE_DISPLAY}
          </a>
        </Button>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <InfoCard title="Parent & school enquiries">
            Talk about the learning activities, daily rhythm, and the right starting point for your
            child.
          </InfoCard>
          <InfoCard title="Privacy matters">
            Contact details you share are used only to respond to your enquiry.{" "}
            <Link
              to="/privacy"
              className="inline-flex items-center gap-1 font-bold text-foreground underline underline-offset-4"
            >
              Privacy policy <ArrowRight className="size-3.5" />
            </Link>
          </InfoCard>
          <InfoCard title="Speak with WittyWhiz">
            <a href={PHONE_HREF} className="font-display text-xl font-bold text-foreground">
              {PHONE_DISPLAY}
            </a>
            <p className="mt-1">English & Hindi</p>
          </InfoCard>
        </div>
      </section>
    </>
  );
}
