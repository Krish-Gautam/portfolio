type Attrs = Record<string, string | number>;

export function add(parent: Element, tag: string, attrs: Attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const name in attrs) el.setAttribute(name, String(attrs[name]));
  parent.append(el);
  return el;
}

/** A circle as path data. Many circles in one path cost one element, which keeps colour changes cheap. */
const disc = (cx: number, cy: number, r: number) =>
  `M${(cx - r).toFixed(1)} ${cy.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

/** Prop colour: darkens towards navy at night. */
export const prop = (c: string) => `color-mix(in oklab, ${c}, var(--tint) var(--ta))`;
/** Character colour: darkens much less, so he stands out at every hour. */
const skin = (c: string) => `color-mix(in oklab, ${c}, var(--tint) calc(var(--ta) * .3))`;

export function ridge(width: number, height: number, base: number, amp: number, freq: number, phase: number) {
  let d = `M-50 ${height}`;
  for (let x = -50; x <= width; x += 12) {
    const wave = 0.5 + 0.5 * Math.sin(x * freq + phase) * Math.cos(x * freq * 0.43 + phase * 2);
    d += `L${x} ${(base - amp * wave - amp * 0.22 * Math.sin(x * freq * 2.7)).toFixed(1)}`;
  }
  return `${d}L${width} ${height}Z`;
}

const PUFFS = [[0, 0, 46], [48, -34, 58], [112, -52, 70], [176, -26, 56], [222, 2, 40], [88, 4, 60], [150, 6, 56]];

export function cloud(parent: Element, x: number, y: number, scale: number) {
  const g = add(parent, "g", { transform: `translate(${x} ${y}) scale(${scale})` });
  add(g, "path", { d: PUFFS.map(([cx, cy, r]) => disc(cx, cy + 12, r)).join(""), fill: "var(--cloud2)" });
  add(g, "path", { d: PUFFS.map(([cx, cy, r]) => disc(cx - 5, cy - 3, r * 0.93)).join(""), fill: "var(--cloud)" });
}

/** Three brightness groups, one path each. */
export function starsArt(parent: Element, width: number, height: number, rnd: () => number) {
  const groups = ["", "", ""];
  for (let i = 0; i < 110; i++) {
    const star = disc(rnd() * width, rnd() * height, 0.7 + rnd() * 1.6);
    groups[Math.floor(rnd() * 3)] += star;
  }
  groups.forEach((d, i) => add(parent, "path", { d, fill: "#fff", opacity: 0.5 + i * 0.2 }));
}

export function tree(parent: Element, x: number, y: number, scale: number, pine: boolean) {
  const g = add(parent, "g", { transform: `translate(${x} ${y}) scale(${scale})` });
  add(g, "rect", { x: -5, y: -46, width: 10, height: 50, fill: prop("#6b4226") });
  if (pine) {
    const tiers = [[62, -30], [50, -62], [36, -92]].map(([w, t]) => `M${-w / 2} ${t}L0 ${t - 54}L${w / 2} ${t}Z`);
    add(g, "path", { d: tiers.join(""), fill: prop("#146b45") });
  } else {
    add(g, "circle", { cx: 0, cy: -84, r: 42, fill: prop("#2aa45c") });
    add(g, "circle", { cx: -26, cy: -62, r: 28, fill: prop("#239150") });
    add(g, "circle", { cx: 26, cy: -64, r: 30, fill: prop("#37b768") });
  }
}

export function haloGradient(parent: Element) {
  const gradient = add(add(parent, "defs"), "radialGradient", { id: "halo" });
  for (const [offset, opacity] of [[0, 0.75], [0.35, 0.28], [1, 0]])
    add(gradient, "stop", { offset, "stop-color": "#ffcf5e", "stop-opacity": opacity });
}

export function lamp(parent: Element, x: number, y: number, s: number) {
  add(parent, "rect", { x: x - 3, y: y - 112 * s, width: 6, height: 114 * s, fill: prop("#2d3352") });
  add(parent, "circle", { cx: x, cy: y - 116 * s, r: 95 * s, fill: "url(#halo)", style: "opacity:var(--glow)" });
  add(parent, "circle", { cx: x, cy: y - 116 * s, r: 11 * s, fill: "#ffe7a3" });
}

export function sunArt(parent: Element, s: number) {
  add(parent, "circle", { r: 96 * s, fill: "#fff3b0", opacity: 0.35 });
  add(parent, "circle", { r: 62 * s, fill: "#ffe45c" });
}

export function moonArt(parent: Element, s: number) {
  add(parent, "circle", { r: 80 * s, fill: "#cfe0ff", opacity: 0.14 });
  add(parent, "circle", { r: 46 * s, fill: "#f6f1d8" });
  for (const [x, y, r] of [[-14, -10, 9], [12, 8, 12], [14, -18, 5]])
    add(parent, "circle", { cx: x * s, cy: y * s, r: r * s, fill: "#dcd5b2" });
}

/** Original character: yellow hoodie, red backpack, blue headphones. Feet at 0,0, facing right. */
export function person(parent: Element) {
  const body = add(parent, "g");

  const leg = (colour: string) => {
    const thigh = add(body, "g");
    const line = { stroke: skin(colour), "stroke-linecap": "round" };
    add(thigh, "path", { d: "M0 0V22", "stroke-width": 14, ...line });
    const shin = add(thigh, "g");
    add(shin, "path", { d: "M0 0V20", "stroke-width": 12, ...line });
    add(shin, "path", { d: "M-6 26a5 5 0 0 1 5 -7h7q9 1 11 9h-23z", fill: skin("#ffffff") });
    return { thigh, shin };
  };
  const arm = (colour: string) => {
    const g = add(body, "g");
    add(g, "path", {
      d: "M0 0Q-1 14 5 26", stroke: skin(colour), "stroke-width": 11, "stroke-linecap": "round", fill: "none",
    });
    add(g, "circle", { cx: 6, cy: 30, r: 6, fill: skin("#c98a5e") });
    return g;
  };

  const farLeg = leg("#1d2a57");
  const farArm = arm("#d9a300");
  add(body, "rect", { x: -29, y: -96, width: 24, height: 40, rx: 10, fill: skin("#e5383b") }); // backpack
  const nearLeg = leg("#27376e");
  add(body, "path", { d: "M-17 -50V-84Q-17 -102 1 -102Q18 -102 18 -84V-50Q0 -44 -17 -50Z", fill: skin("#ffc21a") }); // hoodie
  add(body, "circle", { cx: 4, cy: -122, r: 21, fill: skin("#d99a6c") }); // face
  add(body, "path", {
    d: "M-20 -118Q-24 -148 4 -149Q30 -149 27 -130Q14 -128 9 -137Q4 -126 -7 -126Q-8 -114 -14 -108Q-20 -110 -20 -118Z",
    fill: skin("#1c1420"),
  }); // hair
  add(body, "circle", { cx: 16, cy: -120, r: 2.7, fill: "#1c1420" });
  add(body, "path", { d: "M10 -110q6 5 11 0", stroke: "#1c1420", "stroke-width": 2.4, fill: "none", "stroke-linecap": "round" });
  add(body, "path", { d: "M-9 -120Q-14 -154 8 -153", stroke: skin("#2f4bff"), "stroke-width": 5, fill: "none" });
  add(body, "rect", { x: -13, y: -128, width: 13, height: 19, rx: 6, fill: skin("#2f4bff") });
  const nearArm = arm("#ffd04a");

  /** `phase` is the walk cycle in radians, or null to stand still. */
  return (phase: number | null) => {
    const s = phase === null ? 0 : Math.sin(phase);
    const c = phase === null ? 0 : Math.cos(phase);
    const setLeg = ({ thigh, shin }: ReturnType<typeof leg>, swing: number, bend: number) => {
      thigh.setAttribute("transform", `translate(0 -49) rotate(${-swing * 30})`);
      shin.setAttribute("transform", `translate(0 22) rotate(${Math.max(0, bend) * 46})`);
    };
    body.setAttribute("transform", `translate(0 ${-Math.abs(c) * 2.5})`);
    setLeg(farLeg, s, -c);
    setLeg(nearLeg, -s, c);
    farArm.setAttribute("transform", `translate(0 -92) rotate(${s * 32})`);
    nearArm.setAttribute("transform", `translate(0 -92) rotate(${-s * 32})`);
  };
}
