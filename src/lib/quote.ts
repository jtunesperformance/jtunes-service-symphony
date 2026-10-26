import { LAUNCH_OFFER, PRICES, type PriceKind, type ServiceId } from "@/config/pricing";

export interface QuoteLine {
  id: ServiceId;
  label: string;
  kind: PriceKind;
  amount: number | null;
  note?: string | undefined;
}

export interface QuoteResult {
  lines: QuoteLine[];
  total: number;
  totalIsFrom: boolean;
  needsAssessment: boolean;
  includesStandardChecks: boolean;
}

/**
 * Builds an indicative quote. Standard pre/post-tune checks are never charged.
 * Packages replace their component services so nothing is charged twice.
 * Optional extras are only included when explicitly selected.
 */
export function calculateQuote(
  selected: ServiceId[],
  opts: { compatibilityConfirmed?: boolean; launchOffer?: boolean } = {},
): QuoteResult {
  const set = new Set(selected);
  const launch = opts.launchOffer ?? LAUNCH_OFFER.active;

  // Package: Stage 1 + TCU => ECU + TCU package
  if (set.has("ecuTcu") || (set.has("stage1") && set.has("tcu"))) {
    set.delete("stage1");
    set.delete("tcu");
    set.add("ecuTcu");
  }
  // Higher stage supersedes lower ECU stages
  if (set.has("stage3")) {
    set.delete("stage2");
    set.delete("stage1");
  }
  if (set.has("stage2")) set.delete("stage1");
  if (set.has("ecuTcu") && (set.has("stage2") || set.has("stage3"))) {
    // ECU stage upgraded beyond package: keep the higher stage + standalone TCU
    set.delete("ecuTcu");
    set.add("tcu");
  }

  const order = Object.keys(PRICES) as ServiceId[];
  const lines: QuoteLine[] = order
    .filter((id) => set.has(id))
    .map((id) => {
      const p = PRICES[id];
      let amount = p.amount;
      let note = p.note;
      if (id === LAUNCH_OFFER.appliesTo && launch) {
        amount = LAUNCH_OFFER.price;
        note = `${LAUNCH_OFFER.label} — limited to ${LAUNCH_OFFER.slots} founding slots.`;
      }
      return { id, label: p.label, kind: p.kind, amount, note };
    });

  const total = lines.reduce((s, l) => s + (l.kind === "fixed" || l.kind === "from" ? (l.amount ?? 0) : 0), 0);
  return {
    lines,
    total,
    totalIsFrom: lines.some((l) => l.kind === "from"),
    needsAssessment: lines.some((l) => l.kind === "quote" || l.kind === "contact") || opts.compatibilityConfirmed === false,
    includesStandardChecks: lines.some((l) => PRICES[l.id].includesStandardChecks),
  };
}
