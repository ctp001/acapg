// Nét chữ "thư phòng" viết tay: toạ độ trong khung 920 x 300, chân chữ ở y = 200, thân chữ cao 80,
// nét móc lên tới y = 34 và xuống tới y = 284. Mỗi nét là một chuỗi điểm, làm mượt bằng Catmull-Rom
// rồi vẽ bằng ngòi bút xiên (xem veNet). Hai chữ là hai nét liền; dấu, móc và nét gạch là nét riêng.

export type Diem = { x: number; y: number };
export type Net = { ma: string; ngoi: number; giay: number; dau: boolean; diem: Diem[]; phi: number[] };

export const KHUNG = { w: 920, h: 300 };

const THO: { ma: string; ngoi: number; giay: number; dau: boolean; p: string }[] = [
  // t, h, u liền một nét
  { ma: "thu", ngoi: 13, giay: 1.35, dau: true, p: "12,200 34,184 56,142 70,92 77,42 71,108 67,168 73,197 92,202 112,182 130,138 147,90 157,52 153,34 142,42 136,90 133,150 131,201 134,174 145,138 164,120 179,130 181,162 181,189 192,203 208,193 222,162 231,122 228,162 231,190 246,203 264,192 276,158 281,120 278,162 282,192 296,203 314,194 330,176" },
  // p, h, o, n, g liền một nét
  { ma: "phong", ngoi: 13, giay: 2.35, dau: true, p: "356,206 380,186 401,138 411,114 408,170 403,232 398,284 405,236 410,176 415,146 435,122 461,119 476,142 470,176 446,197 420,193 437,203 466,200 489,180 507,138 524,90 534,52 530,34 519,42 513,90 510,150 508,201 511,174 522,138 541,120 556,130 558,162 558,189 569,203 586,193 606,164 638,126 622,118 604,134 599,164 610,195 634,202 656,186 665,156 656,133 638,121 654,132 676,130 694,118 700,130 698,166 696,201 700,170 714,134 733,120 748,130 750,162 750,189 761,203 778,192 800,160 842,126 822,119 804,136 799,168 808,195 828,198 845,178 854,122 852,180 847,240 833,281 813,279 815,252 840,224 872,198" },
  { ma: "ngang-t", ngoi: 12, giay: 0.3, dau: false, p: "40,101 72,94 112,90" },
  { ma: "moc", ngoi: 9, giay: 0.22, dau: false, p: "281,124 297,120 306,107 300,95" },
  { ma: "huyen", ngoi: 11, giay: 0.18, dau: false, p: "612,76 626,86 642,100" },
  { ma: "gach", ngoi: 5, giay: 1, dau: false, p: "34,250 130,244 300,248 520,258 720,262 846,254 902,234 908,218 896,216" },
];

/** Độ nghiêng của chữ, như tay phải viết. */
const NGHIENG = 0.13;

/** Catmull-Rom qua mọi điểm, lấy mẫu khoảng một đơn vị một điểm. */
function muot(p: Diem[]): Diem[] {
  const ra: Diem[] = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], d = p[i + 2] ?? c;
    const n = Math.max(2, Math.ceil(Math.hypot(c.x - b.x, c.y - b.y)));
    for (let j = 1; j <= n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const f = (k: "x" | "y") => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3);
      ra.push({ x: f("x"), y: f("y") });
    }
  }
  return ra;
}

/** Phí thời gian cộng dồn: tay chậm lại ở chỗ cua gắt. */
function tinhPhi(d: Diem[]): number[] {
  const phi = [0];
  for (let i = 1; i < d.length; i++) {
    const a = d[i - 1], b = d[i], c = d[i + 1] ?? b;
    let g = Math.abs(Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x));
    if (g > Math.PI) g = 2 * Math.PI - g;
    phi.push(phi[i - 1] + Math.hypot(b.x - a.x, b.y - a.y) * (1 + (c === b ? 0 : g) * 9));
  }
  return phi;
}

export const NET: Net[] = THO.map(({ p, ...r }) => {
  const diem = muot(p.split(" ").map((s) => { const [x, y] = s.split(",").map(Number); return { x: x + 2 + (200 - y) * NGHIENG, y }; }));
  return { ...r, diem, phi: tinhPhi(diem) };
});

/** Chỉ số mẫu ứng với phần thời gian t (0..1). */
export function chiSo(n: Net, t: number) {
  const dich = n.phi[n.phi.length - 1] * Math.min(1, Math.max(0, t));
  let a = 0, b = n.phi.length - 1;
  while (a < b) { const m = (a + b) >> 1; if (n.phi[m] < dich) a = m + 1; else b = m; }
  return a;
}

const GOC = Math.SQRT1_2;
/** Vẽ một đoạn nét bằng ngòi xiên -45 độ: đi dọc ngòi thì mảnh, đi ngang ngòi thì đậm. */
export function veDoan(c: CanvasRenderingContext2D, d: Diem[], tu: number, den: number, ngoi: number) {
  // hai đầu nét chữ thu ngòi lại cho gọn vào chấm mực; đoạn vẽ tay ngắn thì giữ nguyên bề rộng
  const n = d.length - 1, be = (i: number) => (n < 20 ? 1 : Math.min(1, i / 6, (n - i) / 6)) * (ngoi / 2) * GOC;
  c.lineWidth = 2; c.lineCap = c.lineJoin = "round"; // viền tròn theo mép ngòi: đầu nét không còn gờ nhọn
  for (let i = Math.max(1, tu + 1); i <= den; i++) {
    const j = Math.max(tu, i - 2), a = d[j], b = d[i], p = be(j), q = be(i); // gối nhau một mẫu để không hở khe
    c.beginPath(); c.moveTo(a.x + p, a.y - p); c.lineTo(b.x + q, b.y - q); c.lineTo(b.x - q, b.y + q); c.lineTo(a.x - p, a.y + p); c.closePath(); c.fill(); c.stroke();
  }
}
export function chamMuc(c: CanvasRenderingContext2D, p: Diem, r: number) {
  c.beginPath(); c.arc(p.x, p.y, r, 0, Math.PI * 2); c.fill();
}
