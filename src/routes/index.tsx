import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Cpu,
  MapPin,
  ShieldCheck,
  Stethoscope,
  Gauge,
  Volume2,
  Wrench,
  Layers,
  Leaf,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/performance-driveway.jpg";
import detail from "@/assets/calibration-detail.jpg";
import { CATEGORIES } from "@/data/services";
import { priceLabel, STANDARD_CHECKS } from "@/config/pricing";
import { ReviewsSection } from "@/components/site/ReviewsSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ECU Tuning Western Sydney | Mobile Stage 1 from $799 — JTunes" },
      {
        name: "description",
        content:
          "JTunes brings mobile ECU & TCU tuning, programming and diagnostics to your driveway across Western Sydney. Pre- and post-tune checks included.",
      },
      { property: "og:title", content: "JTunes — Mobile ECU & TCU Tuning, Western Sydney" },
      {
        property: "og:description",
        content:
          "Mobile tuning with verified compatibility, transparent quotes and included pre/post-tune checks.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const PILLARS = [
  {
    icon: Cpu,
    title: "ECU & TCU tuning",
    text: "For compatible vehicles, using professional AutoTuner equipment. Subject to ECU/TCU compatibility and file availability.",
  },
  {
    icon: Stethoscope,
    title: "Checks included",
    text: "Pre-tune health scan and post-tune verification are part of the tuning price — never an extra line on your quote.",
  },
  {
    icon: ShieldCheck,
    title: "Compatibility first",
    text: "Your exact vehicle, ECU and software are assessed before work is booked.",
  },
  {
    icon: MapPin,
    title: "We come to you",
    text: "Mobile service throughout Western Sydney. Tell us your suburb and we'll confirm availability.",
  },
];

const SERVICE_ICONS = {
  ecu: Cpu,
  tcu: Gauge,
  economy: Leaf,
  sound: Volume2,
  programming: Wrench,
  diagnostics: Stethoscope,
  diesel: Truck,
  bundles: Layers,
  emissions: ShieldCheck,
};

function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={hero}
          alt="Silver performance hatchback on a modern driveway"
          className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
          width={1920}
          height={1088}
          fetchPriority="high"
        />
        <div className="editorial-fade absolute inset-0" />
        <div className="fade-up absolute inset-x-0 bottom-0 h-24" />
        <div className="reveal-in relative mx-auto max-w-7xl px-5 pb-10 pt-12 md:px-8 md:pb-12 md:pt-16">
          <p className="eyebrow flex items-center gap-3 text-foreground/80">
            <span className="h-px w-8 bg-primary" />
            Western Sydney · Mobile tuning
          </p>
          <h1 className="mt-6 text-6xl font-black uppercase leading-none md:text-8xl">
            J<span className="text-primary">Tunes</span>
          </h1>
          <p className="mt-4 max-w-lg text-3xl font-bold uppercase leading-tight md:text-4xl">
            Mobile ECU &amp;
            <br />
            TCU tuning.
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-foreground/80 md:text-base">
            Your car. Your driveway. Vehicle-specific calibration, with compatibility verified and
            pre- and post-tune checks included.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-sm font-bold">
              <Link to="/quote">
                Get a quote <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-sm bg-background/50 backdrop-blur"
            >
              <Link to="/vehicle-guide">
                Find your tune <ArrowRight />
              </Link>
            </Button>
          </div>
          <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-foreground/20 pt-5">
            <div>
              <dt className="eyebrow">Stage 1 ECU</dt>
              <dd className="mt-2 font-mono text-xl">{priceLabel("stage1")}</dd>
            </div>
            <div>
              <dt className="eyebrow">At your door</dt>
              <dd className="mt-2 text-lg font-semibold">Mobile</dd>
            </div>
            <div>
              <dt className="eyebrow">Health checks</dt>
              <dd className="mt-2 text-lg font-semibold">Included</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-b border-border bg-graphite">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 px-5 md:grid-cols-4 md:divide-x md:divide-border md:px-8">
          {PILLARS.map((p) => (
            <div key={p.title} className="py-7 md:px-6 first:md:pl-0">
              <p.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-3 text-sm font-bold uppercase">{p.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        <div className="relative overflow-hidden">
          <img
            src={detail}
            alt="Illustrative vehicle diagnostic connection and calibration laptop"
            loading="lazy"
            width={1200}
            height={912}
            className="aspect-[4/3] w-full object-cover"
          />
          <span className="absolute bottom-4 left-4 bg-background/90 px-3 py-2 font-mono text-[10px] text-muted-foreground">
            MOBILE TUNING / WESTERN SYDNEY
          </span>
        </div>
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-primary" />
            The JTunes approach
          </p>
          <h2 className="mt-5 text-3xl font-black uppercase leading-tight md:text-4xl">
            Precision work.
            <br />
            <span className="text-muted-foreground">Personal service.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Mobile ECU and transmission tuning, programming and diagnostics. We match the work to
            your exact vehicle, with compatibility checked before booking.
          </p>
          <div className="mt-6 flex gap-4 border-y border-border py-5">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <div>
              <h3 className="font-semibold">Western Sydney. At your driveway.</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Tell us your suburb and we’ll confirm mobile availability.
              </p>
            </div>
          </div>
          <Button asChild variant="link" className="mt-4 px-0">
            <Link to="/about">
              Meet JTunes <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>

      {/* Services index */}
      <section id="services" className="scroll-mt-20 border-y border-border bg-graphite">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Service catalogue</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none">Our services</h2>
            <p className="mt-4 text-muted-foreground">
              Petrol and diesel tuning, TCU / DSG calibration, sound options, ECU recovery and
              specialist assessment. Every request is checked against your exact vehicle and
              intended use.
            </p>
          </div>
          <ol className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c) => {
              const Icon = SERVICE_ICONS[c.slug as keyof typeof SERVICE_ICONS] ?? Cpu;
              return (
                <li
                  key={c.slug}
                  className="group relative flex flex-col bg-graphite p-6 transition-colors duration-200 hover:bg-surface-raised md:p-8"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-7 w-7 text-primary transition-transform duration-200 group-hover:-translate-y-1" />
                    <span className="font-mono text-xs text-muted-foreground">{c.code}</span>
                  </div>
                  <h3 className="mt-6 text-lg font-bold uppercase leading-snug">{c.title}</h3>
                  <p className="mb-6 mt-3 text-sm text-muted-foreground">{c.short}</p>
                  <Button asChild variant="link" className="mt-auto justify-start px-0">
                    <Link to={c.path}>
                      Explore service{" "}
                      <ArrowRight className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Included checks */}
      <section className="grid-lines border-y border-border">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-2 md:px-8">
          <div>
            <p className="eyebrow">Transparent pricing</p>
            <h2 className="mt-4 text-4xl font-black uppercase leading-none">
              Checks are part of the tune. Not an add-on.
            </h2>
            <p className="mt-4 text-muted-foreground">
              If our checks find something that needs deeper investigation, we explain it, quote it
              and only proceed with your approval.
            </p>
          </div>
          <ul className="space-y-3 self-end">
            {STANDARD_CHECKS.map((c) => (
              <li key={c} className="red-tick border-b border-border pb-3">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
        <p className="eyebrow">Learn about tuning</p>
        <h2 className="mt-4 text-3xl font-black uppercase md:text-4xl">
          Know what goes into your tune.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Stage 1, 2 and 3. Engine and transmission calibration. Sound, driving features and
          specialist work — explained before you choose.
        </p>
        <Button asChild variant="link" className="mt-5 px-0">
          <Link to="/learn">
            Explore the learning guide <ArrowRight />
          </Link>
        </Button>
      </section>
      <ReviewsSection />
      <section className="mx-auto max-w-7xl px-4 py-20 text-center md:px-8">
        <h2 className="text-4xl font-black uppercase md:text-5xl">Performance is a journey.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell us what you drive and what you’re after. One simple enquiry, tailored to your car.
        </p>
        <Button asChild size="lg" className="mt-8 h-12 rounded-sm font-bold uppercase">
          <Link to="/quote">
            Start my quote <ArrowRight />
          </Link>
        </Button>
      </section>
    </>
  );
}
