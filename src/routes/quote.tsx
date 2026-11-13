import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, ArrowRight } from "lucide-react";
import { PageHero, Section } from "@/components/site/PageHero";
import { formatAUD, PRICES, priceLabel, type ServiceId } from "@/config/pricing";
import { VEHICLES } from "@/data/vehicles";
import { calculateQuote } from "@/lib/quote";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/quote")({
  validateSearch: (
    s: Record<string, unknown>,
  ): { service?: ServiceId; vehicle?: string; request?: string } => {
    const out: { service?: ServiceId; vehicle?: string; request?: string } = {};
    if (typeof s["service"] === "string") out.service = s["service"] as ServiceId;
    if (typeof s["vehicle"] === "string") out.vehicle = s["vehicle"];
    if (typeof s["request"] === "string") out.request = s["request"].slice(0, 160);
    return out;
  },
  head: () => ({
    meta: [
      { title: "Instant ECU Tuning Quote — JTunes Western Sydney" },
      {
        name: "description",
        content:
          "Get an indicative, compatibility-aware price for ECU, TCU, diagnostics and programming work in Western Sydney.",
      },
      { property: "og:title", content: "Instant Tuning Quote — JTunes" },
      {
        property: "og:description",
        content: "Compatibility-aware indicative pricing with standard checks included.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const search = Route.useSearch();
  const preset = VEHICLES.find((v) => v.id === search.vehicle);
  const submit = useServerFn(submitEnquiry);
  const [car, setCar] = useState(
    preset ? `${preset.years} ${preset.make} ${preset.model} ${preset.engine}` : "",
  );
  const [services, setServices] = useState<ServiceId[]>(
    search.service && PRICES[search.service] ? [search.service] : [],
  );
  const [details, setDetails] = useState({
    name: "",
    email: "",
    phone: "",
    suburb: "",
    postcode: "",
    notes: search.request ?? "",
  });
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const quote = calculateQuote(services);
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!services.length) {
      setError("Choose a service, or select Not sure / custom request.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const result = await submit({
        data: {
          ...details,
          preferredContact: "email",
          vehicle: { make: car, model: car, description: car, compatibility: "manual" },
          services,
          modifications: {},
          website: "",
        },
      });
      setStatus(result.duplicate ? "duplicate" : "done");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Unable to send your enquiry.");
    }
  }
  if (status === "done" || status === "duplicate")
    return (
      <Section className="py-24 text-center">
        <Check className="mx-auto h-10 w-10 text-primary" />
        <h1 className="mt-5 text-3xl font-bold">
          {status === "duplicate" ? "We already have your request" : "Enquiry received"}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Your request is saved for JTunes to review. No booking or payment has been made.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/">Back to home</Link>
        </Button>
      </Section>
    );
  return (
    <>
      <PageHero eyebrow="Quick enquiry" title="Your car. Your goals.">
        Tell us what you drive and what you’re after. Compatibility and final pricing are checked
        before booking.
      </PageHero>
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <form onSubmit={send} className="space-y-8">
            <div>
              <h2 className="mb-4 text-xl font-bold">Your vehicle</h2>
              <Field label="Car — make, model & year">
                <input
                  required
                  maxLength={200}
                  className="field"
                  value={car}
                  onChange={(e) => setCar(e.target.value)}
                  placeholder="e.g. 2020 Volkswagen Golf GTI 2.0 petrol DSG"
                />
              </Field>
            </div>
            <fieldset>
              <legend className="mb-4 text-xl font-bold">What are you after?</legend>
              <div className="grid gap-x-6 sm:grid-cols-2">
                {(Object.keys(PRICES) as ServiceId[]).map((id) => (
                  <label
                    key={id}
                    className="flex cursor-pointer items-start gap-3 border-t border-border py-3 text-sm"
                  >
                    <input
                      type="checkbox"
                      className="mt-1 accent-primary"
                      checked={services.includes(id)}
                      onChange={() =>
                        setServices((old) =>
                          old.includes(id) ? old.filter((s) => s !== id) : [...old, id],
                        )
                      }
                    />
                    <span className="min-w-0 flex-1">
                      {id === "custom" ? "Not sure / custom request" : PRICES[id].label}
                      {PRICES[id].amount != null && (
                        <span className="mt-1 block font-mono text-xs text-primary">
                          {priceLabel(id)}
                        </span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <h2 className="mb-4 text-xl font-bold">How can we reach you?</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    required
                    className="field"
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    value={details.name}
                    onChange={(e) => setDetails({ ...details, name: e.target.value })}
                  />
                </Field>
                <Field label="Email">
                  <input
                    required
                    className="field"
                    type="email"
                    autoComplete="email"
                    value={details.email}
                    onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  />
                </Field>
                <Field label="Phone (optional)">
                  <input
                    className="field"
                    type="tel"
                    value={details.phone}
                    onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  />
                </Field>
                <Field label="Suburb">
                  <input
                    required
                    className="field"
                    minLength={2}
                    value={details.suburb}
                    onChange={(e) => setDetails({ ...details, suburb: e.target.value })}
                  />
                </Field>
                <Field label="Postcode">
                  <input
                    required
                    className="field"
                    inputMode="numeric"
                    pattern="[0-9]{4}"
                    maxLength={4}
                    value={details.postcode}
                    onChange={(e) => setDetails({ ...details, postcode: e.target.value })}
                  />
                </Field>
              </div>
            </div>
            <Field label="Modifications, goals or anything else (optional)">
              <textarea
                className="field min-h-24"
                maxLength={2000}
                value={details.notes}
                onChange={(e) => setDetails({ ...details, notes: e.target.value })}
              />
            </Field>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" size="lg" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send enquiry"}
              <ArrowRight />
            </Button>
          </form>
          <aside className="h-fit border-t-2 border-primary pt-5 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold">Your request</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {quote.lines.map((line) => (
                <li
                  key={line.id}
                  className="flex justify-between gap-3 border-b border-border pb-3"
                >
                  <span>{line.label}</span>
                  <span className="shrink-0 font-mono">
                    {line.amount != null ? formatAUD(line.amount) : "On request"}
                  </span>
                </li>
              ))}
            </ul>
            {quote.total > 0 && (
              <p className="mt-5 font-mono text-2xl">
                {quote.totalIsFrom ? "From " : ""}
                {formatAUD(quote.total)}
              </p>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              Only ECU and ECU + TCU package prices are shown. Other work is individually quoted;
              any displayed subtotal excludes unpriced services.
            </p>
            {quote.includesStandardChecks && (
              <p className="mt-3 text-xs text-success">
                Standard pre- & post-tune checks included.
              </p>
            )}
            <Button asChild variant="link" className="mt-5 px-0">
              <Link to="/vehicle-guide">
                Ask the AI vehicle guide <ArrowRight />
              </Link>
            </Button>
          </aside>
        </div>
      </Section>
    </>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
