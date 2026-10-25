/**
 * INTERNAL business cost inputs — never import into client code or display publicly.
 * Remaining amount after file costs is NOT profit (labour, travel, tools, fees, tax, warranty).
 */
export const INTERNAL_COSTS = {
  ecuFile: 400,
  tcuFile: { min: 150, max: 200 },
};
