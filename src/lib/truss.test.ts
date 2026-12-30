import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createSolver, top } from "./truss.ts";

const solver = createSolver();
const close = (got: number, want: number) => assert.ok(Math.abs(got - want) < 1e-9, `got ${got}, want ${want}`);
const force = (a: number, b: number, load: number) => {
  const member = solver.members.findIndex(([p, q]) => p === a && q === b);
  assert.notEqual(member, -1, `no member ${a}-${b}`);
  return solver.at(load).force[member];
};

test("has 16 joints and 29 members", () => {
  assert.equal(solver.nodes.length, 16);
  assert.equal(solver.members.length, 29);
});

test("load in the middle", () => {
  close(force(top(3), top(4), 4), -2);
  close(force(3, 4, 4), 1.5);
  close(force(0, top(1), 4), -Math.SQRT1_2);
  close(force(top(1), 2, 4), Math.SQRT1_2);
});

test("load at joint 3", () => {
  close(force(top(3), top(4), 3), -1.5);
  close(force(top(2), top(3), 3), -1.875);
});

test("load on either support leaves every member at zero", () => {
  for (const x of [0, 8]) for (const f of solver.at(x).force) close(f, 0);
});

test("every free joint is in equilibrium with the load between joints 2 and 3", () => {
  const f = solver.at(2.4).force;
  solver.nodes.forEach(([x, y], i) => {
    if (i === 0 || i === 8) return;
    let h = 0;
    let v = i === 2 ? -0.6 : i === 3 ? -0.4 : 0;
    solver.members.forEach(([a, b], k) => {
      if (a !== i && b !== i) return;
      const [ox, oy] = solver.nodes[a === i ? b : a];
      const L = Math.hypot(ox - x, oy - y);
      h += (f[k] * (ox - x)) / L;
      v += (f[k] * (oy - y)) / L;
    });
    close(h, 0);
    close(v, 0);
  });
});

test("gives exactly the prototype's results", () => {
  const source = readFileSync("portfolio-reference/prototype/truss.js", "utf8");
  const original = new Function(`${source}; return createSolver();`)() as typeof solver;
  assert.deepEqual(solver.members, original.members);
  for (let x = 0; x <= 8; x += 0.25) assert.deepEqual(solver.at(x), original.at(x));
});
