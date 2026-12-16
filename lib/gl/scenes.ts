import { shards } from "@/data/shards";
import { GLOW, Model, PLAIN, STONE, WOOD, shard, type Paint } from "./build";
import { hex, seeded, type V3 } from "./math";
import type { Scene } from "./renderer";

/** Every picture on the site is one of these, built from boxes, pins, cones and cut outlines. */

function standpoint(): Scene {
  const m = new Model(), D = 42;
  shards.forEach((s, i) => {
    const blue = i === 4 || i === 12 || i === 19;
    m.mesh(shard(s, D, 0.72 + 0.7 * ((i * 0.618) % 1), [0.015, 0.03, 0.06, 0.1][(i * 7) % 4]), { color: blue ? "#1f4be0" : ["#ece6da", "#d9d3c7", "#c6c1b8", "#e3ddd1"][(i * 5) % 4], kind: blue ? PLAIN : STONE, amount: 0.22 });
  });
  return {
    batches: m.finish(), sky: ["#69727f", "#3a414c"], reach: 26,
    sun: { tilt: 56, turn: -42, color: "#fff1de", power: 2.1 }, ambient: ["#b9c6e6", "#4b4f5c", 0.55],
    views: [
      { eye: [17, -37.5, 8], at: [0, 0, 0], lens: 54 },
      { eye: [0, -D, 0], at: [0, 0, 0], lens: 56 },
      { eye: [26, -20, 17], at: [2, 0, -1], lens: 42 },
      { eye: [-22, -29, -9], at: [0, -2, 0], lens: 42 },
      { eye: [7, 32, 20], at: [0, 0, 0], lens: 40 },
    ],
  };
}

function stillwater(): Scene {
  const m = new Model();
  const con: Paint = { color: "#b5aea3", kind: STONE, amount: 0.7 }, wood: Paint = { color: "#a5622f", kind: WOOD }, dark: Paint = { color: "#34302c" };
  m.box([0, 14, 0.35], [46, 14, 0.7], con); m.box([2, 14, 6.6], [40, 12, 0.8], con);
  for (let x = -16; x < 5; x += 3) m.box([x, 9.2, 3.4], [0.35, 1.6, 5.8], con);
  m.box([14, 14, 3.4], [9, 9, 5.8], con);
  m.box([-4, 19, 3.4], [25, 0.3, 5.8], wood);
  for (let x = -15; x < 9; x += 2) m.box([x, 18.7, 3.4], [0.12, 0.3, 5.8], dark);
  m.box([-9, 14, 6.12], [12, 5, 0.12], { color: "#ffcf96", kind: GLOW, amount: 1.5 });
  m.box([24, 10, 6], [1.2, 20, 14], con); m.box([-24, 4, 0.2], [3, 30, 0.5], con);
  for (let i = 0; i < 7; i++) m.box([-13 + i * 4.2, 3.5 - i * 0.25, 0.12], [3.1, 2.6, 0.3], con);
  const r = seeded(4);
  for (let i = 0; i < 46; i++) {
    const row = i % 3, x = (i / 46 - 0.5) * 560 + r() * 20;
    m.box([x, 170 + row * 60, 0], [60 + r() * 60, 20, 12 + row * 12 + r() * 14], { color: ["#59626b", "#77787c", "#988b86"][row] }, r() * 0.2 - 0.1);
  }
  return {
    batches: m.finish(), sky: ["#e9b992", "#5b7496"], reach: 34, center: [0, 10, 0], water: "#10242c", fog: [120, 420],
    sun: { tilt: 66, turn: -50, color: "#ffc894", power: 2.6 }, ambient: ["#a9b8d8", "#6b5344", 0.62],
    lamps: [-12, -6, 0].map((x): { at: V3; color: string; power: number } => ({ at: [x, 14, 4.6], color: "#ff9a4a", power: 2.6 })),
    views: [
      { eye: [-13, -27, 3.4], at: [1, 14, 4.2], lens: 32 },
      { eye: [-20, 3, 2.4], at: [6, 15, 3.4], lens: 28 },
      { eye: [20, -18, 24], at: [2, 12, 0], lens: 38 },
    ],
  };
}

function lowTide(): Scene {
  const m = new Model(), r = seeded(7);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const p = (a: string[]): Paint[] => a.map((color) => ({ color }));
  const sand = p(["#efcf95", "#e6bf7d", "#dbae6b"]), grass = p(["#69a95f", "#549356", "#86ba66"]), rock = p(["#878a98", "#6d7183"]), coral = p(["#f0684f", "#f29b4b", "#e0507f"]);
  const wood: Paint = { color: "#93603f" }, white: Paint = { color: "#f6f1e6" }, red: Paint = { color: "#dd4436" };
  const hump = (x: number, y: number, h: number, w: number) => h * Math.exp(-((Math.hypot(x, y) / w) ** 2));
  const ht = (x: number, y: number) => hump(x + 2, y - 1, 7.5, 7.5) + hump(x - 13, y - 9, 3.4, 4.5) + hump(x + 15, y - 10, 2.4, 4) + 0.9 * Math.sin(x * 0.5 + 1) * Math.cos(y * 0.43) - 0.35;
  for (let x = -26; x < 27; x++) for (let y = -13; y < 26; y++) {
    const h = Math.round(ht(x, y) * 2) / 2;
    if (h < 0.4) continue;
    let c = h < 1.6 ? pick(sand) : r() > 0.07 ? pick(grass) : pick(rock);
    if (h >= 2 && (Math.abs(ht(x + 1, y) - h) > 1 || Math.abs(ht(x, y - 1) - h) > 1)) c = pick(rock);
    m.box([x, y, h / 2 - 0.5], [0.97, 0.97, h + 1], c);
    if (h < 1.2 && r() < 0.09) { const q = 0.5 + r() * 0.7; m.box([x, y, h + q / 2], [0.35, 0.35, q], pick(coral)); m.box([x + 0.3, y, h + q * 0.6], [0.5, 0.25, 0.25], pick(coral)); }
    if (h > 2.2 && r() < 0.12 && Math.hypot(x + 2, y - 1) > 3) {
      m.box([x, y, h + 0.6], [0.25, 0.25, 1.2], wood);
      for (let k = 0; k < 3; k++) m.box([x, y, h + 1.3 + k * 0.55], [1.5 - k * 0.42, 1.5 - k * 0.42, 0.5], pick(grass));
    }
  }
  const b = ht(-2, 1) - 0.2;
  m.box([-2, 1, b + 0.5], [4, 4, 1], rock[0]);
  for (let k = 0; k < 7; k++) m.box([-2, 1, b + 1.65 + k * 1.3], [2.3 - k * 0.12, 2.3 - k * 0.12, 1.3], k % 2 ? red : white);
  m.box([-2, 1, b + 10.25], [2.5, 2.5, 0.3], rock[1]);
  m.box([-2, 1, b + 11], [1.2, 1.2, 1.2], { color: "#ffe3a0", kind: GLOW, amount: 2 });
  m.box([-2, 1, b + 11.9], [1.9, 1.9, 0.6], red);
  for (let k = 0; k < 9; k++) m.box([3 + k * 1.05, -5 - k * 0.2, 0.65], [0.95, 1.5, 0.15], wood);
  for (let k = 0; k < 8; k++) m.box([-13 + k * 0.9, -5, 0.8 + Math.abs(k - 3.5) * 0.12], [0.8, 2.4 - Math.abs(k - 3.5) * 0.4, 0.9], wood, 0, 0.25);
  m.box([-10, -5, 3], [0.25, 0.25, 4.5], wood, 0, 0.15); m.box([-9, -5.2, 3.8], [1.8, 0.08, 1.6], white, 0, 0.15);
  for (const [x, y] of [[5, -8], [6.2, -8.6]]) { const z = Math.max(ht(x, y), 0); m.box([x, y, z + 0.45], [0.5, 0.35, 0.9], { color: "#2b4fd8" }); m.box([x, y, z + 1.12], [0.42, 0.42, 0.42], { color: "#f3c9a0" }); }
  return {
    batches: m.finish(), sky: ["#ffdcb4", "#6fb4d4"], reach: 30, center: [0, 5, 0], water: "#1c9aa3", fog: [60, 240],
    sun: { tilt: 50, turn: -48, color: "#ffdcae", power: 2.7 }, ambient: ["#b5d6ee", "#9b8360", 0.68],
    views: [
      { eye: [-21, -21, 3.4], at: [-5, 0, 7.6], lens: 26 },
      { eye: [19, -34, 14], at: [-1, 2, 6.8], lens: 33 },
      { eye: [0, 0.9, 46], at: [0, 1, 0], lens: 45 },
    ],
  };
}

function offcut(): Scene {
  const m = new Model();
  const oak: Paint = { color: "#d69a5c", kind: WOOD }, walnut: Paint = { color: "#8a5636", kind: WOOD }, blue: Paint = { color: "#2650d2" }, wall: Paint = { color: "#b9a188" };
  m.box([0, 0, -0.5], [90, 90, 1], wall); m.box([0, 9.5, 15], [90, 1, 32], wall);
  const chair = (x: number, y: number, rz: number, w: Paint, seat = w) => {
    const [c, s] = [Math.cos(rz), Math.sin(rz)];
    const b = (q: V3, d: V3, paint = w, rx = 0) => m.box([x + q[0] * c - q[1] * s, y + q[0] * s + q[1] * c, q[2]], d, paint, rz, rx);
    for (const k of [-1, 1]) { b([k * 1.55, -1.3, 1.3], [0.22, 0.3, 2.6]); b([k * 1.55, 1.5, 2.15], [0.22, 0.3, 4.3]); b([k * 1.55, 0.1, 2.66], [0.42, 3.5, 0.14]); }
    for (let k = 0; k < 8; k++) b([0, -1.15 + k * 0.36, 1.72 - k * 0.045], [3.0, 0.27, 0.14], seat, -0.12);
    for (let k = 0; k < 6; k++) b([0, 1.3 + k * 0.1, 2.0 + k * 0.42], [3.0, 0.12, 0.3], seat, -0.24);
    b([0, -1.3, 1.35], [3.0, 0.18, 0.3]); b([0, 1.5, 1.2], [3.0, 0.18, 0.3]);
  };
  chair(-2.2, 1.5, 0.55, oak); chair(4.6, 3.4, -0.5, walnut, blue);
  ([[0.1, 2.6, walnut], [-0.12, 2.3, oak], [0.3, 2, oak], [-0.4, 1.6, walnut], [0.12, 1.3, oak]] as const).forEach(([a, w, p], k) => m.box([1.2, -2.4, 0.2 + k * 0.4], [w, w * 0.6, 0.38], p, a));
  for (let i = 0; i < 4; i++) m.box([-20 + i * 2.6, -8, 13], [1.5, 0.3, 26], wall);
  return {
    batches: m.finish(), sky: ["#b9a188", "#b9a188"], reach: 26, center: [-4, 0, 4],
    sun: { tilt: 50, turn: -58, color: "#ffe2bd", power: 2.5 }, ambient: ["#d9def0", "#b28e6c", 0.5],
    views: [
      { eye: [-3, -17, 5.2], at: [0.9, 1, 2.5], lens: 42 },
      { eye: [-7.5, -4.8, 4.6], at: [-1.8, 1.5, 2], lens: 46 },
      { eye: [6.5, -9, 3], at: [1.6, -0.6, 1.3], lens: 50 },
    ],
  };
}

function switchyard(): Scene {
  const m = new Model(), r = seeded(3);
  const steel: Paint = { color: "#c3c7d0" }, tie: Paint = { color: "#54423a" }, black: Paint = { color: "#262a33" }, lit: Paint = { color: "#ffd08a", kind: GLOW, amount: 1.5 };
  const freight = ["#e0532f", "#f0b23a", "#2c57e6", "#ece6d8", "#2f8f7d"].map((color) => ({ color }));
  m.box([0, 0, -1], [44, 30, 2], { color: "#4a5a50", kind: STONE, amount: 0.5 }); m.box([0, 0, -2.6], [46, 32, 1.4], black); m.box([0, 0, -4], [400, 400, 1], { color: "#1b1f33" });
  const ease = (x: number, a: number, b: number, p: number, q: number) => { let t = Math.min(1, Math.max(0, (x - a) / (b - a))); t = t * t * (3 - 2 * t); return p + (q - p) * t; };
  const lane = (k: number) => (x: number) => (x < 6 ? ease(x, -14, -2, 0, (k - 2.5) * 3.6) : ease(x, 8, 20, (k - 2.5) * 3.6, k === 2 || k === 3 ? 0 : (k - 2.5) * 3.6));
  const at = (f: (x: number) => number, x: number) => [f(x), Math.atan2(f(x + 0.05) - f(x - 0.05), 0.1)] as const;
  for (let k = 0; k < 6; k++) {
    const f = lane(k);
    for (let x = -21.6; x < 21.7; x += 0.62) {
      const [y, a] = at(f, x), l = 0.66 / Math.cos(a);
      m.box([x, y, 0.06], [l, 2, 0.12], { color: "#6b665f", kind: STONE, amount: 0.8 }, a); m.box([x, y, 0.17], [0.24, 1.5, 0.12], tie, a);
      for (const s of [-0.5, 0.5]) m.box([x - Math.sin(a) * s, y + Math.cos(a) * s, 0.3], [l, 0.11, 0.14], steel, a);
    }
  }
  const car = (f: (x: number) => number, x: number, p: Paint, engine = false) => {
    const [y, a] = at(f, x), [c, s] = [Math.cos(a), Math.sin(a)];
    m.box([x, y, 0.62], [2.5, 1.1, 0.4], black, a);
    if (engine) { m.box([x, y, 1.4], [2.6, 1.2, 1.15], p, a); m.box([x - 0.5 * c, y - 0.5 * s, 2.25], [1.1, 1.2, 0.6], p, a); m.box([x + 1.32 * c, y + 1.32 * s, 1.3], [0.06, 0.6, 0.28], lit, a); }
    else { m.box([x, y, 1.4], [2.5, 1.2, 1.15], p, a); m.box([x, y, 2], [2.2, 0.9, 0.08], black, a); }
  };
  [[-1, 4], [3, 3], [-3, 5], [0, 4], [5, 2], [-2, 4]].forEach(([x0, n], k) => { for (let i = 0; i < n; i++) car(lane(k), x0 + i * 2.75, freight[(k + (r() < 0.4 ? i : 0)) % 5], i === n - 1); });
  for (let i = 0; i < 3; i++) car(lane(2), -20 + i * 2.75, freight[2], i === 2);
  const homes: [number, number, V3, string][] = [[-12, 10.5, [5, 4, 3], "#a5574a"], [-5, 12, [4, 3, 4.5], "#8d8fa6"], [-13, -10.5, [6, 4, 2.6], "#b0a184"], [13, 11.8, [5, 3, 3.4], "#a5574a"]];
  for (const [x, y, s, color] of homes) {
    m.box([x, y, s[2] / 2], s, { color }); m.box([x, y, s[2] + 0.15], [s[0] + 0.4, s[1] + 0.4, 0.3], black);
    for (let i = 0; i < s[0] - 1; i++) for (let j = 0; j < Math.max(1, Math.floor(s[2] / 1.3)); j++) m.box([x - s[0] / 2 + 1 + i, y - s[1] / 2 - 0.01, 1 + j * 1.2], [0.5, 0.08, 0.6], r() < 0.7 ? lit : black);
  }
  for (let k = 0; k < 6; k++) {
    const y = lane(k)(-3.5) + 1.15;
    m.box([-3.5, y, 1], [0.1, 0.1, 2], black); m.box([-3.5, y, 2.1], [0.3, 0.3, 0.6], black);
    m.box([-3.67, y, 2.1], [0.08, 0.2, 0.4], { color: k === 2 ? "#4dffae" : "#ff4a30", kind: GLOW, amount: 1.6 });
  }
  const posts: [number, number][] = [[-18, 5], [-18, -5], [0, 13.5], [4, -13], [19, -12]];
  for (const [x, y] of posts) { m.box([x, y, 2.2], [0.14, 0.14, 4.4], black); m.box([x, y, 4.4], [0.9, 0.3, 0.14], lit); }
  for (let i = 0; i < 46; i++) {
    const x = r() * 42 - 21, y = (r() < 0.5 ? -1 : 1) * (11.4 + r() * 2.9), q = 0.5 + r() * 0.45;
    if (homes.some(([a, b]) => Math.abs(x - a) < 4 && Math.abs(y - b) < 3.4)) continue;
    m.cone([x, y, q * 1.6], q, q * 3.2, { color: ["#4a8a5c", "#63a062", "#3a6e55"][i % 3] });
  }
  return {
    batches: m.finish(), sky: ["#252b52", "#141830"], reach: 32, fog: [90, 260],
    sun: { tilt: 52, turn: -40, color: "#b6c2ff", power: 0.95 }, ambient: ["#7f8fe0", "#38305c", 0.42],
    lamps: posts.map(([x, y]) => ({ at: [x, y, 4] as V3, color: "#ffb05c", power: 3.2 })),
    views: [
      { eye: [-40, -48, 44], at: [0, 0, 0], ortho: 37 },
      { eye: [-19, -9, 5], at: [-5, 0.5, 0.8], lens: 36 },
      { eye: [0, -0.1, 60], at: [0, 0, 0], ortho: 42 },
    ],
  };
}

function pinfield(): Scene {
  const m = new Model(), nx = 110, ny = 76;
  for (let i = 0; i < nx * ny; i++) m.prism([((i % nx) - nx / 2) * 0.5, (Math.floor(i / nx) - ny / 2) * 0.5, 0], 0.2, 1, { color: "#ffffff" });
  const batches = m.finish(), a = batches[0].array;
  const ramp = ["#0d1c4d", "#1f4be0", "#b9c6ea", "#f6f1e8"].map(hex), stops = [0, 0.42, 0.74, 1];
  return {
    batches, sky: ["#14182a", "#0e1120"], reach: 34, fog: [50, 90],
    sun: { tilt: 58, turn: 68 - 180, color: "#fff0dc", power: 2.2 }, ambient: ["#9fb4ff", "#23284a", 0.6],
    update(t) {
      for (let i = 0; i < nx * ny; i++) {
        const o = i * 17, x = a[o + 9], y = a[o + 10];
        const p = Math.hypot(x + 11, y - 3), q = Math.hypot(x - 9, y + 6);
        const z = ((1.3 * Math.sin(p * 0.72 - t)) / (1 + p * 0.05) + (1.1 * Math.sin(q * 0.86 - t + 1)) / (1 + q * 0.05) + 2.2) * 0.95;
        a[o + 8] = z + 3; a[o + 11] = (z - 3) / 2; // height, and centre so every pin stands on the same floor
        const v = Math.min(1, Math.max(0, (z - 0.3) / 3.6)), k = v < stops[1] ? 0 : v < stops[2] ? 1 : 2, f = (v - stops[k]) / (stops[k + 1] - stops[k]);
        for (let c = 0; c < 3; c++) a[o + 12 + c] = ramp[k][c] + (ramp[k + 1][c] - ramp[k][c]) * f;
      }
    },
    views: [
      { eye: [-20, -24, 15], at: [0, -2, 0], lens: 44 },
      { eye: [0, -0.1, 60], at: [0, 0, 0], ortho: 44 },
      { eye: [6, -17, 6.4], at: [-2, 2, 1.4], lens: 46 },
    ],
  };
}

const makers = { standpoint, stillwater, "low-tide": lowTide, offcut, switchyard, pinfield };
export type SceneName = keyof typeof makers;
const built = new Map<SceneName, Scene>();
/** Scenes are built the first time something needs them, then reused. */
export function getScene(name: SceneName) {
  if (!built.has(name)) built.set(name, makers[name]());
  return built.get(name)!;
}
