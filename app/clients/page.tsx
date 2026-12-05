import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/sections/blocks";
import { CtaBand } from "@/components/sections/cta-band";
import { ExploreCarousel } from "@/components/sections/explore-carousel";
import { Reveal } from "@/components/motion/reveal";
import { FounderCard } from "@/components/people/founder-card";
import { AchievementCard } from "@/components/people/achievement-card";
import { Check } from "@/components/ui/icons";
import { EXPERTISE } from "@/lib/home";
import { FOUNDER } from "@/lib/people";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Achievements — Jatin Gupta & SmartWebCare",
  description:
    "Awards, recognition and expertise behind SmartWebCare: founder Jatin Gupta's work across startup consulting, MVPs, marketing, PR and IT consulting.",
  path: "/clients",
  eyebrow: "Achievements",
});

/*
  Achievements & recognition. Client testimonials will be added here once SmartWebCare's
  own clients share them — nothing is borrowed or invented.
*/
export default function AchievementsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Achievements", href: "/clients" }]}
        eyebrow="Achievements & recognition"
        title="Recognition that backs the work."
        lead={`SmartWebCare is led by ${FOUNDER.name}, recognised at industry award ceremonies for his work with brands and businesses.`}
        artSeed="achievements"
      />
      <section aria-label="Founder and achievements" className="container-wide mt-16 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-10">
        <FounderCard person={FOUNDER} headingLevel={2} id="achievements-founder" />
        <AchievementCard className="md:mt-20" />
      </section>
      <Section id="expertise" eyebrow="Expertise" title="Where Jatin's experience comes from">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EXPERTISE.map((e, i) => (
            <Reveal as="li" key={e} delay={(i % 3) * 0.05} className="glass flex items-center gap-3 rounded-2xl px-5 py-4 font-semibold text-[var(--color-heading)]">
              <Check className="h-4 w-4 shrink-0 text-[var(--color-accent-text)]" strokeWidth={3} aria-hidden />
              {e}
            </Reveal>
          ))}
        </ul>
      </Section>
      <ExploreCarousel section="clients" title="Working with SmartWebCare" />
      <CtaBand title="Your brand could be next." />
    </>
  );
}
