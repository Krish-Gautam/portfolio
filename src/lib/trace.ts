export type Point = [x: number, y: number];

/** An SVG path along right-angled points, with rounded corners. */
export function trace(points: Point[], radius = 6) {
  const [start, ...rest] = points;
  let d = `M${start}`;
  rest.forEach((corner, i) => {
    const next = rest[i + 1];
    if (!next) return (d += `L${corner}`);
    const from = points[i];
    const before = Math.hypot(corner[0] - from[0], corner[1] - from[1]);
    const after = Math.hypot(next[0] - corner[0], next[1] - corner[1]);
    if (!before || !after) return;
    const r = Math.min(radius, before / 2, after / 2);
    const towards = ([x, y]: Point, length: number): Point => [
      corner[0] + ((x - corner[0]) / length) * r,
      corner[1] + ((y - corner[1]) / length) * r,
    ];
    d += `L${towards(from, before)}Q${corner} ${towards(next, after)}`;
  });
  return d;
}
