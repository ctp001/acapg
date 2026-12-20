import type { ReactNode } from "react";
import type { MaHinh } from "@/lib/apcalc/types";

// Hình minh hoạ ý nghĩa hình học cho bài giảng AP Calc: vẽ bằng SVG từ chính hàm số (lấy mẫu điểm),
// nét mực xanh cổ vịt cho đồ thị, đỏ son cho phần cần nhìn, đồng cho nhãn. Màu lấy từ class trong apcalc.css.
const W = 320, H = 200, L = 28, B = 172, R = 304, T = 16;

type Khung = { x0: number; x1: number; y0: number; y1: number };
const toaDo = (k: Khung) => ({
  X: (x: number) => L + ((x - k.x0) / (k.x1 - k.x0)) * (R - L),
  Y: (y: number) => B - ((y - k.y0) / (k.y1 - k.y0)) * (B - T),
});
const duong = (k: Khung, f: (x: number) => number, a = k.x0, b = k.x1, n = 80) => {
  const { X, Y } = toaDo(k);
  let d = "";
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; d += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(f(x)).toFixed(1)}`; }
  return d;
};
const vung = (k: Khung, tren: (x: number) => number, duoi: (x: number) => number, a: number, b: number, n = 60) => {
  const { X, Y } = toaDo(k);
  let d = `M${X(a)} ${Y(duoi(a))}`;
  for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; d += `L${X(x).toFixed(1)} ${Y(tren(x)).toFixed(1)}`; }
  for (let i = n; i >= 0; i--) { const x = a + ((b - a) * i) / n; d += `L${X(x).toFixed(1)} ${Y(duoi(x)).toFixed(1)}`; }
  return d + "Z";
};

function Truc({ k }: { k: Khung }) {
  const { X, Y } = toaDo(k);
  const y0 = Math.min(Math.max(0, k.y0), k.y1), x0 = Math.min(Math.max(0, k.x0), k.x1);
  return (
    <g className="ac-h-truc">
      <path d={`M${L - 8} ${Y(y0)}H${R + 8}`} />
      <path d={`M${X(x0)} ${B + 8}V${T - 8}`} />
    </g>
  );
}
const Nhan = ({ x, y, children, giua }: { x: number; y: number; children: string; giua?: boolean }) => (
  <text x={x} y={y} className="ac-h-nhan" textAnchor={giua ? "middle" : "start"}>{children}</text>
);

export function HinhCalc({ ma }: { ma: MaHinh }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="ac-hinh" role="img" aria-label={MO_TA[ma]}>
      {VE[ma]?.() ?? null}
    </svg>
  );
}

const MO_TA: Record<MaHinh, string> = {
  "gioi-han": "A curve with a hole at x = c; both sides approach the same height L.",
  ivt: "A continuous curve from below a horizontal line to above it crosses the line.",
  "cat-tuyen": "Secant lines through a fixed point rotate toward the tangent line as the second point approaches.",
  "khong-kha-vi": "A graph with a corner where no single tangent line exists.",
  chuoi: "Two gears: the composite rate is the product of the rates.",
  "tuyen-tinh": "A tangent line hugging a curve near the point of tangency.",
  mvt: "A secant line and a parallel tangent line between its endpoints.",
  "dau-dao-ham": "A velocity graph: speeding up away from the axis, slowing down toward it.",
  lom: "Concave up and concave down arcs meeting at an inflection point.",
  riemann: "Left Riemann rectangles under a rising curve.",
  "tich-luy": "Area under a curve from a to x, swept by a moving vertical edge.",
  "trung-binh": "The area under a curve equals a rectangle whose height is the average value.",
  "truong-huong": "A slope field with a solution curve following the segments.",
  "tang-truong": "An exponential growth curve steepening as it rises.",
  "dien-tich-giua": "The region between two curves with one vertical strip.",
  dia: "A disc slice of a solid of revolution.",
  "mat-cat": "Square cross sections standing on a base region.",
};

const VE: Partial<Record<MaHinh, () => ReactNode>> = {
  "gioi-han": () => {
    const k = { x0: -0.5, x1: 4, y0: -0.5, y1: 4 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 0.25 * (x - 2) ** 2 + 1.5 + 0.3 * x;
    const L0 = f(2);
    return (<>
      <Truc k={k} />
      <path className="ac-h-phu" d={`M${X(0)} ${Y(L0)}H${X(2)}V${Y(0)}`} />
      <path className="ac-h-duong" d={duong(k, f, 0.1, 3.8)} />
      <circle className="ac-h-lo" cx={X(2)} cy={Y(L0)} r="4.5" />
      <circle className="ac-h-cham" cx={X(2)} cy={Y(L0 + 1.2)} r="4" />
      <path className="ac-h-mui" d={`M${X(1.2)} ${Y(f(1.2)) - 10}l18 6`} /><path className="ac-h-mui" d={`M${X(2.8)} ${Y(f(2.8)) - 10}l-18 4`} />
      <Nhan x={X(2) - 4} y={B + 14}>c</Nhan><Nhan x={L - 4} y={Y(L0) - 6}>L</Nhan><Nhan x={X(2) + 8} y={Y(L0 + 1.2) + 4}>f(c)</Nhan>
    </>);
  },
  ivt: () => {
    const k = { x0: -0.3, x1: 4.3, y0: -2, y1: 3 }; const { X, Y } = toaDo(k);
    const f = (x: number) => -1.6 + 0.9 * x + 0.5 * Math.sin(2 * x);
    return (<>
      <Truc k={k} />
      <path className="ac-h-phu" d={`M${L} ${Y(0.8)}H${R}`} />
      <path className="ac-h-duong" d={duong(k, f, 0.3, 3.9)} />
      <circle className="ac-h-cham" cx={X(0.3)} cy={Y(f(0.3))} r="4" /><circle className="ac-h-cham" cx={X(3.9)} cy={Y(f(3.9))} r="4" />
      <circle className="ac-h-son" cx={X(2.72)} cy={Y(f(2.72))} r="5" />
      <Nhan x={R - 22} y={Y(0.8) - 6}>N</Nhan><Nhan x={X(0.3) - 4} y={B + 14}>a</Nhan><Nhan x={X(3.9) - 4} y={B + 14}>b</Nhan><Nhan x={X(2.72) - 4} y={B + 14}>c</Nhan>
    </>);
  },
  "cat-tuyen": () => {
    const k = { x0: -0.3, x1: 4, y0: -0.5, y1: 4 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 0.22 * x * x + 0.4;
    const a = 1.2, ln = (m: number) => (x: number) => f(a) + m * (x - a);
    return (<>
      <Truc k={k} />
      {[3.6, 2.8, 2.1].map((b, i) => <path key={b} className="ac-h-phu" style={{ opacity: 0.35 + i * 0.2 }} d={duong(k, ln((f(b) - f(a)) / (b - a)), 0, 3.9, 2)} />)}
      <path className="ac-h-son-net" d={duong(k, ln(0.44 * a), 0, 3.9, 2)} />
      <path className="ac-h-duong" d={duong(k, f, 0, 3.9)} />
      <circle className="ac-h-son" cx={X(a)} cy={Y(f(a))} r="4.5" />
      <Nhan x={X(a) - 4} y={B + 14}>a</Nhan><Nhan x={R - 70} y={Y(f(3.6)) + 18}>secants</Nhan><Nhan x={X(0.1)} y={Y(ln(0.44 * a)(0.1)) + 18}>tangent</Nhan>
    </>);
  },
  chuoi: () => {
    const rang = (cx: number, cy: number, r: number, n: number) => {
      let d = ""; for (let i = 0; i < n * 2; i++) { const g = (Math.PI * i) / n; const rr = i % 2 ? r : r + 7; d += `${i ? "L" : "M"}${(cx + rr * Math.cos(g)).toFixed(1)} ${(cy + rr * Math.sin(g)).toFixed(1)}`; } return d + "Z";
    };
    return (<>
      <path className="ac-h-banh" d={rang(78, 100, 44, 18)} /><circle className="ac-h-truc-banh" cx="78" cy="100" r="8" />
      <path className="ac-h-banh ac-h-banh--2" d={rang(166, 92, 30, 12)} /><circle className="ac-h-truc-banh" cx="166" cy="92" r="6" />
      <path className="ac-h-banh" d={rang(236, 104, 22, 9)} /><circle className="ac-h-truc-banh" cx="236" cy="104" r="5" />
      <Nhan x={78} y={178} giua>x</Nhan><Nhan x={166} y={178} giua>u = g(x)</Nhan><Nhan x={250} y={178} giua>y = f(u)</Nhan>
      <Nhan x={160} y={28} giua>dy/dx = dy/du · du/dx</Nhan>
    </>);
  },
  "tuyen-tinh": () => {
    const k = { x0: -0.3, x1: 4, y0: -0.5, y1: 4 }; const { X, Y } = toaDo(k);
    const f = (x: number) => Math.sqrt(x) * 1.6; const a = 1.6, m = 0.8 / Math.sqrt(a);
    return (<>
      <Truc k={k} />
      <path className="ac-h-son-net" d={duong(k, (x) => f(a) + m * (x - a), 0, 3.9, 2)} />
      <path className="ac-h-duong" d={duong(k, f, 0.01, 3.9)} />
      <circle className="ac-h-son" cx={X(a)} cy={Y(f(a))} r="4.5" />
      <path className="ac-h-phu" d={`M${X(3)} ${Y(f(3))}V${Y(f(a) + m * (3 - a))}`} />
      <Nhan x={X(3) + 6} y={(Y(f(3)) + Y(f(a) + m * (3 - a))) / 2 + 4}>error</Nhan><Nhan x={X(a) - 4} y={B + 14}>a</Nhan><Nhan x={X(0.2)} y={Y(f(a) + m * (0.2 - a)) - 8}>L(x)</Nhan>
    </>);
  },
  mvt: () => {
    const k = { x0: -0.3, x1: 4.3, y0: -0.5, y1: 4 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 1 + 0.9 * x - 0.15 * x * x + 0.6 * Math.sin(1.4 * x);
    const a = 0.4, b = 3.8, m = (f(b) - f(a)) / (b - a);
    let c = a, tot = 1e9; for (let x = a; x <= b; x += 0.001) { const d = Math.abs((f(x + 1e-4) - f(x)) / 1e-4 - m); if (d < tot && x > 1.2) { tot = d; c = x; } }
    return (<>
      <Truc k={k} />
      <path className="ac-h-phu" d={duong(k, (x) => f(a) + m * (x - a), a, b, 2)} />
      <path className="ac-h-son-net" d={duong(k, (x) => f(c) + m * (x - c), c - 1.2, c + 1.2, 2)} />
      <path className="ac-h-duong" d={duong(k, f, 0.1, 4)} />
      <circle className="ac-h-cham" cx={X(a)} cy={Y(f(a))} r="4" /><circle className="ac-h-cham" cx={X(b)} cy={Y(f(b))} r="4" /><circle className="ac-h-son" cx={X(c)} cy={Y(f(c))} r="4.5" />
      <Nhan x={X(a) - 4} y={B + 14}>a</Nhan><Nhan x={X(b) - 4} y={B + 14}>b</Nhan><Nhan x={X(c) - 4} y={B + 14}>c</Nhan>
    </>);
  },
  "dau-dao-ham": () => {
    const k = { x0: 0, x1: 6.3, y0: -2.2, y1: 2.2 }; const { X, Y } = toaDo(k);
    const v = (t: number) => 2 * Math.sin(t);
    return (<>
      <path className="ac-h-to" d={vung(k, v, () => 0, 0, Math.PI / 2)} />
      <path className="ac-h-to-son" d={vung(k, v, () => 0, Math.PI / 2, Math.PI)} />
      <path className="ac-h-to" d={vung(k, () => 0, v, Math.PI, 1.5 * Math.PI)} />
      <path className="ac-h-to-son" d={vung(k, () => 0, v, 1.5 * Math.PI, 2 * Math.PI)} />
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, v, 0, 6.28)} />
      <Nhan x={X(0.25)} y={Y(2.05)}>speeding up</Nhan><Nhan x={X(2.1)} y={Y(-1.6)}>slowing down</Nhan><Nhan x={R - 12} y={Y(0) - 6}>t</Nhan>
    </>);
  },
  lom: () => {
    const k = { x0: -2.2, x1: 2.2, y0: -2.4, y1: 2.4 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 0.5 * x ** 3 - 1.2 * x;
    return (<>
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, f, -2.1, 0)} />
      <path className="ac-h-son-net" d={duong(k, f, 0, 2.1)} />
      <circle className="ac-h-cham" cx={X(0)} cy={Y(0)} r="4.5" />
      <Nhan x={X(-2)} y={Y(1.9)}>concave down</Nhan><Nhan x={X(0.6)} y={Y(-1.9)}>concave up</Nhan><Nhan x={X(0) + 8} y={Y(0) - 8}>inflection</Nhan>
    </>);
  },
  riemann: () => {
    const k = { x0: -0.2, x1: 4.2, y0: -0.3, y1: 4 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 0.8 + 0.18 * x * x;
    const n = 6, a = 0.3, b = 3.9, dx = (b - a) / n;
    return (<>
      {Array.from({ length: n }, (_, i) => { const x = a + i * dx; return <rect key={i} className="ac-h-cot" x={X(x)} y={Y(f(x))} width={X(x + dx) - X(x)} height={Y(0) - Y(f(x))} />; })}
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, f, 0, 4)} />
      <Nhan x={X(a) - 4} y={B + 14}>a</Nhan><Nhan x={X(b) - 4} y={B + 14}>b</Nhan><Nhan x={X(a + 2 * dx) + 4} y={Y(f(a + 2 * dx)) - 6}>Δx</Nhan>
    </>);
  },
  "tich-luy": () => {
    const k = { x0: -0.2, x1: 4.2, y0: -0.3, y1: 3 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 1.2 + 0.7 * Math.sin(1.3 * x) + 0.2 * x;
    return (<>
      <path className="ac-h-to" d={vung(k, f, () => 0, 0.4, 2.8)} />
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, f, 0, 4)} />
      <path className="ac-h-son-net" d={`M${X(2.8)} ${Y(0)}V${Y(f(2.8))}`} />
      <Nhan x={X(0.4) - 4} y={B + 14}>a</Nhan><Nhan x={X(2.8) - 4} y={B + 14}>x</Nhan><Nhan x={X(1.1)} y={Y(0.6)}>g(x)</Nhan><Nhan x={X(2.8) + 6} y={Y(f(2.8) / 2)}>f(x)</Nhan>
    </>);
  },
  "trung-binh": () => {
    const k = { x0: -0.2, x1: 4.2, y0: -0.3, y1: 3 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 1.2 + 0.7 * Math.sin(1.3 * x) + 0.2 * x;
    const a = 0.4, b = 3.6; let s = 0; const n = 400; for (let i = 0; i < n; i++) s += f(a + ((i + 0.5) * (b - a)) / n); const tb = s / n;
    return (<>
      <path className="ac-h-to" d={vung(k, f, () => 0, a, b)} />
      <Truc k={k} />
      <rect className="ac-h-trung-binh" x={X(a)} y={Y(tb)} width={X(b) - X(a)} height={Y(0) - Y(tb)} />
      <path className="ac-h-duong" d={duong(k, f, 0, 4)} />
      <Nhan x={X(a) - 4} y={B + 14}>a</Nhan><Nhan x={X(b) - 4} y={B + 14}>b</Nhan><Nhan x={X(b) + 6} y={Y(tb) + 4}>f avg</Nhan>
    </>);
  },
  "truong-huong": () => {
    const k = { x0: -3, x1: 3, y0: -2, y1: 2 }; const { X, Y } = toaDo(k);
    const F = (x: number, y: number) => x - y;
    const seg: string[] = [];
    for (let x = -2.5; x <= 2.5; x += 0.5) for (let y = -1.5; y <= 1.5; y += 0.5) {
      const m = F(x, y), dx = 0.17 / Math.sqrt(1 + m * m);
      seg.push(`M${X(x - dx).toFixed(1)} ${Y(y - m * dx).toFixed(1)}L${X(x + dx).toFixed(1)} ${Y(y + m * dx).toFixed(1)}`);
    }
    const nghiem = (x: number) => x - 1 + 1.2 * Math.exp(-(x + 2.5));
    return (<>
      <Truc k={k} />
      <path className="ac-h-vach" d={seg.join("")} />
      <path className="ac-h-son-net" d={duong(k, nghiem, -2.8, 2.9)} />
      <Nhan x={X(1.6)} y={Y(1.9)}>dy/dx = x − y</Nhan>
    </>);
  },
  "tang-truong": () => {
    const k = { x0: -0.2, x1: 4.2, y0: -0.3, y1: 5 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 0.6 * Math.exp(0.5 * x);
    return (<>
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, f, 0, 4.1)} />
      {[1, 2.5, 3.7].map((a) => <path key={a} className="ac-h-son-net" d={duong(k, (x) => f(a) + 0.5 * f(a) * (x - a), a - 0.4, a + 0.4, 2)} />)}
      <Nhan x={X(0.2)} y={Y(4.5)}>y = y₀e^(kt)</Nhan><Nhan x={R - 12} y={Y(0) - 6}>t</Nhan>
    </>);
  },
  "dien-tich-giua": () => {
    const k = { x0: -0.2, x1: 1.2, y0: -0.15, y1: 1.15 }; const { X, Y } = toaDo(k);
    const f = (x: number) => Math.sqrt(Math.max(x, 0)), g = (x: number) => x * x;
    return (<>
      <path className="ac-h-to" d={vung(k, f, g, 0, 1)} />
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, f, 0, 1.1)} /><path className="ac-h-duong ac-h-duong--2" d={duong(k, g, 0, 1.08)} />
      <rect className="ac-h-dai" x={X(0.55)} y={Y(f(0.55))} width={X(0.6) - X(0.55)} height={Y(g(0.55)) - Y(f(0.55))} />
      <Nhan x={X(0.62) + 4} y={Y(0.6)}>top − bottom</Nhan><Nhan x={X(1.02)} y={Y(1.06)}>y = √x</Nhan><Nhan x={X(0.88)} y={Y(0.55)}>y = x²</Nhan>
    </>);
  },
  dia: () => {
    const k = { x0: -0.3, x1: 4.3, y0: -2.3, y1: 2.3 }; const { X, Y } = toaDo(k);
    const f = (x: number) => 0.4 + 0.5 * Math.sqrt(x) + 0.1 * x;
    const a = 2.4, rr = Y(0) - Y(f(a));
    return (<>
      <path className="ac-h-to" d={vung(k, f, (x) => -f(x), 0, 4)} />
      <Truc k={k} />
      <path className="ac-h-duong" d={duong(k, f, 0, 4)} /><path className="ac-h-duong ac-h-duong--2" d={duong(k, (x) => -f(x), 0, 4)} />
      <ellipse className="ac-h-dia" cx={X(a)} cy={Y(0)} rx="9" ry={rr} />
      <path className="ac-h-son-net" d={`M${X(a)} ${Y(0)}V${Y(f(a))}`} />
      <Nhan x={X(a) + 14} y={Y(f(a) / 2)}>R(x)</Nhan><Nhan x={X(a) - 6} y={B + 14}>dx</Nhan>
    </>);
  },
};
