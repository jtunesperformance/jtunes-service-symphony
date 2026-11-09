import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { PageHero, Section } from "@/components/site/PageHero";
import { formatAUD, PRICES, priceLabel, type ServiceId } from "@/config/pricing";
import { VEHICLES, type VehicleCategory } from "@/data/vehicles";
import { calculateQuote } from "@/lib/quote";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { Button } from "@/components/ui/button";

const NOT_SURE = "__not_sure__";
const CATEGORIES: VehicleCategory[] = ["Performance car", "Ute / 4WD", "Diesel car", "Commercial / truck"];
const ALL_SERVICES = Object.keys(PRICES) as ServiceId[];
const ALWAYS_AVAILABLE: ServiceId[] = ["diagnostics", "programming", "recovery", "longTerm", "custom", "fleet", "stage3"];

export const Route = createFileRoute("/quote")({
  validateSearch: (s: Record<string, unknown>): { service?: ServiceId; vehicle?: string; request?: string } => {
    const out: { service?: ServiceId; vehicle?: string; request?: string } = {};
    if (typeof s["service"] === "string") out.service = s["service"] as ServiceId;
    if (typeof s["vehicle"] === "string") out.vehicle = s["vehicle"];
    if (typeof s["request"] === "string") out.request = s["request"].slice(0, 160);
    return out;
  },
  head: () => ({
    meta: [
      { title: "Instant ECU Tuning Quote — JTunes Western Sydney" },
      { name: "description", content: "Get an indicative, compatibility-aware price for ECU, TCU, diagnostics and programming work in Western Sydney." },
      { property: "og:title", content: "Instant Tuning Quote — JTunes" },
      { property: "og:description", content: "Compatibility-aware indicative pricing with standard checks included." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotePage,
});

const STEPS = ["Vehicle", "Services", "Modifications", "Your details", "Review"];

function QuotePage() {
  const search = Route.useSearch();
  const preset = VEHICLES.find((v) => v.id === search.vehicle);
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<string>(preset?.category ?? "");
  const [make, setMake] = useState(preset?.make ?? "");
  const [vehicleId, setVehicleId] = useState(preset?.id ?? "");
  const [manual, setManual] = useState({ make: "", model: "", year: "", engine: "", transmission: "", ecu: "" });
  const [services, setServices] = useState<ServiceId[]>(search.service && PRICES[search.service] ? [search.service] : []);
  const [mods, setMods] = useState({ hardware: "Standard", intakeExhaust: "", turboFuel: "", existingTune: "No", fuel: "98 RON", use: "Daily driving" });
  const [details, setDetails] = useState({ name: "", email: "", phone: "", suburb: "", postcode: "", preferredContact: "email" as "email" | "phone" | "sms", preferredTime: "", notes: search.request ? `Requested service: ${search.request}` : "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "dup" | "error">("idle");
  const [error, setError] = useState("");

  const makes = useMemo(() => [...new Set(VEHICLES.filter((v) => !category || v.category === category).map((v) => v.make))].sort(), [category]);
  const models = VEHICLES.filter((v) => v.make === make && (!category || v.category === category));
  const vehicle = VEHICLES.find((v) => v.id === vehicleId);
  const isManual = make === NOT_SURE || vehicleId === NOT_SURE;

  const available = (id: ServiceId): "ok" | "assess" | "hidden" => {
    if (ALWAYS_AVAILABLE.includes(id)) return id === "longTerm" ? "ok" : "assess";
    if (!vehicle) return "assess";
    if (!vehicle.services.includes(id)) return id === "burbles" && vehicle.services.includes("sound") ? "assess" : "hidden";
    return vehicle.compatibility === "confirmed" ? "ok" : "assess";
  };

  const quote = calculateQuote(services, { compatibilityConfirmed: vehicle?.compatibility === "confirmed" });
  const toggle = (id: ServiceId) => setServices((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const vehicleSummary: Record<string, string> = vehicle
    ? { category: vehicle.category, make: vehicle.make, model: vehicle.model, generation: vehicle.generation, years: vehicle.years, engine: `${vehicle.engine} (${vehicle.engineCode})`, transmission: vehicle.transmission, compatibility: vehicle.compatibility, year: manual.year, ecu: manual.ecu }
    : { category, make: manual.make, model: manual.model, year: manual.year, engine: manual.engine, transmission: manual.transmission, ecu: manual.ecu, compatibility: "manual" };

  const canNext = [
    !!(vehicle || (isManual && manual.make && manual.model)),
    services.length > 0,
    true,
    details.name.length > 1 && /\S+@\S+\.\S+/.test(details.email) && details.suburb.length > 1 && /^\d{4}$/.test(details.postcode),
    true,
  ][step];

  async function submit() {
    setStatus("sending");
    setError("");
    try {
      const r = await submitEnquiry({ data: { ...details, vehicle: vehicleSummary, services, modifications: mods } });
      setStatus(r.duplicate ? "dup" : "done");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  if (status === "done" || status === "dup") {
    return (
      <Section className="py-28 text-center">
        <Check className="mx-auto h-10 w-10 text-primary" />
        <h1 className="mt-6 text-4xl font-black uppercase">{status === "dup" ? "We already have this one" : "Enquiry received"}</h1>
        <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
          {status === "dup" ? "You sent this same request a few minutes ago — no need to resend." : "JTunes will review compatibility for your vehicle and contact you to confirm a final price. Nothing is booked or charged until you approve it."}
        </p>
        <Link to="/" className="mt-8 inline-block border border-border px-6 py-3 hover:bg-accent">Back to home</Link>
      </Section>
    );
  }

  return (
    <>
      <PageHero eyebrow="Instant quote" title="Build your quote">Indicative pricing based on your vehicle and selected services. Standard pre- and post-tune checks are included in tuning prices — never added as fees.</PageHero>
      <Section>
        <Button asChild variant="outline" className="mb-6"><Link to="/vehicle-guide">Talk to the AI vehicle guide</Link></Button>
        {search.request && <p className="mb-6 border-l-2 border-primary pl-4 text-sm"><span className="eyebrow block mb-2">Specialist request</span>{search.request}<span className="mt-2 block text-xs text-muted-foreground">Individual assessment and legal suitability checks required before acceptance.</span></p>}
        <ol className="mb-10 grid grid-cols-5 gap-2 font-mono text-[0.65rem] uppercase tracking-wider">
          {STEPS.map((s, i) => (
            <li key={s} className={`border-t-2 pt-2 ${i <= step ? "border-primary text-foreground" : "border-border text-muted-foreground"}`}>
              <span className="hidden sm:inline">{String(i + 1).padStart(2, "0")} · </span>{s}
            </li>
          ))}
        </ol>

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Vehicle category">
                  <select className="field" value={category} onChange={(e) => { setCategory(e.target.value); setMake(""); setVehicleId(""); }}>
                    <option value="">All categories</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Manufacturer">
                  <select className="field" value={make} onChange={(e) => { setMake(e.target.value); setVehicleId(""); }}>
                    <option value="">Select…</option>
                    {makes.map((m) => <option key={m}>{m}</option>)}
                    <option value={NOT_SURE}>Not listed / not sure</option>
                  </select>
                </Field>
                {make && make !== NOT_SURE && (
                  <Field label="Model, generation & engine" wide>
                    <select className="field" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
                      <option value="">Select…</option>
                      {models.map((v) => <option key={v.id} value={v.id}>{v.model} {v.generation} · {v.years} · {v.engine} {v.engineCode}</option>)}
                      <option value={NOT_SURE}>My variant isn't listed</option>
                    </select>
                  </Field>
                )}
                {vehicle && (
                  <div className="border border-border bg-card p-4 text-sm sm:col-span-2">
                    <p className="font-semibold">{vehicle.make} {vehicle.model} {vehicle.generation}</p>
                    <p className="text-muted-foreground">{vehicle.capacity} {vehicle.fuel} · {vehicle.induction} · {vehicle.transmission}</p>
                    <p className="mt-2 text-xs text-warning">{vehicle.notes}</p>
                  </div>
                )}
                {isManual && (
                  <>
                    <Field label="Make"><input className="field" value={manual.make} onChange={(e) => setManual({ ...manual, make: e.target.value })} /></Field>
                    <Field label="Model & generation"><input className="field" value={manual.model} onChange={(e) => setManual({ ...manual, model: e.target.value })} /></Field>
                    <Field label="Engine / variant (or 'Not sure')"><input className="field" value={manual.engine} onChange={(e) => setManual({ ...manual, engine: e.target.value })} /></Field>
                    <Field label="Transmission"><input className="field" value={manual.transmission} onChange={(e) => setManual({ ...manual, transmission: e.target.value })} /></Field>
                  </>
                )}
                {(vehicle || isManual) && (
                  <>
                    <Field label="Year"><input className="field" inputMode="numeric" value={manual.year} onChange={(e) => setManual({ ...manual, year: e.target.value })} placeholder="e.g. 2021" /></Field>
                    <Field label="ECU/TCU info if known"><input className="field" value={manual.ecu} onChange={(e) => setManual({ ...manual, ecu: e.target.value })} placeholder="Optional" /></Field>
                  </>
                )}
              </div>
            )}

            {step === 1 && (
              <div className="divide-y divide-border border-y border-border">
                {ALL_SERVICES.map((id) => {
                  const a = available(id);
                  if (a === "hidden") return null;
                  const on = services.includes(id);
                  return (
                    <label key={id} className="flex cursor-pointer items-start gap-4 py-4">
                      <input type="checkbox" checked={on} onChange={() => toggle(id)} className="mt-1 h-4 w-4 accent-primary" />
                      <span className="flex-1">
                        <span className="block font-medium">{PRICES[id].label}</span>
                        {PRICES[id].includesStandardChecks && <span className="block text-xs text-muted-foreground">Includes standard pre- & post-tune checks</span>}
                        {a === "assess" && <span className="mt-1 inline-block font-mono text-[0.65rem] uppercase tracking-wider text-primary">Assessment required</span>}
                      </span>
                      <span className="font-mono text-sm">{priceLabel(id)}</span>
                    </label>
                  );
                })}
              </div>
            )}

            {step === 2 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Hardware"><select className="field" value={mods.hardware} onChange={(e) => setMods({ ...mods, hardware: e.target.value })}><option>Standard</option><option>Modified</option></select></Field>
                <Field label="Existing tune?"><select className="field" value={mods.existingTune} onChange={(e) => setMods({ ...mods, existingTune: e.target.value })}><option>No</option><option>Yes</option><option>Not sure</option></select></Field>
                <Field label="Intake, exhaust, intercooler"><input className="field" value={mods.intakeExhaust} onChange={(e) => setMods({ ...mods, intakeExhaust: e.target.value })} placeholder="e.g. cat-back exhaust" /></Field>
                <Field label="Turbo or fuel-system upgrades"><input className="field" value={mods.turboFuel} onChange={(e) => setMods({ ...mods, turboFuel: e.target.value })} /></Field>
                <Field label="Fuel grade"><select className="field" value={mods.fuel} onChange={(e) => setMods({ ...mods, fuel: e.target.value })}><option>91 RON</option><option>95 RON</option><option>98 RON</option><option>E85</option><option>Diesel</option></select></Field>
                <Field label="Intended use"><select className="field" value={mods.use} onChange={(e) => setMods({ ...mods, use: e.target.value })}><option>Daily driving</option><option>Towing</option><option>Off-road</option><option>Track</option><option>Competition</option></select></Field>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name *"><input className="field" autoComplete="name" value={details.name} onChange={(e) => setDetails({ ...details, name: e.target.value })} /></Field>
                <Field label="Email *"><input className="field" type="email" autoComplete="email" value={details.email} onChange={(e) => setDetails({ ...details, email: e.target.value })} /></Field>
                <Field label="Phone"><input className="field" type="tel" autoComplete="tel" value={details.phone} onChange={(e) => setDetails({ ...details, phone: e.target.value })} /></Field>
                <Field label="Preferred contact"><select className="field" value={details.preferredContact} onChange={(e) => setDetails({ ...details, preferredContact: e.target.value as "email" })}><option value="email">Email</option><option value="phone">Phone call</option><option value="sms">SMS</option></select></Field>
                <Field label="Suburb *"><input className="field" value={details.suburb} onChange={(e) => setDetails({ ...details, suburb: e.target.value })} /></Field>
                <Field label="Postcode *"><input className="field" inputMode="numeric" maxLength={4} value={details.postcode} onChange={(e) => setDetails({ ...details, postcode: e.target.value })} /></Field>
                <Field label="Preferred appointment time" wide><input className="field" value={details.preferredTime} onChange={(e) => setDetails({ ...details, preferredTime: e.target.value })} placeholder="e.g. Weekday mornings" /></Field>
                <Field label="Additional notes" wide><textarea className="field min-h-28" value={details.notes} onChange={(e) => setDetails({ ...details, notes: e.target.value })} /></Field>
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={details.website} onChange={(e) => setDetails({ ...details, website: e.target.value })} />
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 text-sm">
                <Review title="Vehicle" rows={Object.entries(vehicleSummary).filter(([, v]) => v)} />
                <Review title="Modifications & use" rows={Object.entries(mods).filter(([, v]) => v)} />
                <Review title="Contact" rows={([["Name", details.name], ["Email", details.email], ["Phone", details.phone], ["Location", `${details.suburb} ${details.postcode}`], ["Preferred contact", details.preferredContact]] as [string, string][]).filter(([, v]) => v)} />
                {status === "error" && <p className="border border-destructive p-3 text-destructive">{error}</p>}
              </div>
            )}

            <div className="mt-10 flex justify-between">
              <Button variant="outline" size="lg" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
              {step < 4 ? (
                <Button size="lg" type="button" disabled={!canNext} onClick={() => setStep(step + 1)}>Continue</Button>
              ) : (
                <Button size="lg" type="button" disabled={status === "sending"} onClick={submit}>{status === "sending" ? "Sending…" : "Send enquiry"}</Button>
              )}
            </div>
          </div>

          <aside className="h-fit border border-border bg-card p-6 lg:sticky lg:top-24">
            <p className="eyebrow">Quote summary</p>
            {quote.lines.length === 0 ? (
              <p className="mt-4 text-sm text-muted-foreground">Select services to see an indicative price.</p>
            ) : (
              <ul className="mt-4 space-y-3 text-sm">
                {quote.lines.map((l) => (
                  <li key={l.id} className="border-b border-border pb-3">
                    <div className="flex justify-between gap-3">
                      <span>{l.label}</span>
                      <span className="font-mono">{l.amount != null && (l.kind === "fixed" || l.kind === "from") ? `${l.kind === "from" ? "from " : ""}${formatAUD(l.amount)}` : l.kind === "contact" ? "Contact us" : "Assessment"}</span>
                    </div>
                    {l.note && <p className="mt-1 text-xs text-muted-foreground">{l.note}</p>}
                  </li>
                ))}
              </ul>
            )}
            {quote.includesStandardChecks && <p className="mt-4 flex items-center gap-2 text-xs text-success"><Check className="h-3.5 w-3.5" /> Standard pre- & post-tune checks included</p>}
            <div className="mt-6 flex items-baseline justify-between border-t border-border pt-4">
              <span className="eyebrow">{quote.needsAssessment && quote.total > 0 ? "Priced services subtotal" : quote.totalIsFrom ? "Starting from" : "Indicative total"}</span>
              <span className="font-mono text-3xl">{quote.total === 0 ? "Pending" : formatAUD(quote.total)}</span>
            </div>
            {quote.needsAssessment && <p className="mt-3 text-xs text-warning">Some items need manual assessment before a final price can be confirmed.</p>}
            <p className="mt-3 text-xs text-muted-foreground">Indicative AUD price — not a confirmed final quote. No booking or payment is made until JTunes confirms and you approve.</p>
          </aside>
        </div>
      </Section>
    </>
  );
}

function Field({ label, children, wide }: { label: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <label className={`block ${wide ? "sm:col-span-2" : ""}`}>
      <span className="eyebrow mb-2 block">{label}</span>
      {children}
    </label>
  );
}

function Review({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <div>
      <p className="eyebrow mb-2">{title}</p>
      <dl className="divide-y divide-border border-y border-border">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 py-2"><dt className="capitalize text-muted-foreground">{k.replace(/([A-Z])/g, " $1")}</dt><dd className="text-right">{v}</dd></div>
        ))}
      </dl>
    </div>
  );
}
