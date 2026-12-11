// What the Calculator form looks like before the shooter has touched anything,
// in the unit system they're using. "Distance out to" and "Table every" are
// chart preferences, so a metric shooter's example is "500 m, every 100 m",
// the same number as in yards (see the unit-switch effect in Calculator.jsx),
// which is 546.81 and 109.36 in the canonical yards the form stores. Comparing
// against the plain yard defaults made a bare Imperial -> Metric switch look
// like an edit: "Start over" appeared and the form got remembered with
// nothing typed. Rounded to 2 decimals the way that effect rounds.
import { toCanonical } from "./units.js";

const KEEP_NUMBER = ["maxRangeYd", "tableStepYd"];

/** `defaults` merged under the saved rig, with the chart-preference fields in `system`'s terms. */
export function startingFormFor(defaults, rig, system) {
  const form = { ...defaults, ...rig };
  for (const k of KEEP_NUMBER) {
    const n = Number(form[k]);
    if (Number.isFinite(n)) form[k] = String(Math.round(toCanonical(n, "distance", system) * 100) / 100);
  }
  return form;
}
