import type { SectionId } from "@/content";
import { createSolver, PANELS } from "@/lib/truss";
import { add, cloud, haloGradient, lamp, moonArt, person, prop, ridge, starsArt, sunArt, tree } from "./art";
import { clamp, clockText, lerp, momentAt, NAMES, type Stop, type TimeOfDay } from "./palette";

const solver = createSolver();

/** Speed of each layer compared with the ground. */
const FAR = 0.16;
const MID = 0.45;
/** Clouds move by scrolled pixels, not world pixels. */
const CLOUDS = 0.12;

const move = (el: SVGElement, x: number, y = 0) => {
  el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
};

function seededRandom() {
  let seed = 7;
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}

/** Draws the world for the current page size. Each layer is its own SVG, so moving it does not repaint it. */
function buildWorld(sky: HTMLElement, front: HTMLElement, main: HTMLElement) {
  const vw = sky.clientWidth;
  const vh = sky.clientHeight;
  const small = vw < 860;
  const size = small ? 0.72 : 1;
  const groundY = Math.round(vh * (small ? 0.86 : 0.83));
  const pace = small ? 0.62 : 0.72; // world pixels per scrolled pixel
  const heroX = vw * (small ? 0.24 : 0.2);
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  const rnd = seededRandom();

  const centre = new Map<string, number>();
  const stops = [...main.querySelectorAll<HTMLElement>("section[data-time]")].map((el): Stop => {
    const y = clamp(el.offsetTop + el.offsetHeight / 2 - innerHeight / 2, 0, maxScroll);
    centre.set(el.id, y);
    return { time: el.dataset.time as TimeOfDay, hour: Number(el.dataset.hour), y };
  });
  const worldAt = (id: SectionId) => (centre.get(id) ?? 0) * pace;

  const layer = (parent: HTMLElement) => add(parent, "svg") as SVGSVGElement;
  sky.replaceChildren();
  front.replaceChildren();

  // Trees, lamps and clouds live in slices that leave the document outside the view, so a colour change only restyles what shows.
  const SLICE = 800;
  const slices: { holder: SVGElement; g: SVGElement; from: number; speed: number }[] = [];
  const slice = (parent: SVGElement, from: number, speed: number) => {
    const holder = add(parent, "g"); // stays, so the drawing order never changes
    const g = add(holder, "g");
    slices.push({ holder, g, from, speed });
    return g;
  };
  const sliced = (parent: SVGElement, speed: number) => {
    const groups = new Map<number, SVGElement>();
    return (x: number) => {
      const n = Math.floor(x / SLICE);
      let g = groups.get(n);
      if (!g) {
        g = slice(parent, n * SLICE, speed);
        groups.set(n, g);
      }
      return g;
    };
  };
  const cull = (scrolled: number) => {
    const margin = 500; // wider than any single drawing
    for (const { holder, g, from, speed } of slices) {
      const x = from - scrolled * speed;
      const on = x < vw + margin && x + SLICE > -margin;
      if (on === g.isConnected) continue;
      if (on) holder.append(g);
      else g.remove();
    }
  };

  // Sky
  const stars = layer(sky);
  starsArt(stars, vw, vh * 0.72, rnd);
  const sun = layer(sky);
  sunArt(sun, size);
  const moon = layer(sky);
  moonArt(moon, size);
  const clouds = layer(sky);
  const cloudSlice = sliced(clouds, CLOUDS);
  for (let i = 0; i < Math.ceil((maxScroll * CLOUDS + vw) / 330); i++) {
    const x = i * 330 + rnd() * 150 - 60;
    cloud(cloudSlice(x), x, vh * (0.2 + rnd() * 0.42), (0.5 + rnd() * 0.95) * size);
  }
  cloud(clouds, vw * 0.62, vh * 0.5, 1.75 * size);
  const distance = maxScroll * pace;
  const far = layer(sky);
  add(far, "path", { d: ridge(distance * FAR + vw + 80, vh, vh * 0.75, vh * 0.2, 0.0052, 1), fill: "var(--far)" });

  // Middle hills
  const mid = layer(front);
  add(mid, "path", { d: ridge(distance * MID + vw + 80, vh, groundY - 6, vh * 0.105, 0.0061, 2.2), fill: "var(--mid)" });

  // Bridge position, and the ground around it
  const panel = small ? 46 : 74;
  const span = panel * PANELS;
  const bridgeMid = worldAt("do") + heroX;
  const x0 = bridgeMid - span / 2;
  const x1 = bridgeMid + span / 2;
  const groundAt = (x: number) => {
    if (x > x0 && x < x1) return groundY;
    const flat = clamp(Math.min(Math.abs(x - x0), Math.abs(x - x1)) / 160);
    return groundY + (5 * Math.sin(x / 190) + 3 * Math.sin(x / 71)) * flat;
  };

  // Landmarks sit right of centre when their section is on screen. [id, share of the width on desktop, half width]
  const landmarks: [SectionId, number, number][] = [
    ["who", 0.62, 60], ["icell", 0.365, 110], ["vector", 0.375, 150], ["biscript", 0.365, 110], ["hobbies", 0.62, 160], ["contact", 0.62, 90],
  ];
  const landmarkX = Object.fromEntries(landmarks.map(([id, share]) => [id, worldAt(id) + vw * (small ? 0.68 : share)]));
  const keepClear = landmarks.map(([id, , half]) => [landmarkX[id] - half * size, landmarkX[id] + half * size]);
  keepClear.push([x0 - 70, x1 + 70]);
  const isFree = (x: number) => !keepClear.some(([a, b]) => x > a && x < b);

  // World
  const world = layer(front);
  const end = distance + vw + 400;
  haloGradient(world);
  add(world, "rect", { x: x0, y: vh * 0.955, width: span, height: vh * 0.05 + 10, fill: prop("#4cc4e8") }); // river
  const treeSlice = sliced(add(world, "g"), pace);
  const lampSlice = sliced(add(world, "g"), pace);
  for (let x = -40; x < end; x += 90 + rnd() * 150)
    if (isFree(x)) tree(treeSlice(x), x, groundAt(x) + 4, size * (0.72 + rnd() * 0.6), rnd() > 0.55);
  for (let x = landmarkX.biscript + 230 * size; x < landmarkX.contact - 160 * size; x += 330 * size)
    if (isFree(x)) lamp(lampSlice(x), x, groundAt(x), size);

  const bottom = vh + 10;
  const surface = (from: number, to: number) => {
    let d = "";
    for (let x = from; x < to; x += 20) d += `L${x} ${groundAt(x).toFixed(1)}`;
    return `${d}L${to} ${groundAt(to).toFixed(1)}`;
  };
  const bank = (edge: number, dir: 1 | -1) => // from the bridge's support down into the river
    [`${edge} ${groundY}`, `${edge + 14 * dir} ${groundY + 24}`, `${edge + panel * 0.7 * dir} ${vh * 0.94}`, `${edge + panel * 1.6 * dir} ${bottom}`];
  const left = bank(x0, 1);
  const right = bank(x1, -1);
  add(world, "path", {
    d: `M-60 ${bottom}${surface(-60, x0)}L${left[0]}L${left[1]}Q${left[2]} ${left[3]}Z`, fill: "var(--near)",
  });
  add(world, "path", {
    d: `M${right[3]}Q${right[2]} ${right[1]}L${right[0]}${surface(x1, end)}L${end} ${bottom}Z`, fill: "var(--near)",
  });
  let grass = "";
  for (let x = -60; x <= end; x += 26)
    if (x < x0 - 30 || x > x1 + 30) grass += `M${x} ${(groundAt(x) + 26 + rnd() * 30).toFixed(1)}l-3 -9m3 9l4 -10`;
  add(world, "path", { d: grass, stroke: "var(--soil)", "stroke-width": 2.5, fill: "none", "stroke-linecap": "round" });

  // Bridge
  const bridge = layer(front);
  const truss = slice(bridge, x0, pace);
  const bars = solver.members.map(() => add(truss, "line", { "stroke-linecap": "round" }));
  const pins = solver.nodes.map(() =>
    add(truss, "circle", { r: panel * 0.055 + 1, fill: "#fff", stroke: "#0d1a3c", "stroke-width": 2 }),
  );
  let lastLoad = -1;
  let joints: number[][] = [];
  /** Puts his weight at world position `x`. Returns the height he stands at. */
  const loadBridge = (x: number) => {
    const load = clamp((x - x0) / panel, 0, PANELS);
    if (load !== lastLoad) {
      lastLoad = load;
      const { u, force } = solver.at(load);
      const sag = 0.016 * panel; // exaggerated, so the bend is visible
      joints = solver.nodes.map(([px, py], n) => [x0 + px * panel, groundY - py * panel * 0.92 - u[2 * n + 1] * sag]);
      solver.members.forEach(([a, b], n) => {
        const f = force[n];
        const bar = bars[n];
        bar.setAttribute("x1", String(joints[a][0]));
        bar.setAttribute("y1", String(joints[a][1]));
        bar.setAttribute("x2", String(joints[b][0]));
        bar.setAttribute("y2", String(joints[b][1]));
        bar.setAttribute("stroke", Math.abs(f) < 0.02 ? "#f4f7fb" : f > 0 ? "#1f49ff" : "#ff2f45");
        bar.setAttribute("stroke-width", String((small ? 3 : 4.5) + Math.abs(f) * (small ? 1.8 : 3)));
      });
      joints.forEach(([cx, cy], n) => {
        pins[n].setAttribute("cx", String(cx));
        pins[n].setAttribute("cy", String(cy));
      });
    }
    if (load === 0 || load === PANELS) return groundAt(x);
    const n = Math.min(PANELS - 1, Math.floor(load));
    return lerp(joints[n][1], joints[n + 1][1], load - n) - 3;
  };

  const hero = layer(front);
  const heroFacing = add(hero, "g");
  const pose = person(heroFacing);

  /** Shows the world at scroll position `scroll`. */
  return (scroll: number, walking: boolean, dir: 1 | -1) => {
    const y = clamp(scroll, 0, maxScroll);
    const now = momentAt(stops, y);

    // Sun and moon rise and set on the right, clear of the text.
    const arc = (el: SVGElement, q: number, reach: number) =>
      move(el, vw * (0.92 - reach * Math.sin(Math.PI * q)), vh * (0.66 - 0.54 * Math.sin(Math.PI * q)));
    const { hour, glow } = now;
    const dayPart = hour > 24 ? (hour - 28.6) / 13 : (hour - 5.4) / 13.6;
    arc(sun, dayPart, 0.26);
    arc(moon, (hour - 18.9) / 10.2, 0.06);
    sun.style.opacity = dayPart > -0.12 && dayPart < 1.12 ? "1" : "0";
    moon.style.opacity = hour > 18.9 && hour < 29.1 ? String(clamp(glow * 1.4)) : "0";
    stars.style.opacity = String(clamp((glow - 0.5) * 2));

    const x = y * pace;
    cull(y);
    move(clouds, -y * CLOUDS);
    move(far, -x * FAR);
    move(mid, -x * MID);
    move(world, -x);
    move(bridge, -x);

    const footing = loadBridge(x + heroX);
    move(hero, heroX, footing);
    heroFacing.setAttribute("transform", `scale(${size * 1.06 * dir} ${size * 1.06})`);
    pose(walking ? (x + heroX) / (25 * size) : null);
    return now;
  };
}

export function createScene(sky: HTMLElement, front: HTMLElement) {
  const root = document.documentElement;
  const main = document.querySelector("main")!;
  const clock = document.getElementById("clock")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  const shown = new Map<string, string>();
  const setVar = (name: string, value: string) => {
    if (shown.get(name) === value) return;
    shown.set(name, value);
    root.style.setProperty(`--${name}`, value);
  };

  let scroll = scrollY;
  let dir: 1 | -1 = 1;
  let walking = false;
  let movedAt = 0;
  let lastFrame = 0;
  let frame = 0;
  let show = buildWorld(sky, front, main);

  const draw = () => {
    const now = show(scroll, walking && !reduced.matches, dir);
    NAMES.forEach((name, i) => setVar(name, now.colours[i]));
    setVar("ta", `${now.tint.toFixed(1)}%`);
    setVar("glow", now.glow.toFixed(3));
    setVar("fg", now.lightText ? "#fff" : "var(--ink)");
    const text = clockText(now.hour);
    if (clock.textContent !== text) clock.textContent = text;
  };

  // The one loop. It eases towards the real scroll position and stops when nothing moves.
  const tick = (time: number) => {
    const elapsed = lastFrame ? Math.min(time - lastFrame, 100) : 16.7;
    lastFrame = time;
    const gap = scrollY - scroll;
    if (Math.abs(gap) > 0.4) {
      dir = gap > 0 ? 1 : -1;
      walking = true;
      movedAt = time;
    } else if (time - movedAt > 90) walking = false;
    scroll = reduced.matches || Math.abs(gap) < 0.4 ? scrollY : scroll + gap * (1 - Math.exp(-elapsed / 96));
    draw();
    const settled = !walking && scroll === scrollY;
    frame = settled ? 0 : requestAnimationFrame(tick);
    if (settled) lastFrame = 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };

  // Rebuild when the screen or the length of the page changes.
  const measure = () => `${sky.clientWidth} ${sky.clientHeight} ${main.offsetHeight}`;
  let built = measure();
  let timer: ReturnType<typeof setTimeout>;
  const resized = new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (measure() === built) return;
      built = measure();
      scroll = scrollY;
      show = buildWorld(sky, front, main);
      draw();
    }, 120);
  });
  resized.observe(sky);
  resized.observe(main);
  addEventListener("scroll", wake, { passive: true });
  draw();

  return () => {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    resized.disconnect();
    removeEventListener("scroll", wake);
    sky.replaceChildren();
    front.replaceChildren();
  };
}
