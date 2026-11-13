import { expect, it } from "vitest";
import { PRICES } from "@/config/pricing";
import { calculateQuote } from "@/lib/quote";

it("only ECU and ECU + TCU packages have numeric prices", () => {
  expect(Object.entries(PRICES).filter(([, p]) => p.amount != null).map(([id]) => id)).toEqual(["stage1", "stage2", "ecuTcu"]);
  expect(calculateQuote(["tcu", "sound", "burbles", "diagnostics"]).total).toBe(0);
});
it("pops and bangs and burbles remain separately selectable", () => {
  expect(calculateQuote(["sound", "burbles"]).lines.map((line) => line.id)).toEqual(["sound", "burbles"]);
});