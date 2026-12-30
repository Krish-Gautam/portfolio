export type TimeOfDay = "morning" | "noon" | "gold" | "dusk" | "night" | "dawn";

/** CSS variables that blend between times of day, in the order used by `colours`. */
export const NAMES = ["top", "bot", "far", "mid", "near", "soil", "cloud", "cloud2"] as const;

type Palette = {
  colours: string[];
  /** How far props darken towards navy, in percent. */
  tint: number;
  /** Lamps, lanterns, stars: 0 to 1. */
  glow: number;
  lightText: boolean;
};

const palette = (colours: string, tint: number, glow: number, lightText = false): Palette => ({
  colours: colours.split(" "),
  tint,
  glow,
  lightText,
});

export const TIMES: Record<TimeOfDay, Palette> = {
  //                sky top, sky bottom, far hills, middle hills, ground, soil, cloud, cloud shade
  morning: palette("#2b98ee #b4e8f5 #7cc3de #43ab70 #23804f #175c3d #ffffff #d3edf9", 0, 0),
  noon: palette("#0f9bd8 #bdf0e6 #74cbd0 #57b85c #2c8a45 #1b6236 #ffffff #d5f2f4", 0, 0),
  gold: palette("#ffb42e #ffe7a0 #f3a457 #cf6f3a #8f4030 #662b2b #fff6d6 #ffd68a", 12, 0.15),
  dusk: palette("#4a2380 #f0607a #9a3a7e #642a6e #3d1d56 #2b1444 #8d3a86 #6f2d7c", 46, 0.75, true),
  night: palette("#070d35 #23408f #1b2f72 #13225a #0c1743 #081032 #33509c #223c80", 70, 1, true),
  dawn: palette("#ff9d8a #ffe3a6 #e98d9b #9a6a9c #574a80 #3d3566 #fff1e4 #ffc9b8", 24, 0.1),
};

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const to = rgb(b);
  return `rgb(${rgb(a).map((v, i) => Math.round(lerp(v, to[i], t)))})`;
};

/** A section, and the scroll position where it sits in the middle of the screen. */
export type Stop = { time: TimeOfDay; hour: number; y: number };

/** What the sky looks like at one scroll position. Colours change only in the middle third between two stops. */
export function momentAt(stops: Stop[], y: number) {
  let i = 0;
  while (i < stops.length - 1 && y > stops[i + 1].y) i++;
  const from = stops[i];
  const to = stops[Math.min(i + 1, stops.length - 1)];
  const progress = clamp((y - from.y) / Math.max(1, to.y - from.y));
  const t = smooth(clamp((progress - 0.32) / 0.36));
  const [a, b] = [TIMES[from.time], TIMES[to.time]];
  return {
    hour: lerp(from.hour, to.hour, progress),
    colours: a.colours.map((c, n) => mix(c, b.colours[n], t)),
    tint: lerp(a.tint, b.tint, t),
    glow: lerp(a.glow, b.glow, t),
    lightText: (t < 0.5 ? a : b).lightText,
  };
}

/** 23.6 becomes "11:35 pm". Rounds down to five minutes. */
export function clockText(hour: number) {
  const slots = Math.floor((hour % 24) * 12 + 1e-6);
  const h = Math.floor(slots / 12);
  return `${h % 12 || 12}:${String((slots % 12) * 5).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}
