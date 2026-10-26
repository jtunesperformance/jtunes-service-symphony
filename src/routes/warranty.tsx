import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";

export const Route = createFileRoute("/warranty")({
  head: () => ({
    meta: [
      { title: "Warranty & Terms — JTunes 30-Day Workmanship Warranty" },
      { name: "description", content: "Written terms for the JTunes 30-day workmanship warranty, included checks, extra diagnostics and the Long-Term Tune Health Check." },
      { property: "og:title", content: "Warranty & Terms — JTunes" },
      { property: "og:description", content: "Clear terms for our 30-day workmanship warranty." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Warranty,
});

const SECTIONS: [string, string[]][] = [
  ["30-day workmanship warranty", [
    "Starts on the date the calibration is installed.",
    "Covers JTunes' workmanship: the installation and programming of the calibration we supplied.",
    "Excludes mechanical failure, wear, pre-existing faults, hardware fitted by others, later modifications by others, misuse, and track or competition use.",
    "It does not guarantee a specific power or torque gain.",
    "To claim, contact JTunes within the warranty period with your vehicle details and a description of the issue. We'll assess it and arrange a remedy where the issue relates to our workmanship.",
    "This warranty is in addition to your rights under the Australian Consumer Law, which it does not limit.",
  ]],
  ["Manufacturer warranty & insurance", [
    "Tuning can affect a manufacturer's warranty and insurance. Please check your warranty terms and tell your insurer about modifications.",
  ]],
  ["Included standard checks", [
    "Standard pre-tune and immediate post-tune checks are included in applicable tuning prices and are never charged separately.",
    "A diagnostic scan cannot identify every mechanical issue. Faults affecting suitability may need investigating before work proceeds.",
  ]],
  ["Additional diagnostic work", [
    "If our checks find a concern needing extensive investigation, we explain it, propose the work with an estimate, and only proceed with your approval. The approval and agreed scope are recorded.",
    "Extensive investigation starts from $149 (proposed). Repairs, parts and unrelated mechanical work are not included.",
  ]],
  ["Long-Term Tune Health Check", [
    "An optional follow-up after an agreed driving period, separate from the included checks. Package details and price are being finalised — contact us for package pricing.",
    "It is not continuous monitoring, an unlimited warranty or a guarantee against future mechanical problems.",
  ]],
  ["Emissions & road use", [
    "JTunes does not provide emissions-control removal or defeat for road vehicles. Features are offered only where lawful and supported.",
  ]],
  ["Pricing", [
    "All prices are indicative AUD and subject to owner confirmation, including GST treatment. A starting price is not a final price. No booking or charge is made without your approval.",
  ]],
];

function Warranty() {
  return (
    <>
      <PageHero eyebrow="Warranty & terms" title="Written terms. No fine-print surprises." />
      <Section className="max-w-4xl">
        {SECTIONS.map(([t, items]) => (
          <div key={t} className="border-b border-border py-8">
            <h2 className="text-xl font-bold uppercase">{t}</h2>
            <ul className="mt-4 space-y-2 text-muted-foreground">{items.map((i) => <li key={i} className="red-tick">{i}</li>)}</ul>
          </div>
        ))}
      </Section>
    </>
  );
}
