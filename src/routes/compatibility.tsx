import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Section } from "@/components/site/PageHero";
import { CompatBadge } from "@/components/site/ServicePage";
import { COMPATIBILITY_LABEL, type Compatibility } from "@/data/services";
import { VEHICLES } from "@/data/vehicles";

export const Route = createFileRoute("/compatibility")({
  head: () => ({
    meta: [
      { title: "Vehicle Compatibility — JTunes ECU Tuning Sydney" },
      { name: "description", content: "How JTunes checks ECU and TCU tuning compatibility for your exact vehicle, engine and ECU." },
      { property: "og:title", content: "Vehicle Compatibility — JTunes" },
      { property: "og:description", content: "Confirmed, conditional or manual assessment — see where your vehicle stands." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Compat,
});

const EXPLAIN: Record<Compatibility, string> = {
  confirmed: "Verified for this exact variant, ECU and programming method.",
  conditional: "Supported for some variants — depends on ECU hardware, software version or unlock requirements.",
  manual: "We need your details to check before quoting a firm price.",
  "not-offered": "We don't currently offer this for the vehicle.",
};

function Compat() {
  return (
    <>
      <PageHero eyebrow="Vehicle compatibility" title="Verified before we quote.">
        A make or model being listed by a tool supplier doesn't mean every variant can be tuned. Compatibility depends on year, engine code, ECU hardware, software version, unlock requirements, programming method and file availability.
      </PageHero>
      <Section>
        <div className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(COMPATIBILITY_LABEL) as Compatibility[]).map((c) => (
            <div key={c} className="bg-background p-6"><CompatBadge c={c} /><p className="mt-3 text-sm text-muted-foreground">{EXPLAIN[c]}</p></div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-bold uppercase">Vehicles on file</h2>
        <p className="mt-2 text-sm text-muted-foreground">Our database is being populated progressively. Not listed? Request an assessment.</p>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-border">{["Vehicle", "Engine", "Transmission", "Status", "Last verified"].map((h) => <th key={h} className="eyebrow py-3 pr-4 font-normal">{h}</th>)}</tr></thead>
            <tbody>
              {VEHICLES.map((v) => (
                <tr key={v.id} className="border-b border-border">
                  <td className="py-4 pr-4 font-medium">{v.make} {v.model} <span className="text-muted-foreground">{v.generation} · {v.years}</span></td>
                  <td className="py-4 pr-4 font-mono text-xs">{v.engineCode} · {v.fuel}</td>
                  <td className="py-4 pr-4 text-muted-foreground">{v.transmission}</td>
                  <td className="py-4 pr-4"><CompatBadge c={v.compatibility} /></td>
                  <td className="py-4 font-mono text-xs text-muted-foreground">{v.lastVerified ?? "Pending"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link to="/quote" className="mt-10 inline-block bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Request a compatibility check</Link>
      </Section>
    </>
  );
}
