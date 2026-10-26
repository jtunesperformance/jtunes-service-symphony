import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Booking — JTunes Mobile Tuning Western Sydney" },
      { name: "description", content: "Book mobile ECU tuning, diagnostics or programming with JTunes anywhere in Western Sydney." },
      { property: "og:title", content: "Contact & Booking — JTunes" },
      { property: "og:description", content: "Book a mobile tuning appointment across Western Sydney." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact & booking" title="We come to you.">
        JTunes is a mobile service operating throughout Western Sydney. Send us your vehicle and suburb and we'll confirm compatibility, availability and price before anything is booked.
      </PageHero>
      <Section>
        <div className="grid gap-px bg-border md:grid-cols-3">
          {[
            ["01", "Send your enquiry", "Use the quote builder — it captures everything we need."],
            ["02", "We verify", "We check compatibility for your exact vehicle and confirm the price."],
            ["03", "We book & come to you", "Nothing is booked or charged until you approve."],
          ].map(([n, t, d]) => (
            <div key={n} className="bg-background p-8"><p className="font-mono text-primary">{n}</p><h2 className="mt-3 text-xl font-bold uppercase">{t}</h2><p className="mt-2 text-muted-foreground">{d}</p></div>
          ))}
        </div>
        <Link to="/quote" className="mt-10 inline-block bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Start your enquiry</Link>
      </Section>
    </>
  );
}
