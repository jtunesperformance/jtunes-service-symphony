import { describe, expect, it } from "vitest";
import { CATEGORIES, categoryBySlug } from "@/data/services";
import { calculateQuote } from "@/lib/quote";

describe("specialist catalogue rules", () => {
  it("does not assign supplier screenshot amounts to specialist requests", () => {
    const items = CATEGORIES.flatMap((category) => category.items).filter((item) => item.assessmentOnly);
    expect(items.length).toBeGreaterThan(20);
    expect(items.every((item) => item.priceId === undefined)).toBe(true);
    const quote = calculateQuote(["custom"]);
    expect(quote.total).toBe(0);
    expect(quote.needsAssessment).toBe(true);
  });

  it("requires assessment for every emissions request rather than confirmed availability", () => {
    const items = categoryBySlug("emissions").items;
    expect(items).toHaveLength(6);
    expect(items.every((item) => item.compatibility === "manual" && item.assessmentOnly)).toBe(true);
  });
});