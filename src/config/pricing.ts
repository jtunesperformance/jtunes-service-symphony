/**
 * Central customer-facing pricing configuration (AUD).
 * PROPOSED prices — owner must confirm every price and GST treatment before publication.
 * Internal business costs (file costs) live server-side only in internal-costs.server.ts.
 */
export type PriceKind = "fixed" | "from" | "quote" | "contact";

export type ServiceId =
  | "stage1"
  | "stage2"
  | "stage3"
  | "tcu"
  | "ecuTcu"
  | "economy"
  | "sound"
  | "burbles"
  | "feature"
  | "diagnostics"
  | "programming"
  | "recovery"
  | "fleet"
  | "longTerm"
  | "custom";

export interface PriceEntry {
  label: string;
  kind: PriceKind;
  amount: number | null;
  includesStandardChecks: boolean;
  note?: string;
}

export const PRICES: Record<ServiceId, PriceEntry> = {
  stage1: { label: "Stage 1 ECU tune", kind: "fixed", amount: 799, includesStandardChecks: true },
  stage2: { label: "Stage 2 ECU tune", kind: "from", amount: 999, includesStandardChecks: true, note: "Hardware and extra work may require an individual quote." },
  stage3: { label: "Stage 3 / custom ECU build", kind: "quote", amount: null, includesStandardChecks: true },
  tcu: { label: "TCU / transmission calibration", kind: "quote", amount: null, includesStandardChecks: true },
  ecuTcu: { label: "Stage 1 ECU + TCU package", kind: "fixed", amount: 1199, includesStandardChecks: true },
  economy: { label: "Economy / drivability calibration", kind: "quote", amount: null, includesStandardChecks: true },
  sound: { label: "Pops & bangs", kind: "quote", amount: null, includesStandardChecks: false, note: "Vehicle-specific and subject to applicable law." },
  burbles: { label: "Burbles", kind: "quote", amount: null, includesStandardChecks: false, note: "Separate from pops & bangs; vehicle-specific and subject to applicable law." },
  feature: { label: "Specialist feature add-on (e.g. launch control)", kind: "quote", amount: null, includesStandardChecks: false, note: "Vehicle-specific." },
  diagnostics: { label: "Extensive diagnostic fault investigation", kind: "quote", amount: null, includesStandardChecks: false, note: "Separate from the standard checks included in tuning. Only quoted when genuinely needed." },
  programming: { label: "ECU programming / reflashing", kind: "quote", amount: null, includesStandardChecks: false },
  recovery: { label: "ECU recovery, cloning or replacement-module work", kind: "quote", amount: null, includesStandardChecks: false },
  fleet: { label: "Fleet / commercial work", kind: "quote", amount: null, includesStandardChecks: true },
  longTerm: { label: "Long-Term Tune Health Check", kind: "contact", amount: null, includesStandardChecks: false, note: "Contact us for package pricing." },
  custom: { label: "Custom request", kind: "quote", amount: null, includesStandardChecks: false },
};

/** Founding-client launch offer shown on JTunes' Instagram. Owner can switch off here. */
export const LAUNCH_OFFER = {
  active: false,
  appliesTo: "ecuTcu" as ServiceId,
  price: 799,
  slots: 5,
  label: "Founding 5 clients — Stage 1 ECU & TCU tune",
};

export const STANDARD_CHECKS = [
  "Compatibility and ECU/TCU identification",
  "Baseline diagnostic scan",
  "Review of existing fault codes",
  "Basic vehicle-health and programming-readiness assessment",
  "Original-file backup where supported",
  "Calibration installation",
  "Post-tune diagnostic scan",
  "Post-install verification where supported",
];

export function formatAUD(n: number) {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 }).format(n);
}

export function priceLabel(id: ServiceId): string {
  const p = PRICES[id];
  if (id === LAUNCH_OFFER.appliesTo && LAUNCH_OFFER.active) return `${formatAUD(LAUNCH_OFFER.price)} founding offer`;
  if (p.kind === "fixed" && p.amount != null) return formatAUD(p.amount);
  if (p.kind === "from" && p.amount != null) return `From ${formatAUD(p.amount)}`;
  if (p.kind === "contact") return "Contact us for package pricing";
  return "Quote required";
}
