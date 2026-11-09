import type { ServiceId } from "@/config/pricing";
import { BUNDLE_ITEMS, EMISSIONS_ITEMS, SERVICE_EXPANSIONS } from "./service-reference";

export type Compatibility = "confirmed" | "conditional" | "manual" | "not-offered";

export const COMPATIBILITY_LABEL: Record<Compatibility, string> = {
  confirmed: "Confirmed supported",
  conditional: "Conditional support",
  manual: "Manual assessment required",
  "not-offered": "Not currently offered",
};

export interface ServiceItem {
  name: string;
  description: string;
  priceId?: ServiceId;
  compatibility: Compatibility;
  vehicleTypes?: string;
  prerequisites?: string;
  included?: string[];
  exclusions?: string[];
  combinable?: boolean;
  legal?: string;
  assessmentOnly?: boolean;
}

export interface ServiceCategory {
  slug: string;
  path: string;
  code: string;
  title: string;
  short: string;
  intro: string;
  items: ServiceItem[];
  faqs: { q: string; a: string }[];
  notice?: string;
  sources?: boolean;
}

const CONDITIONAL_NOTE =
  "Availability depends on the exact vehicle, ECU/TCU hardware, software version, unlock requirements and file availability. Every request is checked before work is booked.";

const BASE_CATEGORIES: ServiceCategory[] = [
  {
    slug: "ecu",
    path: "/ecu-tuning",
    code: "01",
    title: "ECU Performance Tuning",
    short: "Stage 1, 2 and 3 calibrations for supported petrol and diesel engines.",
    intro:
      "Engine calibration installed on-site using AutoTuner programming equipment. What each stage delivers depends on your specific vehicle, hardware, ECU and calibration — we never promise a fixed power figure without evidence for your exact application.",
    notice: CONDITIONAL_NOTE,
    items: [
      { name: "Stage 1 ECU tune", priceId: "stage1", compatibility: "conditional", description: "Software-only calibration for a standard or lightly modified vehicle.", prerequisites: "Healthy vehicle, no unresolved faults, supported ECU.", included: ["Standard pre-tune checks", "Original-file backup where supported", "Calibration install", "Standard post-tune verification"], combinable: true },
      { name: "Stage 2 ECU tune", priceId: "stage2", compatibility: "conditional", description: "Calibration for vehicles with defined supporting hardware such as intake, exhaust or intercooler upgrades.", prerequisites: "Required hardware must be fitted and confirmed before booking.", combinable: true },
      { name: "Stage 3 / custom build", priceId: "stage3", compatibility: "manual", description: "Calibration for significant hardware changes — turbocharger, fuelling and supporting upgrades. Not a software-only gain.", prerequisites: "Full build sheet and assessment.", combinable: true },
      { name: "Supported petrol & diesel tuning", compatibility: "conditional", description: "Turbocharged, supercharged and naturally aspirated applications where a supported calibration exists." },
      { name: "Custom calibration requests", priceId: "custom", compatibility: "manual", description: "Specific requests reviewed individually for suitability." },
      { name: "Factory software restoration", compatibility: "conditional", description: "Return to the original file where a backup is available and supported." },
      { name: "Calibration updates & revisions", compatibility: "conditional", description: "Revisions to an existing JTunes calibration." },
    ],
    faqs: [
      { q: "How much power will I gain?", a: "It depends on your exact engine, ECU, hardware and fuel. Where we hold a verified estimate for your application we will show it; otherwise we will tell you honestly that we don't." },
      { q: "Should I tell my insurer about tuning?", a: "Yes. Tell your insurer about modifications and check the applicable vehicle requirements before proceeding." },
      { q: "Are the pre- and post-tune checks extra?", a: "No. Standard pre-tune and immediate post-tune checks are included in the tuning price." },
    ],
  },
  {
    slug: "tcu",
    path: "/tcu-tuning",
    code: "02",
    title: "TCU & Transmission Tuning",
    short: "DSG, ZF and automatic calibration for supported transmissions.",
    intro: "Transmission calibration to suit a tuned engine or improve shift behaviour — available for supported DSG, dual-clutch, ZF and automatic applications.",
    notice: CONDITIONAL_NOTE,
    items: [
      { name: "DSG calibration", priceId: "tcu", compatibility: "conditional", description: "Shift points, torque limits and response for supported DSG units." },
      { name: "Automatic transmission calibration", priceId: "tcu", compatibility: "conditional", description: "Supported torque-converter automatics." },
      { name: "ZF & dual-clutch applications", priceId: "tcu", compatibility: "conditional", description: "Supported ZF 8-speed and dual-clutch units." },
      { name: "Gearshift & torque-management optimisation", compatibility: "conditional", description: "Adjusted to match engine calibration where supported." },
      { name: "Stage 1 ECU + TCU package", priceId: "ecuTcu", compatibility: "conditional", description: "Engine and transmission calibrated together, with one set of standard checks — never charged twice." },
      { name: "Transmission software updates & revisions", compatibility: "conditional", description: "Revisions to a supported TCU calibration." },
    ],
    faqs: [{ q: "Do I need a TCU tune with my ECU tune?", a: "Not always. Some transmissions limit torque from a tuned engine; we'll advise during the compatibility check." }],
  },
  {
    slug: "economy",
    path: "/economy-drivability",
    code: "03",
    title: "Economy & Drivability",
    short: "Smoother response, towing manners and efficiency-focused calibration.",
    intro: "Calibration focused on throttle response, low-down drivability and efficiency rather than peak power. Results vary with vehicle, load and driving style; we do not promise a specific fuel saving.",
    notice: CONDITIONAL_NOTE,
    items: [
      { name: "Economy / drivability calibration", priceId: "economy", compatibility: "conditional", description: "Offered only where the relevant calibration is supported." },
      { name: "Towing-focused calibration", compatibility: "conditional", description: "For supported utes and 4WDs used for towing." },
    ],
    faqs: [{ q: "How much fuel will I save?", a: "We don't quote a figure. Savings depend on the vehicle, load and how it's driven." }],
  },
  {
    slug: "sound",
    path: "/sound-features",
    code: "04",
    title: "Sound & Supported Driving Features",
    short: "Vehicle-specific options such as overrun burble and launch control.",
    intro: "Every feature here is conditional on vehicle compatibility, hardware, ECU support and applicable law. Not every feature is available for every vehicle.",
    notice: "Features are offered only where lawful for your intended use and supported by your exact ECU.",
    items: [
      { name: "Pops & bangs", priceId: "sound", compatibility: "conditional", description: "A separately selected overrun sound calibration for suitable petrol engines, subject to hardware, noise and emissions checks.", legal: "Excessive noise can breach NSW road rules." },
      { name: "Burbles", priceId: "burbles", compatibility: "conditional", description: "A separate overrun crackle or burble request, assessed for your preferred character and exact vehicle. Not automatically included with pops & bangs.", legal: "Noise, emissions and exhaust-temperature suitability must be assessed." },
      { name: "Launch control", priceId: "feature", compatibility: "conditional", description: "Where supported by the ECU." },
      { name: "Flat-foot shifting", priceId: "feature", compatibility: "conditional", description: "Supported manual applications only." },
      { name: "Rev limiter options", priceId: "feature", compatibility: "conditional", description: "Within safe engine limits." },
      { name: "Start-stop adjustments", priceId: "feature", compatibility: "conditional", description: "Where supported." },
    ],
    faqs: [{ q: "Is a burble map legal?", a: "It depends on how it's set up and used. We'll only offer it where it can be provided safely and lawfully." }],
  },
  {
    slug: "programming",
    path: "/ecu-programming",
    code: "05",
    title: "ECU Programming & Specialist Services",
    short: "Reading, writing, bench and boot-mode programming, recovery and cloning.",
    intro: "Programming means reading and writing software to an ECU/TCU. That is different from editing or creating a calibration file — we'll be clear which one your job needs.",
    notice: CONDITIONAL_NOTE,
    items: [
      { name: "ECU reading & writing", priceId: "programming", compatibility: "conditional", description: "OBD, bench and boot-mode methods where supported." },
      { name: "Reflashing & software identification", priceId: "programming", compatibility: "conditional", description: "Identify hardware and software versions." },
      { name: "ECU access & unlock services", compatibility: "manual", description: "Supported unlock procedures only." },
      { name: "Recovery & restoration", priceId: "recovery", compatibility: "manual", description: "Recovery of a failed write where possible." },
      { name: "Cloning & replacement-module programming", priceId: "recovery", compatibility: "manual", description: "Supported module replacement." },
      { name: "Original file backup & restoration", compatibility: "conditional", description: "Where supported." },
      { name: "Programming fault investigation", priceId: "diagnostics", compatibility: "manual", description: "Diagnose communication or write failures." },
    ],
    faqs: [{ q: "Can you recover a bricked ECU?", a: "Sometimes. It requires assessment and a quote before any work." }],
  },
  {
    slug: "diagnostics",
    path: "/diagnostics",
    code: "06",
    title: "Diagnostics & Vehicle Health",
    short: "Included pre/post-tune checks, plus deeper investigation when needed.",
    intro: "Standard pre-tune and immediate post-tune checks are included in applicable tuning prices. Extensive investigation is a separate service, only proposed — and only charged — after we explain the concern and you approve it.",
    notice: "Clearing a fault code does not repair the cause. A diagnostic scan cannot identify every mechanical issue, and we do not offer a complete mechanical inspection.",
    items: [
      { name: "Pre-tune scan & health assessment", compatibility: "confirmed", description: "Included with applicable tuning — never a separate fee." },
      { name: "Post-tune scan & verification", compatibility: "confirmed", description: "Included with applicable tuning — never a separate fee." },
      { name: "Extensive fault investigation", priceId: "diagnostics", compatibility: "confirmed", description: "Diagnostic trouble-code investigation, live data and datalog analysis where supported. Repairs and parts not included." },
      { name: "ECU/TCU identification & readiness checks", compatibility: "confirmed", description: "Battery and voltage readiness included." },
      { name: "Long-Term Tune Health Check", priceId: "longTerm", compatibility: "confirmed", description: "Optional follow-up after an agreed driving period. Not continuous monitoring, unlimited diagnostics or a guarantee against future problems. Package details are being finalised." },
    ],
    faqs: [{ q: "What happens if the pre-tune scan finds a fault?", a: "We explain it, propose any extra investigation with a price, and only proceed with your approval." }],
  },
  {
    slug: "diesel",
    path: "/diesel-commercial",
    code: "07",
    title: "Diesel, Utes, 4WDs & Commercial",
    short: "Performance, towing, economy and fleet work for compatible diesels.",
    intro: "Calibration, programming and diagnostics for compatible diesel cars, utes, 4WDs, vans, light commercials and heavy trucks — only where compatibility has been verified.",
    notice: "We do not offer DPF, EGR, SCR or AdBlue deletes or any emissions defeat for road vehicles. Specialist off-road requests are reviewed for legal suitability before acceptance.",
    items: [
      { name: "Diesel performance & towing calibration", priceId: "stage1", compatibility: "conditional", description: "Utes and 4WDs such as HiLux, Ranger, D-Max and similar where supported." },
      { name: "Transmission calibration", priceId: "tcu", compatibility: "conditional", description: "Supported automatic gearboxes." },
      { name: "Fleet / commercial tuning", priceId: "fleet", compatibility: "manual", description: "Vans, light commercials and heavy trucks — custom quote." },
    ],
    faqs: [{ q: "Do you do DPF or EGR deletes?", a: "No. We don't offer emissions-control removal for road vehicles." }],
  },
];

export const CATEGORIES: ServiceCategory[] = [
  ...BASE_CATEGORIES.map((category) => ({
    ...category,
    sources: true,
    items: [...category.items, ...(SERVICE_EXPANSIONS[category.slug] ?? []).map((item) => ({ ...item, assessmentOnly: !item.priceId }))],
  })),
  {
    slug: "bundles", path: "/tuning-bundles", code: "08", title: "Tuning Bundles",
    short: "ECU + TCU packages and individually assessed petrol or diesel combinations.",
    intro: "Plan the engine, transmission and any supported extras together. We check every component against your vehicle, intended use and legal requirements before confirming a package.",
    notice: "A supplier bundle is not proof of vehicle compatibility or road legality. Required emissions controls must remain functional on road vehicles.",
    items: [{ name: "Stage 1 ECU + TCU package", priceId: "ecuTcu", compatibility: "conditional", description: "Coordinated engine and transmission calibration, with included standard pre- and post-tune checks and no double-charging." }, ...BUNDLE_ITEMS.map((item) => ({ ...item, assessmentOnly: true }))],
    faqs: [{ q: "Can I choose the exact supplier bundle?", a: "We assess the requested combination before accepting it. DECAT, DPF, EGR and AdBlue defeat combinations are not offered for road vehicles. Supported alternatives receive an individual quote." }], sources: true,
  },
  {
    slug: "emissions", path: "/emissions-specialist", code: "09", title: "Emissions & Specialist Assessment",
    short: "DPF, EGR, AdBlue, GPF, catalyst and secondary-air request assessment.",
    intro: "Understand the systems behind your request before choosing work. We review fault information, vehicle configuration and intended use; code suppression or emissions deletion is not a substitute for repair.",
    notice: "We do not remove or disable required emissions controls for road vehicles. An off-road or competition label is not automatic permission: specialist requests require a legal suitability review before acceptance.",
    items: EMISSIONS_ITEMS.map((item) => ({ ...item, assessmentOnly: true, legal: "Required emissions equipment must remain fitted and functional for road use." })),
    faqs: [{ q: "Does 'solution' mean deletion?", a: "Not necessarily. We first establish the fault and lawful scope. Supplier menu names do not establish road legality, and removing equipment or hiding warnings does not repair the cause." }, { q: "Can you guarantee my modified vehicle is road legal?", a: "No. Requirements depend on the exact vehicle and modification. A qualified vehicle certifier may be needed. Check NSW EPA and Transport for NSW requirements before proceeding." }], sources: true,
  },
];

export const categoryBySlug = (slug: string): ServiceCategory => {
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) throw new Error(`Unknown service category: ${slug}`);
  return category;
};
