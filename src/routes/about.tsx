import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About JTunes — Mobile Tuning Specialist, Western Sydney" },
      { name: "description", content: "JTunes is a mobile ECU and TCU tuning specialist serving Western Sydney with verified compatibility and transparent quotes." },
      { property: "og:title", content: "About JTunes" },
      { property: "og:description", content: "Mobile tuning, honest communication and included pre/post-tune checks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const VALUES = [
  ["Mobile convenience", "We come to your home or workplace across Western Sydney. Tell us your suburb and we'll confirm availability."],
  ["Verified compatibility", "We check your exact engine, ECU and software before quoting. If we can't verify it, we assess it manually."],
  ["Transparent quotes", "Starting prices are labelled as starting prices. Standard pre- and post-tune checks are included, never added as fees."],
  ["Professional equipment", "Programming with AutoTuner hardware and calibration files from ZenTune. JTunes is an independent business, not an official representative of either brand."],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About JTunes" title="A mobile tuning specialist for Western Sydney.">
        JTunes provides ECU and TCU tuning, supported ECU programming, diagnostics and vehicle-health assessments — at your driveway.
      </PageHero>
      <Section>
        <div className="grid gap-px bg-border md:grid-cols-2">
          {VALUES.map(([t, d]) => (
            <div key={t} className="bg-background p-8"><h2 className="red-tick text-xl font-bold uppercase">{t}</h2><p className="mt-3 text-muted-foreground">{d}</p></div>
          ))}
        </div>
        <Link to="/contact" className="mt-10 inline-block bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Get in touch</Link>
      </Section>
    </>
  );
}
