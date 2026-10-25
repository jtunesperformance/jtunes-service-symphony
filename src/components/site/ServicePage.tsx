import { Link } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { priceLabel, STANDARD_CHECKS } from "@/config/pricing";
import { COMPATIBILITY_LABEL, categoryBySlug, type Compatibility } from "@/data/services";
import { PageHero, Section } from "./PageHero";

const DOT: Record<Compatibility, string> = {
  confirmed: "bg-success",
  conditional: "bg-warning",
  manual: "bg-primary",
  "not-offered": "bg-muted-foreground",
};

export function CompatBadge({ c }: { c: Compatibility }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-wider text-muted-foreground">
      <span className={`h-1.5 w-1.5 rounded-full ${DOT[c]}`} /> {COMPATIBILITY_LABEL[c]}
    </span>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const cat = categoryBySlug(slug);
  const tuning = ["ecu", "tcu", "economy", "diesel"].includes(slug);
  return (
    <>
      <PageHero code={cat.code} eyebrow="Service" title={cat.title}>{cat.intro}</PageHero>

      {cat.notice && (
        <div className="border-b border-border bg-graphite">
          <p className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-4 text-sm text-muted-foreground md:px-8">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {cat.notice}
          </p>
        </div>
      )}

      <Section>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="eyebrow py-3 pr-4 font-normal">Service</th>
                <th className="eyebrow py-3 pr-4 font-normal">Availability</th>
                <th className="eyebrow py-3 text-right font-normal">Indicative price</th>
              </tr>
            </thead>
            <tbody>
              {cat.items.map((i) => (
                <tr key={i.name} className="border-b border-border align-top">
                  <td className="py-5 pr-4">
                    <p className="font-semibold text-foreground">{i.name}</p>
                    <p className="mt-1 max-w-xl text-muted-foreground">{i.description}</p>
                    {i.prerequisites && <p className="mt-1 text-xs text-muted-foreground">Requires: {i.prerequisites}</p>}
                    {i.legal && <p className="mt-1 text-xs text-warning">{i.legal}</p>}
                  </td>
                  <td className="py-5 pr-4"><CompatBadge c={i.compatibility} /></td>
                  <td className="py-5 text-right font-mono text-foreground">{i.priceId ? priceLabel(i.priceId) : "Included / on request"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Prices are indicative AUD and not a confirmed final quote. A starting price is not a final price.</p>
      </Section>

      {tuning && (
        <Section className="pt-0">
          <div className="grid gap-8 border border-border bg-card p-8 md:grid-cols-[1fr_2fr]">
            <div>
              <p className="eyebrow">Included — no extra charge</p>
              <h2 className="mt-3 text-2xl font-bold">Standard pre- & post-tune checks</h2>
              <p className="mt-3 text-sm text-muted-foreground">Part of every applicable tuning price. Faults affecting suitability may need investigating before work proceeds.</p>
            </div>
            <ul className="grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
              {STANDARD_CHECKS.map((c) => <li key={c} className="red-tick">{c}</li>)}
            </ul>
          </div>
        </Section>
      )}

      <Section className="pt-0">
        <h2 className="text-2xl font-bold">Questions</h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {cat.faqs.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none font-medium">{f.q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link to="/quote" className="bg-primary px-6 py-3 font-medium text-primary-foreground hover:opacity-90">Get an instant quote</Link>
          <Link to="/compatibility" className="border border-border px-6 py-3 hover:bg-accent">Check compatibility</Link>
        </div>
      </Section>
    </>
  );
}

export function serviceHead(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
