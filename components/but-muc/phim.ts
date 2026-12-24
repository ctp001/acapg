// Đoạn mở màn 10 giây của trang chủ. Cả phim là một hàm của thời gian t: cho t nào vẽ ra đúng khung đó,
// nên chạy theo đồng hồ hay tua từng khung để xuất video đều ra một kết quả. Không có số ngẫu nhiên lúc vẽ.
//
// Sáu nhịp: nhúng mực (0–1,6) · viết "thư" (–3,6) · viết "phòng", máy lùi (–5,7) · bỏ dấu rồi đứng lại (–7,0)
//           · gạch chân, đèn bừng, đồ vật hạ xuống bàn (–8,4) · trang chủ hiện đủ và đứng yên (–10).
// Cảnh quay là chính trang chủ: máy quay chỉ là phép dời và phóng, khung cuối trùng khít trang thật.
import { chiSo, NET, type Diem } from "./chu";

export const GIAY_PHIM = 10;
type Canh = {
  W: number; H: number; caoTrang: number;
  chu: { x: number; y: number; w: number; h: number };
  lo: { x: number; y: number; w: number; sau: number };
  diemChu: (i: number, k: number) => Diem;
  veNet: (i: number, den: number) => void;
  goc: HTMLElement;
};
export type TuThe = { d: Diem; nang: number; nghieng: number; cat?: number };

const kep = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const doan = (t: number, a: number, b: number) => kep((t - a) / (b - a));
const tron = (a: number, b: number, p: number) => a + (b - a) * p;
const sin2 = (p: number) => 0.5 - Math.cos(Math.PI * p) / 2;
const vaoRa = (p: number) => (p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2);
const raNhanh = (p: number) => (p >= 1 ? 1 : 1 - 2 ** (-10 * p));
const vao = (p: number) => p ** 3;
const ra = (p: number) => 1 - (1 - p) ** 3;

/** Lịch của bút: mỗi nét chữ bắt đầu và kết thúc lúc nào. Thứ tự theo NET: thu, phong, ngang-t, moc, huyen, gach. */
export const LICH: [number, number][] = [[2.3, 3.5], [3.72, 5.65], [5.9, 6.02], [6.16, 6.27], [6.42, 6.52], [7.0, 7.5]];
/** Lúc sáu vật chạm mặt bàn (chạm sau khi thả 0,24 giây). */
export const THA_VAT = (i: number) => 7.52 + i * 0.075;
const ROI = 0.24;

export function lapPhim(c: Canh) {
  const { W, H, chu, lo, goc } = c;
  const $$ = (s: string) => [...goc.querySelectorAll<HTMLElement | SVGElement>(s)];
  const canh = $$(".bm-dau-trang, .bm-lop-but"), nhan = $$(".bm-ban .bm-ten"), vat = $$(".bm-ban li:not(.bm-o-lo) .bm-vat svg"), doi = $$(".bm-doi"), kt = $$("[data-chao] .bm-kt");
  const quang = goc.querySelector<HTMLElement>(".bm-quang")!, loe = goc.querySelector<HTMLElement>(".bm-loe")!, bui = goc.querySelector<HTMLCanvasElement>(".bm-bui")!;
  const gon = goc.querySelector<SVGElement>(".bm-gon")!, giot = goc.querySelector<HTMLElement>(".bm-giot")!, boQua = goc.querySelector<HTMLElement>(".bm-bo-qua")!;
  const hienDan: [HTMLElement | SVGElement, number][] = [...$$(".bm-tre").map((e, i): [HTMLElement | SVGElement, number] => [e, 8.3 + i * 0.13]), ...$$(".bm-dau").map((e): [HTMLElement | SVGElement, number] => [e, 8.55])];
  const dai = NET.map((n) => n.diem.length - 1);

  /* ---------- bút ---------- */
  const treo: Diem = { x: lo.x, y: lo.y - lo.w * 0.3 }, day = lo.y + lo.sau, cuoi = c.diemChu(5, dai[5]);
  const bay = (a: Diem, b: Diem, p: number, cao: number): Diem => { const e = vaoRa(p); return { x: tron(a.x, b.x, e), y: tron(a.y, b.y, e) - Math.sin(Math.PI * p) * cao }; };
  const diem = (t: number): Diem => {
    if (t < 1.55) {
      const nhip = Math.sin(t * 3.2) * 2;
      if (t < 0.7) return { x: treo.x, y: treo.y + nhip * (1 - doan(t, 0.35, 0.7)) - sin2(doan(t, 0.35, 0.7)) * lo.w * 0.1 };
      const dinh = treo.y - lo.w * 0.1;
      if (t < 0.95) return { x: treo.x, y: tron(dinh, day, vao(doan(t, 0.7, 0.95))) };
      if (t < 1.2) return { x: treo.x + Math.sin((t - 0.95) * 25) * 1.6 * (1 - doan(t, 0.95, 1.2)), y: day };
      return { x: treo.x, y: tron(day, treo.y, ra(doan(t, 1.2, 1.55))) };
    }
    let truoc: Diem = treo, tu = 1.55;
    for (let i = 0; i < 6; i++) {
      const [a, b] = LICH[i], dau = c.diemChu(i, 0);
      if (t < a) {
        const p = doan(t, tu, a);
        if (i !== 5) return bay(truoc, dau, p, i === 0 ? 46 : 26 * Math.min(1, chu.w / 500));
        // trước nét gạch: lùi quá điểm đầu để lấy đà rồi mới hạ ngòi
        const da = { x: dau.x - chu.w * 0.035, y: dau.y - chu.w * 0.02 };
        return p < 0.74 ? bay(truoc, da, p / 0.74, 30) : { x: tron(da.x, dau.x, vao((p - 0.74) / 0.26)), y: tron(da.y, dau.y, vao((p - 0.74) / 0.26)) };
      }
      if (t < b) return c.diemChu(i, tienDo(i, t));
      truoc = c.diemChu(i, dai[i]); tu = b;
    }
    // nảy ra sau nét gạch rồi thở nhẹ, về đúng chỗ nghỉ ở khung cuối
    const s = t - 7.5, tan = Math.exp(-3.4 * s), het = 1 - sin2(doan(t, 9.2, 10));
    return { x: cuoi.x + Math.sin(s * 8) * 26 * tan, y: cuoi.y - Math.sin(s * 6.5) * 20 * tan - Math.sin((t - 8.2) * 2.1) * 3 * doan(t, 8.2, 8.9) * het };
  };
  const tienDo = (i: number, t: number) => { const p = doan(t, ...LICH[i]); return chiSo(NET[i], i === 5 ? vaoRa(p) : i > 1 ? sin2(p) : tron(p, sin2(p), 0.3)); };
  const cham = (t: number) => (LICH.some(([a, b]) => t >= a && t <= b) ? 1 : 0);
  const tuThe = (t: number): TuThe => {
    let ha = 0; for (let j = 0; j < 6; j++) ha += cham(t + 0.03 - j * 0.018);
    const x1 = diem(Math.min(t, 10)).x, x0 = diem(Math.max(0, t - 0.14)).x, d = diem(t);
    const trong = t > 0.75 && t < 1.5;
    return { d, nang: 1 - ha / 6, nghieng: kep((x1 - x0) * 0.055, -13, 13) * (1 - doan(t, 8.4, 9.4)), cat: trong && d.y > lo.y ? d.y - lo.y - 2 : undefined };
  };

  /* ---------- máy quay ---------- */
  const zLo = kep((0.52 * Math.min(W, H)) / lo.w, 1.4, 3), zThu = Math.max(1.25, Math.min(W / (chu.w * 0.75), H / (chu.h * 1.9))), zChu = Math.max(1, Math.min(W / (chu.w * 1.2), H / (chu.h * 2.15)));
  const nhich = Math.min(1.08, Math.max(1, (0.99 * W) / (chu.w * zChu))); // tiến vào nhẹ lúc chữ xong, không để chữ chạm mép
  const giua = { x: chu.x + chu.w / 2, y: chu.y + chu.h * 0.46 };
  const khoa: [number, number, number, number, (p: number) => number][] = [
    [0, lo.x + lo.w * 0.12, lo.y - lo.w * 0.02, zLo * 0.95, sin2],
    [1.55, lo.x + lo.w * 0.12, lo.y - lo.w * 0.02, zLo * 1.04, sin2],
    [2.35, chu.x + chu.w * 0.27, giua.y, zThu, vaoRa],
    [5.75, giua.x, giua.y, zChu, sin2],
    [7.0, giua.x, giua.y, zChu * tron(1, nhich, 0.75), sin2],
    [7.42, giua.x, giua.y, zChu * nhich, sin2],
    [8.9, W / 2, H / 2, 1, (p) => raNhanh(p) * 0.55 + vaoRa(p) * 0.45],
  ];
  const may = (t: number) => {
    let i = 1; while (i < khoa.length - 1 && t > khoa[i][0]) i++;
    const a = khoa[i - 1], b = khoa[i], p = b[4](doan(t, a[0], b[0]));
    let z = Math.exp(tron(Math.log(a[3]), Math.log(b[3]), p));
    for (const k of [2, 3, 4]) { const s = t - LICH[k][1]; if (s > 0) z *= 1 + 0.016 * Math.exp(-s / 0.1); } // nhích theo từng dấu
    const s = t - 7.5, rung = s > 0 && s < 0.35 ? 5 * Math.exp(-s * 14) : 0;
    const gx = W / 2 / z, gy = H / 2 / z;
    let mx = tron(a[1], b[1], p), my = tron(a[2], b[2], p);
    if (i === 2) { // lia theo bút: giữ khoảng cách bút–tâm khung đổi dần từ cảnh trước sang cảnh sau
      const d0 = diem(a[0]), d1 = diem(b[0]), d = diem(t), kx = kep(a[1], gx, W - gx), ky = kep(a[2], gy, c.caoTrang - gy);
      mx = d.x + tron(kx - d0.x, b[1] - d1.x, p); my = d.y + tron(ky - d0.y, b[2] - d1.y, p);
    }
    return { x: kep(mx, gx, W - gx) + Math.sin(s * 95) * rung / z, y: kep(my, gy, Math.max(gy, c.caoTrang - gy)) + Math.cos(s * 80) * rung / z, z };
  };

  /* ---------- bụi trong vũng đèn: vị trí tính từ số thứ tự, trôi rất chậm ---------- */
  const g = bui.getContext("2d")!; bui.width = Math.round(W / 1.5); bui.height = Math.round(H / 1.5);
  const so = (i: number, k: number) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const mauBui = getComputedStyle(goc).getPropertyValue("--bm-den-am").trim();
  const veBui = (t: number, m: ReturnType<typeof may>, q: Diem, dam: number, rong: number) => {
    g.setTransform(1 / 1.5, 0, 0, 1 / 1.5, 0, 0); g.clearRect(0, 0, W, H); if (dam <= 0.01) return;
    g.fillStyle = mauBui; const R = Math.min(W, H) * 0.42;
    for (let i = 0; i < 46; i++) {
      const lop = 0.35 + so(i, 3) * 0.9, v = (x: number, n: number) => ((x % n) + n) % n;
      const x = v(so(i, 1) * W * 1.2 + t * (6 + 10 * so(i, 4)) - m.x * lop * 0.6, W * 1.2) - W * 0.1, y = v(so(i, 2) * H * 1.2 - t * (5 + 9 * so(i, 5)) + Math.sin(t * 0.9 + i) * 6 - m.y * lop * 0.6, H * 1.2) - H * 0.1;
      const xa = Math.hypot(x - q.x, y - q.y) / (R * rong), gan = kep(1 - Math.abs(xa - 0.72) / 0.55); if (gan <= 0) continue; // bụi chỉ bắt sáng ở rìa vũng đèn
      g.globalAlpha = gan * gan * dam * (0.4 + 0.6 * so(i, 6)); g.beginPath(); g.arc(x, y, 0.9 + lop * 1.7, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
  };

  const ve = (t: number): TuThe => {
    t = kep(t, 0, GIAY_PHIM);
    const m = may(t), p = tuThe(t);
    const dich = `translate3d(${(W / 2 - m.x * m.z).toFixed(3)}px,${(H / 2 - m.y * m.z).toFixed(3)}px,0) scale(${m.z.toFixed(5)})`;
    canh.forEach((e) => { e.style.transform = dich; });
    NET.forEach((_, i) => { if (t >= LICH[i][0]) c.veNet(i, tienDo(i, t)); });

    /* đèn đi theo ngòi, chậm hơn một nhịp; tối xuống lúc đứng lại, bừng lên khi gạch chân xong */
    const theo = diem(Math.max(0, t - 0.012)), mx = (x: number, y: number): Diem => ({ x: W / 2 + (x - m.x) * m.z, y: H / 2 + (y - m.y) * m.z }), q = mx(theo.x, theo.y);
    // nhịp nhúng mực: đèn soi cả miệng lọ; từ lúc bỏ dấu: đèn lùi về giữa chữ để đọc được cả "thư phòng"
    const o1 = 1 - sin2(doan(t, 1.5, 2.2)), o2 = sin2(doan(t, 5.2, 6.0)) * 0.62, tam = mx(giua.x, giua.y);
    q.x = tron(q.x + 26 * m.z, tam.x, o2); q.y = tron(q.y - 26 * m.z + o1 * lo.w * 0.32 * m.z, tam.y, o2);
    const rong = tron(tron(0.92, 1.16, ra(doan(t, 0, 0.5))), 1.3, sin2(doan(t, 3.4, 5.2))) * tron(1, 1.45, sin2(doan(t, 5.2, 6.1))) * tron(1, 0.88, sin2(doan(t, 6.52, 6.95))) * tron(1, 3.4, sin2(doan(t, 6.98, 7.55)));
    const toi = 1 - sin2(doan(t, 7.1, 7.75));
    quang.style.transform = `translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0) scale(${(4 * rong).toFixed(4)})`; quang.style.opacity = toi.toFixed(4);
    loe.style.opacity = (t < 7.38 ? 0 : t < 7.52 ? 0.2 * sin2(doan(t, 7.38, 7.52)) : 0.2 * Math.exp(-(t - 7.52) * 4.6)).toFixed(4);
    veBui(t, m, q, toi * doan(t, 0, 0.4), rong);

    /* mặt mực gợn và giọt mực rơi */
    const s = t - 0.93; gon.style.opacity = s > 0 && s < 0.9 ? (0.9 * (1 - s / 0.9)).toFixed(3) : "0"; gon.style.scale = (0.5 + 2.6 * ra(kep(s / 0.9))).toFixed(3);
    const r = doan(t, 1.5, 1.74); giot.style.opacity = r > 0 && r < 1 ? "1" : "0"; giot.style.translate = `0 ${(r * r * lo.w * 0.22).toFixed(1)}px`;

    /* đồ vật thả xuống bàn, nhún theo thể tích; câu đối thả từ trên xuống, đung đưa rồi đứng */
    vat.forEach((e, i) => {
      const s = t - THA_VAT(i), h = kep(s / ROI), n = s - ROI, k = n > 0 ? 0.1 * Math.exp(-8 * n) * Math.cos(24 * n) : -0.05 * h;
      e.style.opacity = kep(s / 0.1).toFixed(3); e.style.transform = `translateY(${(-58 * (1 - h * h)).toFixed(2)}px) scale(${(1 + k).toFixed(4)},${(1 / (1 + k)).toFixed(4)})`;
    });
    nhan.forEach((e, i) => { e.style.opacity = sin2(doan(t, THA_VAT(i) + ROI, THA_VAT(i) + ROI + 0.35)).toFixed(3); });
    doi.forEach((e, i) => { const s = t - 7.6 - i * 0.12; e.style.opacity = s > 0 ? "1" : "0"; e.style.transform = `translateY(${(-120 * (1 - raNhanh(kep(s / 0.95)))).toFixed(2)}%) rotate(${(s > 0 ? (i ? -1 : 1) * 3.4 * Math.exp(-2.6 * s) * Math.sin(6.5 * s) * (1 - doan(t, 9, 10)) : 0).toFixed(3)}deg)`; });

    kt.forEach((e, i) => e.classList.toggle("da", t >= 8.15 + i * 0.05));
    hienDan.forEach(([e, tu]) => { const h = ra(doan(t, tu, tu + 0.6)); e.style.opacity = h.toFixed(3); e.style.translate = `0 ${(12 * (1 - h)).toFixed(2)}px`; });
    boQua.style.opacity = (doan(t, 0.9, 1.3) * (1 - doan(t, 6.9, 7.2))).toFixed(3);
    return p;
  };
  /** Trả mọi thứ về trạng thái thường của trang. */
  const xoa = () => {
    [...canh, ...nhan, ...vat, ...doi, quang, loe, gon, giot, boQua, ...hienDan.map(([e]) => e)].forEach((e) => { for (const k of ["transform", "opacity", "translate", "scale"]) e.style.removeProperty(k); });
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, bui.width, bui.height);
  };
  return { ve, xoa };
}
