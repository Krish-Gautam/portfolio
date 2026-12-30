import assert from "node:assert/strict";
import { test } from "node:test";
import { clockText, momentAt, type Stop } from "./palette.ts";

const stops: Stop[] = [
  { time: "gold", hour: 17, y: 0 },
  { time: "dusk", hour: 19, y: 1000 },
];

test("clock reads like PLAN.md at each section", () => {
  const hours = [6.5, 9, 12, 14, 16, 17.2, 18.8, 21.5, 23.6, 29.6];
  assert.deepEqual(hours.map(clockText), [
    "6:30 am", "9:00 am", "12:00 pm", "2:00 pm", "4:00 pm", "5:10 pm", "6:45 pm", "9:30 pm", "11:35 pm", "5:35 am",
  ]);
  assert.equal(clockText(24), "12:00 am");
});

test("a section keeps its own colours until the gap", () => {
  assert.equal(momentAt(stops, 0).colours[0], "rgb(255,180,46)");
  assert.equal(momentAt(stops, 320).colours[0], "rgb(255,180,46)");
  assert.equal(momentAt(stops, 680).colours[0], "rgb(74,35,128)");
  assert.equal(momentAt(stops, 499).lightText, false);
  assert.equal(momentAt(stops, 501).lightText, true);
});

test("scrolling past either end holds the first or last moment", () => {
  assert.equal(momentAt(stops, -50).hour, 17);
  assert.equal(momentAt(stops, 5000).hour, 19);
});
