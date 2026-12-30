import assert from "node:assert/strict";
import { test } from "node:test";
import { planPhases } from "../content.ts";
import { fitPlan } from "./plan.ts";

test("day ranges are continuous and add up for every length", () => {
  for (let total = 30; total <= 360; total++) {
    const phases = fitPlan(planPhases, total);
    assert.equal(phases.reduce((sum, p) => sum + p.days, 0), total);
    assert.equal(phases[0].start, 1);
    assert.equal(phases.at(-1)!.end, total);
    phases.slice(1).forEach((p, i) => assert.equal(p.start, phases[i].end + 1));
    phases.forEach((p) => assert.ok(Math.abs(p.days - p.share * total) <= 1));
  }
});
