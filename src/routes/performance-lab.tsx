import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero, Section } from "@/components/site/PageHero";
import { CompatBadge } from "@/components/site/ServicePage";
import { kwToHp, kwToPs, VEHICLES } from "@/data/vehicles";

export const Route = createFileRoute("/performance-lab")({
  head: () => ({
    meta: [
      { title: "JTunes Performance Lab — Factory vs Tuned Data" },
      { name: "description", content: "Searchable factory power and torque data with verified tuning estimates only where evidence exists." },
      { property: "og:title", content: "JTunes Performance Lab" },
      { property: "og:description", content: "Honest factory-versus-tuned engine data for Australian-market vehicles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lab,
});

type Stage = "stage1" | "stage2" | "stage3";

function Lab() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [fuel, setFuel] = useState("");
  const [selected, setSelected] = useState(VEHICLES[0]!.id);
  const [stage, setStage] = useState<Stage>("stage1");

  const list = useMemo(
    () => VEHICLES.filter((v) => (!cat || v.category === cat) && (!fuel || v.fuel === fuel) && `${v.make} ${v.model} ${v.engine} ${v.engineCode}`.toLowerCase().includes(q.toLowerCase())),
    [q, cat, fuel],
  );
  const v = VEHICLES.find((x) => x.id === selected)!;
  const est = v.stages[stage];
  const maxKw = Math.max(v.factoryKw ?? 0, est?.powerKw ?? 0) || 1;
  const maxNm = Math.max(v.factoryNm ?? 0, est?.torqueNm ?? 0) || 1;

  return (
    <>
      <PageHero eyebrow="JTunes Performance Lab" title="Factory data. Honest estimates.">
        Figures are engine (crank) output unless stated. We only show tuned figures when a reliable source supports the exact application — otherwise we say so.
      </PageHero>
      <Section>
        <div className="grid gap-4 sm:grid-cols-3">
          <input className="field" placeholder="Search make, model or engine" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search" />
          <select className="field" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category"><option value="">All categories</option>{[...new Set(VEHICLES.map((x) => x.category))].map((c) => <option key={c}>{c}</option>)}</select>
          <select className="field" value={fuel} onChange={(e) => setFuel(e.target.value)} aria-label="Fuel"><option value="">All fuels</option><option>Petrol</option><option>Diesel</option></select>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[340px_1fr]">
          <ul className="max-h-[560px] overflow-y-auto border-y border-border">
            {list.map((x) => (
              <li key={x.id}>
                <button type="button" onClick={() => setSelected(x.id)} className={`w-full border-b border-border px-3 py-3 text-left ${x.id === selected ? "bg-card" : "hover:bg-card/60"}`}>
                  <span className="block font-semibold">{x.make} {x.model} <span className="text-muted-foreground">{x.generation}</span></span>
                  <span className="block font-mono text-xs text-muted-foreground">{x.engineCode} · {x.fuel} · {x.induction}</span>
                </button>
              </li>
            ))}
            {list.length === 0 && <li className="p-4 text-sm text-muted-foreground">No vehicles match. <Link to="/quote" className="text-primary">Request an assessment</Link>.</li>}
          </ul>

          <div className="border border-border bg-card p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="eyebrow">{v.category}</p>
                <h2 className="mt-2 text-3xl font-black uppercase">{v.make} {v.model}</h2>
                <p className="text-muted-foreground">{v.generation} · {v.years} · {v.engine} ({v.engineCode}) · {v.transmission}</p>
              </div>
              <CompatBadge c={v.compatibility} />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-px bg-border font-mono sm:grid-cols-4">
              {[["kW", v.factoryKw], ["PS", v.factoryKw && kwToPs(v.factoryKw)], ["hp", v.factoryKw && kwToHp(v.factoryKw)], ["Nm", v.factoryNm]].map(([k, val]) => (
                <div key={k as string} className="bg-card p-4"><p className="eyebrow">Factory {k}</p><p className="mt-1 text-2xl">{val ?? "—"}</p></div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Basis: {v.factoryBasis}. PS = metric horsepower; hp = mechanical horsepower. Pending owner verification.</p>

            <div className="mt-8 flex gap-2" role="tablist">
              {(["stage1", "stage2", "stage3"] as Stage[]).map((s) => (
                <button key={s} type="button" role="tab" aria-selected={stage === s} onClick={() => setStage(s)} className={`px-4 py-2 font-mono text-xs uppercase tracking-wider ${stage === s ? "bg-primary text-primary-foreground" : "border border-border"}`}>{s.replace("stage", "Stage ")}</button>
              ))}
            </div>

            <div className="mt-6 space-y-5">
              <Bar label="Power" unit="kW" factory={v.factoryKw} tuned={est?.powerKw} max={maxKw} />
              <Bar label="Torque" unit="Nm" factory={v.factoryNm} tuned={est?.torqueNm} max={maxNm} />
            </div>

            {est ? (
              <p className="mt-4 text-xs text-muted-foreground">{est.status === "measured" ? "Measured" : "Estimate"} · {est.basis} output · Hardware: {est.hardware} · Fuel: {est.fuel} · Source: {est.source}</p>
            ) : (
              <p className="mt-6 border-l-2 border-primary pl-4 text-sm">No verified estimate available — request an assessment.</p>
            )}

            <Link to="/quote" search={{ vehicle: v.id, service: stage }} className="mt-8 inline-block bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Quote this vehicle & stage</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

function Bar({ label, unit, factory, tuned, max }: { label: string; unit: string; factory: number | null; tuned?: number | undefined; max: number }) {
  return (
    <div>
      <p className="eyebrow mb-2">{label}</p>
      <div className="space-y-1.5">
        <div className="flex items-center gap-3"><div className="h-3 bg-muted-foreground/60" style={{ width: `${((factory ?? 0) / max) * 80}%` }} /><span className="font-mono text-xs">{factory ?? "—"} {unit} factory</span></div>
        {tuned != null && (
          <div className="flex items-center gap-3"><div className="h-3 bg-primary" style={{ width: `${(tuned / max) * 80}%` }} /><span className="font-mono text-xs">{tuned} {unit} (+{tuned - (factory ?? 0)}, {factory ? Math.round(((tuned - factory) / factory) * 100) : 0}%)</span></div>
        )}
      </div>
    </div>
  );
}
