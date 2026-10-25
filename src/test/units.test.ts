import { describe, expect, it } from "vitest";
import { kwToHp, kwToPs } from "@/data/vehicles";

describe("power unit conversions", () => {
  it("converts kW to metric PS and mechanical hp separately", () => {
    expect(kwToPs(100)).toBe(136);
    expect(kwToHp(100)).toBe(134);
  });
});
