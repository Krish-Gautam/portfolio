import assert from "node:assert/strict";
import { test } from "node:test";
import { projects, projectsUsing, questions, stack } from "../content.ts";
import { search } from "./search.ts";

const items = [
  ...stack.groups.flatMap((g) => g.items).map((title) => ({ title })),
  ...questions.map(({ q, a }) => ({ title: q, text: a })),
  ...projects.map(({ name, body }) => ({ title: name, text: body.join(" ") })),
];
const top = (query: string) => search(items, query)[0]?.title;

test("finds skills, including ones with symbols", () => {
  assert.equal(top("c++"), "C++");
  assert.equal(top("c"), "C");
  assert.equal(top("next.js"), "Next.js");
  assert.equal(top("type"), "TypeScript");
});

test("puts an exact title first", () => {
  assert.equal(top("vector"), "Vector");
  assert.equal(top("Innovation Cell"), "Innovation Cell");
});

test("finds answers from loosely worded questions", () => {
  assert.equal(top("how does vector save money on ai?"), "How does Vector save on AI calls?");
  assert.equal(top("internship"), "What are you looking for?");
  assert.equal(top("what did you do on icell"), "What did you do on the iCell website?");
});

test("returns everything for an empty query and nothing for a miss", () => {
  assert.equal(search(items, "  ").length, items.length);
  assert.equal(search(items, "zebra").length, 0);
});

test("links skills to the projects that use them", () => {
  assert.deepEqual(projectsUsing("MongoDB").map((p) => p.id), ["biscript", "icell"]);
  assert.deepEqual(projectsUsing("Vector search").map((p) => p.id), ["vector"]);
  assert.deepEqual(projectsUsing("C"), []);
  // The projects section no longer shows tech, so every item has to be in the stack section.
  const shown = stack.groups.flatMap((g) => g.items);
  for (const item of projects.flatMap((p) => p.tech)) assert.ok(shown.includes(item), item);
});
