import { Link } from "@tanstack/react-router";
import { AlertTriangle } from "lucide-react";
import { priceLabel, STANDARD_CHECKS } from "@/config/pricing";
import { COMPATIBILITY_LABEL, categoryBySlug, type Compatibility } from "@/data/services";
import { PageHero, Section } from "./PageHero";
import { Button } from "@/components/ui/button";
import { SERVICE_SOURCES } from "@/data/service-reference";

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
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-2xl font-bold uppercase">Services & options</h2>
          <span className="eyebrow">{String(cat.items.length).padStart(2, "0")} services · vehicle-specific</span>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {cat.items.map((i, index) => (
            <article key={i.name} className="grid gap-5 py-7 md:grid-cols-[2rem_1fr_15rem] md:gap-6">
              <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold">{i.name}</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{i.description}</p>
                {i.prerequisites && <p className="mt-3 text-xs leading-relaxed text-muted-foreground"><span className="font-semibold text-foreground">Before we proceed: </span>{i.prerequisites}</p>}
                {i.legal && <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-warning"><AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />{i.legal}</p>}
              </div>
              <div className="flex flex-col items-start gap-3 md:items-end md:text-right">
                <CompatBadge c={i.compatibility} />
                <p className="font-mono text-sm">{i.priceId ? priceLabel(i.priceId) : i.assessmentOnly ? "Individual quote" : "Included / on request"}</p>
                <Button asChild variant="link" className="h-auto px-0 text-xs">
                  <Link to="/quote" search={i.priceId ? { service: i.priceId } : { service: "custom", request: i.name }}>Enquire about this service</Link>
                </Button>
              </div>
            </article>
          ))}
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
          <Button asChild size="lg"><Link to="/quote">Get an instant quote</Link></Button>
          <Button asChild size="lg" variant="outline"><Link to="/compatibility">Check compatibility</Link></Button>
        </div>
        {cat.sources && <div className="mt-12 border-t border-border pt-6"><p className="eyebrow">Technical & compliance references</p><ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">{SERVICE_SOURCES.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">{source.label}</a></li>)}</ul></div>}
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
