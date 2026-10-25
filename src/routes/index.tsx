import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Cpu, MapPin, ShieldCheck, Stethoscope } from "lucide-react";
import hero from "@/assets/hero-garage.jpg";
import poster from "@/assets/audi-poster.png.asset.json";
import { CATEGORIES } from "@/data/services";
import { formatAUD, LAUNCH_OFFER, PRICES, STANDARD_CHECKS } from "@/config/pricing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ECU Tuning Western Sydney | Mobile Stage 1 from $799 — JTunes" },
      { name: "description", content: "JTunes brings mobile ECU & TCU tuning, programming and diagnostics to your driveway across Western Sydney. Pre- and post-tune checks included." },
      { property: "og:title", content: "JTunes — Mobile ECU & TCU Tuning, Western Sydney" },
      { property: "og:description", content: "Mobile tuning with verified compatibility, transparent quotes and included pre/post-tune checks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const PILLARS = [
  { icon: Cpu, title: "ECU & TCU tuning", text: "For compatible vehicles, using professional AutoTuner equipment. Subject to ECU/TCU compatibility and file availability." },
  { icon: Stethoscope, title: "Checks included", text: "Pre-tune health scan and post-tune verification are part of the tuning price — never an extra line on your quote." },
  { icon: ShieldCheck, title: "30-day workmanship warranty", text: "Clear written terms covering our workmanship. Read exactly what's covered." },
  { icon: MapPin, title: "We come to you", text: "Mobile service throughout Western Sydney. Tell us your suburb and we'll confirm availability." },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <img src={hero} alt="Performance sedan in a dark workshop with a tuning laptop" className="absolute inset-0 h-full w-full object-cover object-right" width={1920} height={1088} />
        <div className="hero-fade absolute inset-0" />
        <div className="fade-up absolute inset-x-0 bottom-0 h-32" />
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 md:px-8 md:pb-36 md:pt-32">
          <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-primary" />Mobile ECU & TCU tuning — Western Sydney</p>
          <h1 className="mt-6 max-w-3xl text-5xl font-black uppercase leading-[0.9] md:text-7xl">
            More power.<br />Better response.<br /><span className="text-primary">Checked properly.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Professional tuning at your driveway, with compatibility verified before we start and standard pre- and post-tune checks included in the price.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/quote" className="inline-flex items-center gap-2 bg-primary px-6 py-3.5 font-semibold text-primary-foreground hover:opacity-90">Get an instant quote <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/compatibility" className="border border-border bg-background/40 px-6 py-3.5 backdrop-blur hover:bg-accent">Check my vehicle</Link>
          </div>
          <dl className="mt-16 grid max-w-2xl grid-cols-3 border-t border-border pt-6 font-mono">
            <div><dt className="eyebrow">Stage 1 ECU</dt><dd className="mt-1 text-2xl text-foreground">{formatAUD(PRICES.stage1.amount!)}</dd></div>
            <div><dt className="eyebrow">Warranty</dt><dd className="mt-1 text-2xl text-foreground">30 days</dd></div>
            <div><dt className="eyebrow">Checks</dt><dd className="mt-1 text-2xl text-foreground">Included</dd></div>
          </dl>
        </div>
      </section>

      {/* Launch offer */}
      {LAUNCH_OFFER.active && (
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-[1.1fr_1fr] md:px-8">
            <div>
              <p className="eyebrow text-primary">Introductory price · limited launch offer</p>
              <h2 className="mt-4 text-4xl font-black uppercase leading-none md:text-5xl">Founding {LAUNCH_OFFER.slots} clients</h2>
              <p className="mt-4 text-xl">Stage 1 ECU & TCU tune — now only <span className="font-mono text-primary">{formatAUD(LAUNCH_OFFER.price)}</span></p>
              <p className="mt-3 text-muted-foreground">Only {LAUNCH_OFFER.slots} founding slots. When they're gone, they're gone. Subject to ECU/TCU compatibility and file availability for your vehicle.</p>
              <Link to="/quote" search={{ service: "ecuTcu" }} className="mt-8 inline-flex items-center gap-2 bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Claim a founding slot <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <img src={poster.url} alt="JTunes founding clients offer poster featuring an Audi RS6" className="w-full border border-border" loading="lazy" width={1254} height={1254} />
          </div>
        </section>
      )}

      {/* Pillars */}
      <section className="border-b border-border bg-graphite">
        <div className="mx-auto grid max-w-7xl divide-y divide-border px-4 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-8">
          {PILLARS.map((p) => (
            <div key={p.title} className="py-10 md:px-6 first:md:pl-0">
              <p.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-lg font-bold uppercase">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services index */}
      <section className="mx-auto max-w-7xl px-4 py-20 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="eyebrow">Service catalogue</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none">What we do</h2>
            <p className="mt-4 text-muted-foreground">Every service is matched to your exact vehicle. If we can't verify compatibility, we'll tell you — and assess it manually rather than guess.</p>
          </div>
          <ol className="border-t border-border">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link to={c.path} className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b border-border py-6 transition-colors hover:bg-card">
                  <span className="font-mono text-sm text-primary">{c.code}</span>
                  <span>
                    <span className="block text-xl font-bold uppercase">{c.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{c.short}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Included checks */}
      <section className="grid-lines border-y border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-2 md:px-8">
          <div>
            <p className="eyebrow">Transparent pricing</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none">Checks are part of the tune. Not an add-on.</h2>
            <p className="mt-4 text-muted-foreground">If our checks find something that needs deeper investigation, we explain it, quote it and only proceed with your approval.</p>
          </div>
          <ul className="space-y-3 self-end">
            {STANDARD_CHECKS.map((c) => <li key={c} className="red-tick border-b border-border pb-3">{c}</li>)}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 text-center md:px-8">
        <h2 className="text-4xl font-black uppercase md:text-5xl">Performance is a journey.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Tell us about your vehicle and get an indicative price in under two minutes.</p>
        <Link to="/quote" className="mt-8 inline-flex items-center gap-2 bg-primary px-8 py-4 font-semibold text-primary-foreground hover:opacity-90">Start my quote <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </>
  );
}
