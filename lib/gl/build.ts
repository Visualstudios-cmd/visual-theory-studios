import { hex, type V3 } from "./math";

/** Surface types understood by the shader. */
export const PLAIN = 0, STONE = 1, WOOD = 2, GLOW = 3;
export type Paint = { color: string; kind?: number; amount?: number };
type Shape = "box" | "prism" | "cone";

/** 17 floats per instance: three basis columns, position, colour, kind, amount. */
export class Batch {
  data: number[] = [];
  array = new Float32Array();
  constructor(public shape: Shape | Float32Array) {}
  get count() { return this.array.length / 17; }
}

export class Model {
  boxes = new Batch("box");
  prisms = new Batch("prism");
  cones = new Batch("cone");
  custom: Batch[] = [];

  private add(b: Batch, c: V3, s: V3, p: Paint, rz = 0, rx = 0) {
    const [cz, sz, cx, sx] = [Math.cos(rz), Math.sin(rz), Math.cos(rx), Math.sin(rx)];
    b.data.push(
      cz * s[0], sz * s[0], 0,
      -sz * cx * s[1], cz * cx * s[1], sx * s[1],
      sz * sx * s[2], -cz * sx * s[2], cx * s[2],
      ...c, ...hex(p.color), p.kind ?? PLAIN, p.amount ?? 1,
    );
  }
  box(c: V3, s: V3, p: Paint, rz = 0, rx = 0) { this.add(this.boxes, c, s, p, rz, rx); }
  /** Upright eight-sided pin, radius r. */
  prism(c: V3, r: number, h: number, p: Paint) { this.add(this.prisms, c, [r * 2, r * 2, h], p); }
  cone(c: V3, r: number, h: number, p: Paint) { this.add(this.cones, c, [r * 2, r * 2, h], p); }
  /** Triangles with normals, six floats per vertex, already in world space. */
  mesh(tris: Float32Array, p: Paint) {
    const b = new Batch(tris);
    this.add(b, [0, 0, 0], [1, 1, 1], p);
    this.custom.push(b);
  }
  finish() {
    const all = [this.boxes, this.prisms, this.cones, ...this.custom].filter((b) => b.data.length);
    for (const b of all) { b.array = new Float32Array(b.data); b.data = []; }
    return all;
  }
}

function flat(faces: V3[][]) {
  const out: number[] = [];
  for (const f of faces) {
    const [a, b, c] = f;
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(...n) || 1;
    for (let i = 1; i < f.length - 1; i++) for (const p of [f[0], f[i], f[i + 1]]) out.push(...p, n[0] / l, n[1] / l, n[2] / l);
  }
  return new Float32Array(out);
}

export const shapes: Record<Shape, Float32Array> = (() => {
  const h = 0.5;
  const q = (f: (a: number, b: number) => V3): V3[] => [f(-h, -h), f(h, -h), f(h, h), f(-h, h)];
  const box = flat([
    q((a, b) => [a, b, h]), q((a, b) => [b, a, -h]), q((a, b) => [h, a, b]),
    q((a, b) => [-h, b, a]), q((a, b) => [b, h, a]), q((a, b) => [a, -h, b]),
  ]);
  const ring = (n: number, z: number) => Array.from({ length: n }, (_, i): V3 => [Math.cos((i * 2 * Math.PI) / n) * h, Math.sin((i * 2 * Math.PI) / n) * h, z]);
  const a = ring(8, -h), b = ring(8, h), c = ring(7, -h);
  const prism = flat([b, ...a.map((p, i) => [p, a[(i + 1) % 8], b[(i + 1) % 8], b[i]])]);
  const cone = flat(c.map((p, i) => [p, c[(i + 1) % 7], [0, 0, h] as V3]));
  return { box, prism, cone };
})();

/** Ear clipping, for the few outlines that are not convex. */
function triangulate(p: number[][]) {
  const idx = p.map((_, i) => i), out: number[][] = [];
  const area = (a: number[], b: number[], c: number[]) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  let guard = 200;
  while (idx.length > 2 && guard--) {
    for (let i = 0; i < idx.length; i++) {
      const [a, b, c] = [idx[(i + idx.length - 1) % idx.length], idx[i], idx[(i + 1) % idx.length]];
      if (area(p[a], p[b], p[c]) < 1e-6 && idx.length > 3) continue;
      if (idx.some((k) => k !== a && k !== b && k !== c && area(p[a], p[b], p[k]) > 1e-6 && area(p[b], p[c], p[k]) > 1e-6 && area(p[c], p[a], p[k]) > 1e-6)) continue;
      out.push([a, b, c]);
      idx.splice(i, 1);
      break;
    }
  }
  return out;
}

/**
 * Push a flat outline to depth `s` along the rays from a viewpoint at (0, -dist, 0),
 * and give it thickness `t` along the same rays. From that viewpoint its outline never changes.
 */
export function shard(outline: number[], dist: number, s: number, t: number) {
  const pts: number[][] = [];
  for (let i = 0; i < outline.length; i += 2) pts.push([outline[i] - 9.75, outline[i + 1] - 5]);
  // Grow each piece a hair so no light shows through the cuts when they line up.
  const mid = [0, 1].map((k) => pts.reduce((a, p) => a + p[k], 0) / pts.length);
  for (const p of pts) for (const k of [0, 1]) p[k] += Math.sign(p[k] - mid[k]) * 0.012;
  const at = (p: number[], k: number): V3 => [p[0] * k, -dist + dist * k, p[1] * k];
  const tri = triangulate(pts);
  return flat([
    ...tri.map(([a, b, c]) => [at(pts[a], s), at(pts[b], s), at(pts[c], s)]),
    ...tri.map(([a, b, c]) => [at(pts[c], s + t), at(pts[b], s + t), at(pts[a], s + t)]),
    ...pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return [at(p, s), at(p, s + t), at(q, s + t), at(q, s)]; }),
  ]);
}
