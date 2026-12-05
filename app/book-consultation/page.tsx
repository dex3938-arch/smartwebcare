import { Check } from "@/components/ui/icons";
import { PageHero } from "@/components/sections/page-hero";
import { CalendlyEmbed } from "@/components/contact/calendly-embed";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/contact/enquiry-form";
import { getServiceMenu } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export const metadata = buildMetadata({
  title: "Book a Free Consultation",
  description: `Book a free 30-minute strategy consultation with SmartWebCare's team (valued at $${SITE.consultationValue}). Tell us a little about your goals and pick a time.`,
  path: "/book-consultation",
  eyebrow: "Free consultation",
});

const EXPECT = [
  "A look at where your brand is today — and what's holding it back",
  "Which two or three channels will actually move your goals",
  "A clear next step, whether or not we work together",
];

export default function BookConsultation() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Book a consultation", href: "/book-consultation" }]}
        eyebrow={`Free · 30 minutes · valued at $${SITE.consultationValue}`}
        title="Book your free consultation."
        lead={
          SITE.calendly
            ? "Select a time on the calendar below. Bring the messy ideas — we'll leave you with a clear next step."
            : "Tell us a little about your goals and we'll call or WhatsApp you to fix a time. Bring the messy ideas — we'll leave you with a clear next step."
        }
      />
      <section className="container-wide mt-16 grid gap-12 md:mt-20 lg:grid-cols-12" aria-label="Schedule">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-5">What to expect</p>
          <ul className="space-y-4">
            {EXPECT.map((e) => (
              <li key={e} className="flex gap-3 leading-relaxed text-ink-soft">
                <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--color-accent-text)]" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
          <div className="mt-10 border-t border-[var(--color-border)] pt-8">
            <p className="text-ink-muted">Rather just message?</p>
            <Button href={whatsappHref()} variant="secondary" className="mt-4">
              WhatsApp us instead
            </Button>
          </div>
        </div>
        <div className="lg:col-span-8">
          {SITE.calendly ? (
            <CalendlyEmbed />
          ) : (
            <div className="glass rounded-[28px] p-6 shadow-[var(--shadow-lift)] md:p-10">
              <h2 className="text-[2rem] leading-tight">Request your consultation</h2>
              <p className="mb-8 mt-2 text-ink-muted">We&rsquo;ll get back to you to fix a time that suits you.</p>
              <EnquiryForm services={getServiceMenu().map((s) => ({ slug: s.slug, title: s.title }))} source="consultation" submitLabel="Request my consultation" />
            </div>
          )}
        </div>
      </section>
      <div className="pb-24 md:pb-32" />
    </>
  );
}
