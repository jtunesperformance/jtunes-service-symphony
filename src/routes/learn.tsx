import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero, Section } from "@/components/site/PageHero";
import { serviceHead } from "@/components/site/ServicePage";
import { CATEGORIES } from "@/data/services";
import { STAGES, GLOSSARY, FEATURE_EXPLANATIONS } from "@/data/learning";
import { SERVICE_SOURCES } from "@/data/service-reference";

export const Route = createFileRoute("/learn")({
  head: () => serviceHead("Learn About Tuning Stages & Features — JTunes Western Sydney", "Understand Stage 1, 2 and 3 tuning, ECU and TCU calibration, driving features, programming and emissions-system terms before choosing a service."),
  component: Learn,
});

function Learn() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const groups = CATEGORIES.filter((group) => category === "all" || category === group.slug).map((group) => ({ ...group, items: group.items.filter((item) => `${item.name} ${item.description} ${FEATURE_EXPLANATIONS[item.name] ?? ""}`.toLowerCase().includes(query.toLowerCase())) })).filter((group) => group.items.length > 0);
  return <>
    <PageHero eyebrow="JTunes learning guide" title="Tuning, explained.">From Stage 1 to specialist features: understand what changes, what your vehicle needs, and what to check before choosing a tune.</PageHero>
    <Section>
      <div className="mb-8 max-w-3xl"><p className="eyebrow">Start with the stages</p><h2 className="mt-3 text-3xl font-black uppercase">Three labels. Different requirements.</h2><p className="mt-4 text-muted-foreground">Stage names are not an industry standard. The exact hardware, fuel and calibration matter more than the number. More stages do not automatically mean a better daily driver.</p></div>
      <div className="grid gap-8 md:grid-cols-3">{STAGES.map((stage) => <article key={stage.number} className="border-t-2 border-primary pt-6"><span className="font-mono text-sm text-primary">{stage.number} / {stage.focus}</span><h3 className="mt-3 text-2xl font-bold">{stage.title}</h3><p className="mt-3 text-sm font-semibold">{stage.hardware}</p><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stage.description}</p><p className="mt-5 border-t border-border pt-4 text-sm"><span className="font-semibold">Check first: </span>{stage.check}</p></article>)}</div>
      <Button asChild variant="link" className="mt-8 px-0"><Link to="/ecu-tuning">Explore ECU services <ArrowRight /></Link></Button>
    </Section>
    <section className="border-y border-border bg-graphite"><div className="mx-auto max-w-7xl px-4 py-16 md:px-8"><p className="eyebrow">The essentials</p><h2 className="mt-3 text-3xl font-black uppercase">Know the language.</h2><dl className="mt-8 grid gap-x-10 md:grid-cols-2">{GLOSSARY.map(([term, definition]) => <div key={term} className="border-t border-border py-5"><dt className="font-bold">{term}</dt><dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{definition}</dd></div>)}</dl></div></section>
    <Section>
      <p className="eyebrow">Features & specialist work</p><h2 className="mt-3 text-3xl font-black uppercase">Explore every option.</h2>
      <div className="my-8 grid gap-4 sm:grid-cols-[1fr_18rem]"><label className="relative"><span className="sr-only">Search features</span><Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" /><input className="field pl-10" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search launch control, DPF, bench…" /></label><label><span className="sr-only">Topic</span><select className="field" value={category} onChange={(e) => setCategory(e.target.value)}><option value="all">All topics</option>{CATEGORIES.map((group) => <option key={group.slug} value={group.slug}>{group.title}</option>)}</select></label></div>
      {groups.length === 0 && <p className="py-8 text-muted-foreground">No matching topics.</p>}
      {groups.map((group) => <div key={group.slug} className="mb-10"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h3 className="text-xl font-bold">{group.title}</h3><Button asChild variant="link" className="px-0 text-xs"><Link to={group.path}>Service details <ArrowRight /></Link></Button></div><div className="divide-y divide-border border-y border-border">{group.items.map((item) => <details key={item.name} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium"><span>{item.name}</span><ChevronDown className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-180" /></summary><div className="mt-3 max-w-3xl text-sm leading-relaxed"><p className="text-muted-foreground">{FEATURE_EXPLANATIONS[item.name] ?? item.description}</p>{item.prerequisites && <p className="mt-3"><strong>What to check: </strong>{item.prerequisites}</p>}{item.legal && <p className="mt-3 text-warning">{item.legal}</p>}{group.slug === "emissions" && <p className="mt-3 text-warning">Required emissions controls must remain functional on road vehicles. A competition or off-road label does not automatically make removal lawful.</p>}</div></details>)}</div></div>)}
      <div className="border-t border-border pt-6"><p className="eyebrow flex items-center gap-2"><BookOpen className="h-4 w-4" />Further reading</p><ul className="mt-4 space-y-2">{SERVICE_SOURCES.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground underline underline-offset-4">{source.label}</a></li>)}</ul></div>
    </Section>
  </>;
}