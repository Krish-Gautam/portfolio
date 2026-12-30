// Pratt truss, solved with the direct stiffness method.
// Units: panel width = 1, EA = 1, load = 1. Tension is positive.
export const PANELS = 8;
const HEIGHT = 1;

type Pair = [number, number];
type Truss = { nodes: Pair[]; members: Pair[] };
type Response = { u: number[]; force: number[] };

/** Id of the top joint above deck joint `i` (1 to 7). */
export const top = (i: number) => PANELS + i;

function buildTruss(): Truss {
  const nodes: Pair[] = [];
  for (let i = 0; i <= PANELS; i++) nodes.push([i, 0]); // deck: ids 0..8
  for (let i = 1; i < PANELS; i++) nodes.push([i, HEIGHT]); // top: ids 9..15
  const mid = PANELS / 2;
  const members: Pair[] = [];
  for (let i = 0; i < PANELS; i++) members.push([i, i + 1]); // deck chord
  for (let i = 1; i < PANELS - 1; i++) members.push([top(i), top(i + 1)]); // top chord
  members.push([0, top(1)], [top(PANELS - 1), PANELS]); // end posts
  for (let i = 1; i < PANELS; i++) members.push([i, top(i)]); // verticals
  for (let i = 1; i < mid; i++) members.push([top(i), i + 1]); // diagonals, left
  for (let i = mid + 1; i < PANELS; i++) members.push([top(i), i - 1]); // diagonals, right
  return { nodes, members };
}

function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c];
      if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n];
    for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k];
    x[r] = s / M[r][r];
  }
  return x;
}

/** Response to a unit downward load at one deck joint. */
function unitResponse({ nodes, members }: Truss, joint: number): Response {
  const size = nodes.length * 2;
  const K = Array.from({ length: size }, () => Array<number>(size).fill(0));
  const geo = members.map(([a, b]) => {
    const dx = nodes[b][0] - nodes[a][0];
    const dy = nodes[b][1] - nodes[a][1];
    const L = Math.hypot(dx, dy);
    return { a, b, c: dx / L, s: dy / L, L };
  });
  for (const { a, b, c, s, L } of geo) {
    const dof = [2 * a, 2 * a + 1, 2 * b, 2 * b + 1];
    const v = [-c, -s, c, s];
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) K[dof[i]][dof[j]] += (v[i] * v[j]) / L;
  }
  const load = Array<number>(size).fill(0);
  load[2 * joint + 1] = -1;
  // Pin at joint 0, roller at the far end.
  for (const d of [0, 1, 2 * PANELS + 1]) {
    for (let k = 0; k < size; k++) K[d][k] = K[k][d] = 0;
    K[d][d] = 1;
    load[d] = 0;
  }
  const u = solveLinear(K, load);
  const force = geo.map(
    ({ a, b, c, s, L }) => ((u[2 * b] - u[2 * a]) * c + (u[2 * b + 1] - u[2 * a + 1]) * s) / L,
  );
  return { u, force };
}

export function createSolver() {
  const truss = buildTruss();
  const table = Array.from({ length: PANELS + 1 }, (_, j) => unitResponse(truss, j));
  /** Load at x (0..PANELS): the deck shares it between the two nearest joints. */
  const at = (x: number): Response => {
    const i = Math.min(Math.floor(x), PANELS - 1);
    const t = x - i;
    const mix = (p: number[], q: number[]) => p.map((v, k) => v * (1 - t) + q[k] * t);
    return { u: mix(table[i].u, table[i + 1].u), force: mix(table[i].force, table[i + 1].force) };
  };
  return { ...truss, at };
}
