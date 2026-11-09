import { describe, expect, it } from "vitest";
import { calculateQuote } from "@/lib/quote";

describe("quote pricing rules", () => {
  it("Stage 1 ECU tune is $799 with no separate check fee", () => {
    const q = calculateQuote(["stage1"], { launchOffer: false });
    expect(q.total).toBe(799);
    expect(q.lines.map((l) => l.id)).toEqual(["stage1"]);
    expect(q.includesStandardChecks).toBe(true);
  });

  it("Stage 1 + TCU becomes the $1,199 package, not $1,398", () => {
    const q = calculateQuote(["stage1", "tcu"], { launchOffer: false });
    expect(q.total).toBe(1199);
    expect(q.lines.map((l) => l.id)).toEqual(["ecuTcu"]);
  });

  it("founding offer prices the ECU + TCU package at $799", () => {
    expect(calculateQuote(["ecuTcu"], { launchOffer: true }).total).toBe(799);
  });

  it("Long-Term Health Check adds no invented amount", () => {
    const q = calculateQuote(["stage1", "longTerm"], { launchOffer: false });
    expect(q.total).toBe(799);
    expect(q.needsAssessment).toBe(true);
  });

  it("Stage 3 requires assessment and adds nothing to the total", () => {
    const q = calculateQuote(["stage3"]);
    expect(q.total).toBe(0);
    expect(q.needsAssessment).toBe(true);
  });

  it("extensive diagnostics are only charged when selected", () => {
    expect(calculateQuote(["stage2"]).lines.some((l) => l.id === "diagnostics")).toBe(false);
    expect(calculateQuote(["stage2", "diagnostics"]).total).toBe(999);
    expect(calculateQuote(["stage2", "diagnostics"]).needsAssessment).toBe(true);
  });
});
