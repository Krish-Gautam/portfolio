import assert from "node:assert/strict";
import { test } from "node:test";
import { trace } from "./trace.ts";

test("corners are rounded, and shrink to fit short segments", () => {
  assert.equal(trace([[0, 0], [20, 0], [20, 20]]), "M0,0L14,0Q20,0 20,6L20,20");
  assert.equal(trace([[0, 0], [4, 0], [4, 20]]), "M0,0L2,0Q4,0 4,2L4,20");
});

test("a repeated point adds no corner and no NaN", () => {
  assert.equal(trace([[0, 0], [0, 10], [0, 10], [0, 20]]), "M0,0L0,20");
});
