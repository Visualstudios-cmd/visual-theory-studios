import type { ReactNode } from "react";

/** The Common Press set. Six inks, six shapes, plain SVG. Each poster is 420 x 600. */
const C = { b: "#1f49d6", w: "#efe9dd", k: "#191a1c", r: "#e2552f", y: "#eab541", g: "#2f7d68" };
const n = (count: number) => Array.from({ length: count }, (_, i) => i);
const bg = (fill: string) => <rect width="420" height="600" fill={fill} />;

const posters: ReactNode[] = [
  <>{bg(C.b)}{n(7).map((i) => <circle key={i} cx="210" cy={165 + i * 45} r={150 - i * 18} fill={i % 2 ? C.b : C.w} />)}</>,
  <>{bg(C.w)}{n(26).map((i) => <rect key={i} x="30" y={30 + i * 21} width={Math.round(360 * Math.abs(Math.sin(i * 0.24 + 0.3)))} height={3 + i * 0.55} fill={C.k} />)}</>,
  <>{bg(C.r)}<path d="M0 600V300L210 90 420 300V600Z" fill={C.k} /><path d="M0 600V450L210 240 420 450V600Z" fill={C.w} /><path d="M0 600 210 390 420 600Z" fill={C.r} /></>,
  <>{bg(C.y)}{n(12).map((i) => { const c = i % 3, r = Math.floor(i / 3); return <path key={i} transform={`translate(${30 + c * 120} ${60 + r * 120}) rotate(${((r * c + r) % 4) * 90} 60 60)`} d="M0 0H120A120 120 0 0 1 0 120Z" fill={(r + c) % 3 ? C.k : C.w} />; })}</>,
  <>{bg(C.k)}<circle cx="300" cy="210" r="120" fill={C.r} /><rect x="30" y="210" width="270" height="360" fill={C.w} /><circle cx="165" cy="390" r="90" fill={C.b} /></>,
  <>{bg(C.g)}{n(6).map((i) => <path key={i} d={`M${i * 70} 600 ${i * 70 + 35} 0h35L${i * 70 + 35} 600Z`} fill={C.w} />)}<circle cx="210" cy="300" r="105" fill={C.y} /></>,
];

function Poster({ i, x, y, r = 0 }: { i: number; x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r} 210 300)`}>
      <rect x="14" y="18" width="420" height="600" fill="#000" opacity=".22" />
      {posters[i]}
    </g>
  );
}

const floor = [[1, -1190, -330, 3], [3, -700, -420, -2], [5, -210, -330, 2], [0, 280, -420, -3], [2, 770, -330, 2], [4, -1190, 350, -2], [2, -700, 270, 3], [0, -210, 350, -2], [1, 280, 270, 2], [3, 770, 350, -3], [5, -700, -1090, 2], [4, 280, -1090, -2], [1, -210, -1010, -1], [0, 770, -1010, 3], [5, 1260, -420, -2], [4, 1260, 270, 2], [2, -1680, -420, 2], [3, -1680, 270, -2]];

/** 0: sheets across a floor. 1: the set in a row. 2: up close. */
export function Posters({ view = 0, alt }: { view?: number; alt: string }) {
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label={alt} className="absolute inset-0 h-full w-full bg-[#b9b5ad]">
      {view === 1
        ? n(6).map((i) => <g key={i} transform={`translate(${62 + i * 250} ${i % 2 ? 390 : 270}) scale(.54)`}><Poster i={i} x={0} y={0} /></g>)
        : (
          <g transform={view === 2 ? "translate(760 520) matrix(1.02 -.36 .5 .72 0 0)" : "translate(800 480) matrix(.56 -.2 .28 .42 0 0)"}>
            {floor.map(([i, x, y, r], k) => <Poster key={k} i={i} x={x} y={y} r={r} />)}
          </g>
        )}
    </svg>
  );
}
