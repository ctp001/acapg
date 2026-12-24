// Động cơ của cây bút trang chủ. Ba nguồn điều khiển bút, ưu tiên từ trên xuống:
//   1. nhúng mực (bấm lọ mực), 2. đoạn mở màn 10 giây (phim.ts) hoặc chuột vẽ trên trang đầu,
//   3. cuộn trang: danh sách "mảnh" nối đuôi nhau, mỗi mảnh chiếm một khoảng cuộn, bút luôn ở đầu nét đang viết.
import { chamMuc, chiSo, KHUNG, NET, veDoan, type Diem } from "./chu";
import { GIAY_PHIM, lapPhim, type TuThe } from "./phim";
import { MIENG_LO } from "./VatBan";

export const MAU_MUC = ["#1b2560", "#2343c4", "#ff5a36", "#1f6f54"];
const KHOA_MUC = "bm.muc", KHOA_XEM = "bm.da-viet";
const doc = (k: string, s: "l" | "s") => { try { return (s === "l" ? localStorage : sessionStorage).getItem(k); } catch { return null; } };
const ghi = (k: string, v: string, s: "l" | "s") => { try { (s === "l" ? localStorage : sessionStorage).setItem(k, v); } catch { /* trình duyệt chặn lưu: bỏ qua */ } };

type Manh = {
  loai: "muc" | "viet" | "nhac"; dai: number; ngan: number; bat: number; tu: Diem; den: Diem;
  tai: (p: number) => Diem; ve: (p: number) => void; p: number; mau?: string;
};
const kep = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const em = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const NS = "http://www.w3.org/2000/svg";

/** Đường cong mềm qua các điểm (Catmull-Rom đổi sang Bezier). */
function congMem(p: Diem[], W = Infinity) {
  const g = (x: number) => (W === Infinity ? x : kep(x, 8, W - 8)); // tay đòn không vượt mép giấy
  let d = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c;
    d += `C${g(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ${g(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
  }
  return d;
}

export function khoiDong(goc: HTMLElement) {
  const $ = <T extends Element = HTMLElement>(s: string) => goc.querySelector<T & HTMLElement>(s)!;
  const $$ = (s: string) => [...goc.querySelectorAll<HTMLElement>(s)];
  const tinh = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cv = $<HTMLCanvasElement>(".bm-chu-lon"), lopMuc = goc.querySelector<SVGSVGElement>(".bm-lop-muc")!;
  const but = $(".bm-but"), butXoay = $(".bm-but-xoay"), bong = $(".bm-but-xoay-bong"), chao = $("[data-chao]"), dau = $(".bm-dau"), lo = $(".bm-lo"), ve = $<HTMLCanvasElement>(".bm-ve"), xoa = $(".bm-xoa");
  let tat = false, raf = 0, man = false;

  let iMuc = Math.max(0, MAU_MUC.indexOf(doc(KHOA_MUC, "l") ?? ""));
  const muc = () => MAU_MUC[iMuc];
  const toMuc = () => goc.style.setProperty("--bm-muc", muc());
  toMuc();

  /* ---------- toạ độ ---------- */
  const g0 = () => { const r = goc.getBoundingClientRect(); return { x: r.left, y: r.top }; };
  const hop = (el: Element) => { const r = el.getBoundingClientRect(), g = g0(); return { x: r.left - g.x, y: r.top - g.y, w: r.width, h: r.height, r: r.right - g.x, b: r.bottom - g.y }; };

  /* ---------- chữ lớn ---------- */
  let tl = 1, gocChu: Diem = { x: 0, y: 0 };
  const daVe = NET.map(() => 0), mauNet = NET.map(() => muc());
  const c2 = cv.getContext("2d")!;
  const veNet = (i: number, den: number) => {
    const n = NET[i]; if (den <= daVe[i]) return;
    c2.fillStyle = c2.strokeStyle = mauNet[i];
    if (daVe[i] === 0 && n.dau) chamMuc(c2, n.diem[0], n.ngoi * 0.32);
    veDoan(c2, n.diem, daVe[i], den, n.ngoi);
    if (den === n.diem.length - 1 && n.dau) chamMuc(c2, n.diem[den], n.ngoi * 0.22);
    daVe[i] = den;
  };
  const coChu = () => {
    // lúc mở màn máy quay phóng gần nên vẽ chữ ở độ phân giải gấp đôi
    const r = hop(cv), dpr = Math.min(man ? 3600 / r.w : 2, Math.min(2, devicePixelRatio || 1) * (man ? 2.2 : 1));
    tl = r.w / KHUNG.w; gocChu = { x: r.x, y: r.y };
    cv.width = Math.round(r.w * dpr); cv.height = Math.round(r.w * (KHUNG.h / KHUNG.w) * dpr);
    c2.setTransform(tl * dpr, 0, 0, tl * dpr, 0, 0);
    const cu = [...daVe]; daVe.fill(0); cu.forEach((d, i) => d && veNet(i, d));
  };
  const diemChu = (i: number, k: number): Diem => ({ x: gocChu.x + NET[i].diem[k].x * tl, y: gocChu.y + NET[i].diem[k].y * tl });
  const cuoiChu = () => diemChu(NET.length - 1, NET[NET.length - 1].diem.length - 1);

  /* ---------- viết chữ theo từng ký tự ---------- */
  type Dong = { x: number; w: number; y: number; h: number; kt: { el: HTMLElement; giua: number }[] };
  const chiaDong = (el: Element): Dong[] => {
    const ra: Dong[] = [];
    el.querySelectorAll<HTMLElement>(".bm-kt").forEach((k) => {
      const r = hop(k); let d = ra[ra.length - 1];
      if (!d || Math.abs(d.y - r.y) > r.h * 0.5) { d = { x: r.x, w: 0, y: r.y, h: r.h, kt: [] }; ra.push(d); }
      d.w = r.r - d.x; d.kt.push({ el: k, giua: r.x + r.w / 2 - d.x });
    });
    return ra;
  };
  const taiDong = (d: Dong) => (p: number): Diem => {
    const s = p * d.w, r = d.h * 0.13, th = s / (1.15 * r);
    return { x: d.x + s - 0.45 * r * Math.sin(th), y: d.y + d.h * 0.6 + r * Math.cos(th) - 0.3 * r };
  };
  const hienKt = (d: Dong, p: number, mau?: string) => {
    const s = p * d.w;
    for (const k of d.kt) { const on = p > 0 && s >= k.giua; if (on !== k.el.classList.contains("da")) { k.el.classList.toggle("da", on); if (on && mau) k.el.style.color = mau; } }
  };

  /* ---------- các mảnh theo cuộn ---------- */
  let manh: Manh[] = [], tong = 0, dich = 0, hien = 0;
  const dung = () => {
    const mauCu = manh.map((m) => m.mau);
    lopMuc.replaceChildren(); manh = [];
    const W = goc.clientWidth, H = goc.scrollHeight;
    lopMuc.setAttribute("viewBox", `0 0 ${W} ${H}`); lopMuc.style.height = `${H}px`;
    const nho = W < 760, giu = (x: number) => kep(x, 12, W - 12);
    let o = cuoiChu();
    const them = (m: Omit<Manh, "bat" | "p">) => {
      manh.push({ ...m, bat: 0, p: -1, mau: mauCu[manh.length] });
      o = m.den;
    };
    const nhac = (den: Diem, khi?: (p: number) => void) => {
      const tu = o, dai = Math.hypot(den.x - tu.x, den.y - tu.y); if (dai < 1) return;
      them({ loai: "nhac", dai, ngan: Math.min(12, dai * 0.06), tu, den, tai: (p) => { const e = dai > 160 ? p : em(p); return { x: tu.x + (den.x - tu.x) * e, y: tu.y + (den.y - tu.y) * e - Math.sin(Math.PI * p) * Math.min(28, dai * 0.2) }; }, ve: (p) => khi?.(p) });
    };
    const mucNet = (d: string, bien?: { khi?: (p: number) => void; mo?: boolean; theoY?: boolean }) => {
      const e = document.createElementNS(NS, "path"); e.setAttribute("d", d); if (bien?.mo) e.classList.add("mo");
      lopMuc.append(e);
      const dai = e.getTotalLength();
      e.style.strokeDasharray = `${dai + 1}`; e.style.strokeDashoffset = `${dai + 1}`; e.style.visibility = "hidden";
      // sợi dài: chia thời gian theo quãng đi xuống là chính, để bút không lao xuống mép dưới màn rồi mới quét ngang
      let doi = (p: number) => p;
      if (bien?.theoY) {
        const n = 80, phi = [0]; let a = e.getPointAtLength(0);
        for (let j = 1; j <= n; j++) { const b = e.getPointAtLength((dai * j) / n); phi.push(phi[j - 1] + Math.abs(b.y - a.y) + Math.abs(b.x - a.x) * 0.14 + 0.01); a = b; }
        doi = (p) => { if (p <= 0 || p >= 1) return kep(p); const c = p * phi[n]; let j = 1; while (phi[j] < c) j++; return (j - 1 + (c - phi[j - 1]) / (phi[j] - phi[j - 1])) / n; };
      }
      const tai = (p: number): Diem => { const q = e.getPointAtLength(dai * doi(p)); return { x: q.x, y: q.y }; };
      const tu = tai(0), den = tai(1), xuong = Math.max(0, den.y - tu.y);
      const i = manh.length;
      them({ loai: "muc", dai, ngan: xuong > dai * 0.45 ? xuong * 0.72 + 10 : dai * 0.08 + xuong * 0.6, tu, den, tai, ve: (p) => { const m = manh[i]; if (m?.mau) e.style.stroke = m.mau; e.style.visibility = p > 0 ? "visible" : "hidden"; e.style.strokeDashoffset = `${(dai + 1) * (1 - doi(p))}`; bien?.khi?.(p); } });
    };
    /**
     * Sợi mực nối: đi xuống theo làn trống bên phải, rồi quét sang trái ở khoảng giấy ngay phía trên đích
     * (y = tren) với một vòng xoắn nhỏ, sau đó móc xuống vào đích từ bên trái. Không gạch ngang chữ nào.
     */
    const soi = (den: Diem, tren: number, lan?: { x: number; denY: number }) => {
      const tu = o, p: Diem[] = [tu], bien = nho ? 5 : 26, quet = tren - (nho ? 20 : 30), trai = giu(den.x - (nho ? 9 : 40));
      if (lan) {
        const x = giu(lan.x), y0 = tu.y + (nho ? 22 : 54), y1 = Math.max(y0 + 20, Math.min(lan.denY, quet - (nho ? 26 : 70))), n = Math.max(1, Math.round((y1 - y0) / 190));
        for (let j = 0; j <= n; j++) p.push({ x: giu(x + (j % 2 ? 1 : -1) * bien * (j === 0 ? 0.4 : 1)), y: y0 + ((y1 - y0) * j) / n });
      } else if (quet - tu.y > 60) p.push({ x: giu(tu.x + bien), y: tu.y + (quet - tu.y) * 0.45 });
      const q = p[p.length - 1], rong = q.x - trai;
      if (rong > 90) {
        const xoan = rong > (nho ? 180 : 320), m = q.x - rong * 0.5, r = nho ? 8 : 19;
        p.push({ x: q.x - rong * 0.2, y: quet - (nho ? 5 : 16) });
        // vòng xoắn như nút ruy băng: lên bên trái, vòng qua đỉnh, xuống bên phải, cắt chính nó ở chân
        if (xoan) for (const [ax, ay] of [[1.9, 0.3], [0, -0.4], [-0.9, -1.35], [0, -2.2], [0.9, -1.35], [0, -0.4], [-1.9, 0.3]]) p.push({ x: m + r * ax, y: quet + r * ay });
        p.push({ x: q.x - rong * 0.8, y: quet - (nho ? 2 : 7) });
      }
      p.push({ x: trai, y: quet + (den.y - quet) * 0.55 }, { x: giu(den.x - (nho ? 6 : 26)), y: den.y + (nho ? 2 : 6) }, den);
      mucNet(congMem(p, W), { theoY: true });
    };
    const viet = (el: Element, khi?: (p: number) => void) => {
      const ds = chiaDong(el), het = ds.reduce((a, d) => a + d.w, 0); let qua = 0;
      ds.forEach((d) => {
        const tai = taiDong(d), truoc = qua; qua += d.w; nhac(tai(0));
        const i = manh.length;
        them({ loai: "viet", dai: d.w, ngan: d.w * 0.17, tu: tai(0), den: tai(1), tai, ve: (p) => { hienKt(d, p, manh[i]?.mau); khi?.((truoc + d.w * p) / het); } });
      });
    };
    const mo = (els: Element[], nguong: number) => (p: number) => els.forEach((e) => e.classList.toggle("da-hien", p >= nguong));
    const dinh = (el: Element) => { const d = chiaDong(el)[0]; return d.y + d.h * 0.12; };
    const dauDe = (el: Element) => { const d = chiaDong(el)[0]; return { x: d.x - 14, y: d.y + d.h * 0.72 }; };

    /* từ nét gạch dưới chữ lớn: men theo mép tới bàn, nhấc qua bàn, rồi đi tiếp trên giấy */
    const ban = hop($(".bm-ban"));
    const h1 = $("#gioi-thieu h2"), v1 = hop($("#gioi-thieu .bm-khoi"));
    mucNet(congMem([o, { x: giu(o.x + (nho ? 4 : 46)), y: o.y + (ban.y - o.y) * 0.35 }, { x: giu(o.x + (nho ? 14 : 22)), y: Math.max(o.y + 20, ban.y - 16) }], W));
    nhac({ x: giu(nho ? W - 40 : W * 0.62), y: ban.b + 14 });
    soi(dauDe(h1), dinh(h1));
    viet(h1, mo($$("#gioi-thieu [data-mo]"), 0.35));

    /* cách học */
    const h2 = $("#cach-hoc h2");
    soi(dauDe(h2), dinh(h2), { x: nho ? W - 14 : Math.min(W - 60, v1.r + 90), denY: hop($("#gioi-thieu")).b });
    viet(h2);
    $$(".bm-buoc").forEach((b) => {
      const so = hop(b.querySelector(".bm-so")!), cx = so.x + so.w / 2, cy = so.y + so.h / 2, rx = so.w / 2 + (nho ? 12 : 18), ry = so.h / 2 + (nho ? 2 : 4);
      const v: Diem[] = []; for (let j = 0; j <= 36; j++) { const a = -Math.PI * 0.8 + (j / 36) * Math.PI * 2 * 1.12, l = 1 + 0.04 * Math.sin(j * 0.42) + j * 0.0012; v.push({ x: cx + rx * l * Math.cos(a), y: cy + ry * l * Math.sin(a) }); }
      soi(v[0], cy - ry - 4, nho ? { x: W - 14, denY: v[0].y - 40 } : undefined);
      mucNet(congMem(v));
      viet(b.querySelector("h3")!, mo([b.querySelector(".bm-buoc-loi")!], 0.35));
      const hi = hop(b.querySelector(".bm-hinh-buoc")!), net = (b.dataset.net ?? "").split("|"), k = Math.min(hi.w / 70, hi.h / 60);
      net.forEach((d) => {
        const e = document.createElementNS(NS, "path"); e.setAttribute("d", d); const L = e.getTotalLength(), n = Math.max(6, Math.ceil(L / 1.6)), q: Diem[] = [];
        for (let j = 0; j <= n; j++) { const z = e.getPointAtLength((L * j) / n); q.push({ x: hi.x + z.x * k, y: hi.y + z.y * k }); }
        nhac(q[0]); mucNet("M" + q.map((z) => `${z.x.toFixed(1)} ${z.y.toFixed(1)}`).join("L"));
      });
    });

    /* sáu phòng */
    const h3 = $("#sau-phong h2");
    soi(dauDe(h3), dinh(h3), nho ? { x: W - 14, denY: hop($("#cach-hoc")).b } : undefined);
    viet(h3);
    { const r = hop(h3.querySelector(".bm-chu-viet")!), y = r.b + 2, w = Math.min(r.w, chiaDong(h3).at(-1)!.w); const p0 = { x: r.x + w, y: y }; nhac(p0); mucNet(congMem([p0, { x: r.x + w * 0.6, y: y + 5 }, { x: r.x + w * 0.2, y: y + 1 }, { x: r.x, y: y + 6 }, { x: r.x + w * 0.35, y: y + 9 }, { x: r.x + w * 0.7, y: y + 7 }])); }
    $$(".bm-the").forEach((t) => { const r = hop(t.parentElement!), x = r.r - 34, y = r.y - 12; nhac({ x, y }); mucNet(congMem([{ x, y }, { x: x + 9, y: y + 12 }, { x: x + 17, y: y - 3 }, { x: x + 33, y: y - 22 }]), { khi: mo([t], 0.05) }); });

    /* vào học */
    const h4 = $("#vao-hoc h2"), nut = hop($("#vao-hoc .bm-nut")), sp = hop($("#sau-phong"));
    soi(dauDe(h4), dinh(h4), { x: nho ? W - 14 : Math.min(W - 26, hop($(".bm-luoi")).r + 30), denY: sp.b });
    viet(h4, mo($$("#vao-hoc [data-mo]"), 0.35));
    const cx = nut.x + nut.w / 2, cy = nut.y + nut.h / 2, ax = nut.r + (nho ? 4 : 26);
    nhac({ x: giu(o.x + 10), y: o.y + 6 });
    mucNet(congMem([o, { x: giu(o.x + (nho ? 20 : 70)), y: o.y + (cy - o.y) * 0.35 }, { x: giu(ax + (nho ? 16 : 60)), y: cy - 26 }, { x: ax + 8, y: cy - 8 }]));
    nhac({ x: ax + 22, y: cy - 20 }); mucNet(`M${ax + 22} ${cy - 22}L${ax + 6} ${cy - 7}L${ax + 26} ${cy - 1}`);
    { const v: Diem[] = [], rx = nut.w / 2 + (nho ? 14 : 20), ry = nut.h / 2 + 14; for (let j = 0; j <= 40; j++) { const a = -Math.PI * 0.3 + (j / 40) * Math.PI * 2 * 1.1, l = 1 + 0.02 * Math.sin(j * 0.36) + j * 0.001; v.push({ x: cx + rx * l * Math.cos(a), y: cy + ry * l * Math.sin(a) }); } nhac(v[0]); mucNet(congMem(v)); }
    { const t = hop($(".bm-tim")), x = t.x + t.w / 2, y = t.y + t.h * 0.3, s = t.w / 34; const d = `M${x} ${y + 4 * s}C${x - 4 * s} ${y - 9 * s} ${x - 19 * s} ${y - 6 * s} ${x - 15 * s} ${y + 7 * s}C${x - 12 * s} ${y + 15 * s} ${x - 4 * s} ${y + 19 * s} ${x} ${y + 25 * s}C${x + 5 * s} ${y + 18 * s} ${x + 14 * s} ${y + 13 * s} ${x + 16 * s} ${y + 5 * s}C${x + 18 * s} ${y - 8 * s} ${x + 4 * s} ${y - 9 * s} ${x} ${y + 4 * s}`; nhac({ x, y: y + 4 * s }); const an = $(".bm-an"); mucNet(d, { khi: (p) => an.classList.toggle("da-dong", p >= 0.98) }); nhac(nho ? { x: W * 0.4, y: t.b + 158 } : { x: nut.r + 170, y: nut.b + 56 }); }

    xep();
    const cuoi = manh[manh.length - 1]; tong = cuoi.bat + cuoi.ngan;
  };
  /**
   * Xếp các mảnh nối đuôi trên trục cuộn, giữ bút trong khoảng 32–82% chiều cao màn:
   * sợi dài đi xuống không được chạy quá xa phía trước; đoạn nhiều nét mà ít quãng cuộn thì ép lại để bút không tụt phía sau.
   */
  const xep = () => {
    const tre = innerHeight * 0.26, som = innerHeight * 0.14;
    const noi = (tu: number) => { for (let i = tu; i < manh.length; i++) { const m = manh[i], a = manh[i - 1]; m.bat = Math.max(a ? a.bat + a.ngan : -Infinity, m.tu.y - 60); if (m.loai !== "viet") m.ngan = Math.max(m.ngan, m.den.y - som - m.bat); } };
    noi(0);
    let s = 0;
    while (s < manh.length - 1) {
      // tìm mảnh bị trễ nặng nhất tính từ s, ép ngân sách từ s tới đó cho vừa
      let f = 1, k = -1;
      for (let i = s + 1; i <= manh.length; i++) {
        const y = i < manh.length ? manh[i].tu.y : manh[i - 1].den.y, b = i < manh.length ? manh[i].bat : manh[i - 1].bat + manh[i - 1].ngan;
        if (i < manh.length && b <= y - 59) { if (k < 0) { s = i; continue; } break; }
        const co = b - manh[s].bat, q = co > 0 ? Math.max(0.04, (y + tre - manh[s].bat) / co) : 1;
        if (q < f - 1e-6) { f = q; k = i; }
      }
      if (k < 0) break;
      for (let i = s; i < k; i++) manh[i].ngan *= f;
      for (let i = s + 1; i < manh.length; i++) { const a = manh[i - 1]; manh[i].bat = Math.max(a.bat + a.ngan, manh[i].tu.y - 60); if (manh[i].loai !== "viet") manh[i].ngan = Math.max(manh[i].ngan, manh[i].den.y - som - manh[i].bat); }
      s = k;
    }
  };
  const tinhDich = () => {
    const y = scrollY; if (y < 2) return -Infinity;
    const max = document.documentElement.scrollHeight - innerHeight;
    return Math.max(y + innerHeight * 0.62, tong - Math.max(0, max - 20 - y) * 2.5);
  };
  /** Đặt tiến độ mọi mảnh theo vị trí v, trả về vị trí bút. */
  const datManh = (v: number) => {
    let dang: Manh | null = null, cuoi: Manh | null = null;
    for (const m of manh) {
      const p = kep((v - m.bat) / Math.max(0.01, m.ngan));
      if (p !== m.p) { if (p > 0 && !m.mau) m.mau = muc(); if (p === 0) m.mau = undefined; m.ve(p); m.p = p; }
      if (p > 0 && p < 1) dang = m; else if (p === 1) cuoi = m;
    }
    if (dang) return { d: dang.tai(dang.p), ha: dang.loai !== "nhac" };
    return { d: cuoi ? cuoi.den : cuoiChu(), ha: false };
  };

  /* ---------- mở màn ---------- */
  let phimMan: ReturnType<typeof lapPhim> | null = null, manTu = 0, vet: Dong[] = [];
  const thamSo = new URLSearchParams(location.search), quayTay = thamSo.has("quay"); // ?viet: xem lại; ?quay: tua từng khung để xuất video
  const xongMan = () => {
    phimMan?.xoa(); phimMan = null; man = false; goc.classList.remove("bm-phim");
    vet = chiaDong(chao); vet.forEach((d) => hienKt(d, 1, muc()));
    coChu(); NET.forEach((n, i) => veNet(i, n.diem.length - 1));
    goc.classList.add("bm-xong"); ghi(KHOA_XEM, "1", "s");
    const c = cuoiChu(); vt.x = xTruoc = c.x; vt.y = c.y; nang = 1; nghieng = 0;
  };
  const lapMan = () => {
    const m = mieng(), r = hop(cv);
    phimMan = lapPhim({ W: goc.clientWidth, H: innerHeight, caoTrang: hop(trangDau).h, chu: r, lo: { x: m.x, y: m.y, w: hop(lo.querySelector("svg")!).w, sau: m.sau }, diemChu, veNet, goc });
  };
  const batMan = () => { man = true; daVe.fill(0); mauNet.fill(muc()); goc.classList.remove("bm-xong"); goc.classList.add("bm-phim"); coChu(); lapMan(); manTu = performance.now(); };
  /** Vẽ khung phim ở giây t. */
  const khungPhim = (t: number) => { const p: TuThe = phimMan!.ve(t); vt.x = p.d.x; vt.y = p.d.y; nang = p.nang; nghieng = p.nghieng; datBut(p.cat); };

  /* ---------- vẽ tay trên trang đầu ---------- */
  const daGiac: { mau: string; p: Diem[] }[] = []; const cVe = ve.getContext("2d")!;
  let chuot: Diem | null = null, dangVe: { mau: string; p: Diem[] } | null = null;
  const tamVe = () => ve.clientWidth / 2;
  const veNgoi = (a: Diem, b: Diem, mau: string) => { cVe.fillStyle = cVe.strokeStyle = mau; const x = tamVe(); veDoan(cVe, [{ x: a.x + x, y: a.y }, { x: b.x + x, y: b.y }], 0, 1, 8); };
  const coVe = () => { const dpr = Math.min(2, devicePixelRatio || 1); ve.width = ve.clientWidth * dpr; ve.height = ve.clientHeight * dpr; cVe.setTransform(dpr, 0, 0, dpr, 0, 0); daGiac.forEach((n) => { for (let i = 1; i < n.p.length; i++) veNgoi(n.p[i - 1], n.p[i], n.mau); }); };
  const trangDau = $(".bm-dau-trang");
  const trong = (e: PointerEvent) => !(e.target as Element).closest("a,button,.bm-ban");
  const xuongBut = (e: PointerEvent) => {
    if (man) return;
    if (tinh || e.pointerType === "touch" || e.button !== 0 || !trong(e)) return;
    const r = trangDau.getBoundingClientRect(); dangVe = { mau: muc(), p: [{ x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top }] }; daGiac.push(dangVe);
    chuot = { x: e.clientX, y: e.clientY }; e.preventDefault();
  };
  const diChuot = (e: PointerEvent) => {
    if (tinh || man || e.pointerType === "touch") return;
    chuot = dangVe || trong(e) ? { x: e.clientX, y: e.clientY } : null;
    if (dangVe) {
      const r = trangDau.getBoundingClientRect(), q = { x: e.clientX - r.left - r.width / 2, y: e.clientY - r.top }, a = dangVe.p[dangVe.p.length - 1];
      if (Math.hypot(q.x - a.x, q.y - a.y) > 1.5) { veNgoi(a, q, dangVe.mau); dangVe.p.push(q); xoa.classList.add("co"); }
    }
    goi();
  };
  const nhaBut = () => { if (dangVe && dangVe.p.length < 2) daGiac.pop(); dangVe = null; };
  const roi = () => { if (!dangVe) chuot = null; goi(); };
  const xoaVe = () => { daGiac.length = 0; cVe.clearRect(0, 0, ve.width, ve.height); xoa.classList.remove("co"); };

  /* ---------- nhúng mực ---------- */
  let nhung: { tu: number; a: Diem; doi: boolean } | null = null;
  const mieng = () => { const r = hop(lo.querySelector("svg")!), k = r.w / 220; return { x: r.x + MIENG_LO.x * k, y: r.y + MIENG_LO.y * k, sau: 26 * k + 8 }; };
  const bamLo = () => {
    if (tinh) { iMuc = (iMuc + 1) % MAU_MUC.length; toMuc(); ghi(KHOA_MUC, muc(), "l"); return; }
    if (!nhung) { nhung = { tu: performance.now(), a: { ...vt }, doi: false }; goi(); }
  };

  /* ---------- bút ---------- */
  const vt: Diem = { x: goc.clientWidth + 260, y: 200 }; let nang = 1, nghieng = 0, xTruoc = vt.x, yen = 0;
  const datBut = (cat?: number) => {
    but.style.transform = `translate3d(${vt.x.toFixed(2)}px,${vt.y.toFixed(2)}px,0)`;
    butXoay.style.transform = `translate3d(0,${(-12 * nang).toFixed(2)}px,0) rotate(${nghieng.toFixed(2)}deg)`;
    bong.style.transform = `translate3d(${(3 + 20 * nang).toFixed(1)}px,${(2 + 14 * nang).toFixed(1)}px,0) rotate(${(nghieng + 3 + nang * 2).toFixed(2)}deg) scale(${(1 + nang * 0.03).toFixed(3)})`;
    bong.style.opacity = cat === undefined ? (0.42 - 0.24 * nang).toFixed(3) : "0";
    but.style.clipPath = cat === undefined ? "" : `inset(-420px -420px ${cat.toFixed(1)}px -420px)`;
  };
  const khung = (t: number) => {
    raf = 0; if (tat) return;
    if (man) {
      const s = (t - manTu) / 1000;
      if (s >= GIAY_PHIM) xongMan(); else { khungPhim(Math.max(0, s)); if (!quayTay) raf = requestAnimationFrame(khung); return; }
    }
    let d: Diem = vt, ha = false, cat: number | undefined, ban = false;
    {
      dich = tinhDich();
      if (!isFinite(dich)) hien = hien > (manh[0]?.bat ?? 0) ? hien + ((manh[0]?.bat ?? 0) - 1 - hien) * 0.22 : (manh[0]?.bat ?? 0) - 1;
      else { hien += (dich - hien) * 0.22; if (Math.abs(dich - hien) < 0.3) hien = dich; else ban = true; }
      ({ d, ha } = datManh(hien));
      if (chuot && scrollY < innerHeight * 0.6) { const g = g0(); d = { x: chuot.x - g.x, y: chuot.y - g.y }; ha = !!dangVe; }
    }
    let khoa = ha ? 1 : 0.55;
    if (nhung) {
      ban = true; khoa = 1; ha = false; const s = (t - nhung.tu) / 1000, m = mieng(), a = nhung.a;
      const tren = { x: m.x, y: m.y - 46 };
      if (s < 0.5) { const e = em(s / 0.5); d = { x: a.x + (tren.x - a.x) * e, y: a.y + (tren.y - a.y) * e - Math.sin(Math.PI * (s / 0.5)) * 40 }; }
      else if (s < 1.15) { const q = (s - 0.5) / 0.65, sau = q < 0.42 ? em(q / 0.42) : q < 0.62 ? 1 : 1 - em((q - 0.62) / 0.38); d = { x: m.x, y: tren.y + (46 + m.sau) * sau }; cat = Math.max(0, d.y - m.y - 2); if (q > 0.42 && !nhung.doi) { nhung.doi = true; iMuc = (iMuc + 1) % MAU_MUC.length; toMuc(); ghi(KHOA_MUC, muc(), "l"); lo.classList.remove("gon"); void lo.offsetWidth; lo.classList.add("gon"); } }
      else { d = { x: m.x + (s - 1.15) * 40, y: tren.y - (s - 1.15) * 60 }; if (s > 1.2 && !lo.classList.contains("giot")) lo.classList.add("giot"); if (s > 1.7) { nhung = null; setTimeout(() => lo.classList.remove("giot"), 500); } }
    }
    const nx = vt.x + (d.x - vt.x) * khoa, ny = vt.y + (d.y - vt.y) * khoa;
    vt.x = nx; vt.y = ny; nang += ((ha ? 0 : 1) - nang) * 0.22;
    nghieng += (kep((vt.x - xTruoc) * 0.7, -9, 9) - nghieng) * 0.12; xTruoc = vt.x;
    datBut(cat);
    dau.classList.toggle("cuon", scrollY > 24);
    // đứng yên đủ lâu thì nghỉ, có sự kiện mới chạy lại
    yen = ban || Math.hypot(d.x - vt.x, d.y - vt.y) > 0.2 || Math.abs(nghieng) > 0.05 || Math.abs((ha ? 0 : 1) - nang) > 0.01 || !isFinite(dich) && hien > (manh[0]?.bat ?? 0) ? 0 : yen + 1;
    if (yen < 20) raf = requestAnimationFrame(khung);
  };
  function goi() { yen = 0; if (!raf && !tat) raf = requestAnimationFrame(khung); }

  const cuon = () => { if (man && scrollY > 4) xongMan(); if (!dangVe) chuot = null; goi(); };
  const lapLai = () => {
    if (tat) return;
    if (man) phimMan?.xoa(); // bỏ phép máy quay trước khi đo lại
    coChu(); coVe(); dung();
    if (tinh) { NET.forEach((n, i) => veNet(i, n.diem.length - 1)); manh.forEach((m) => { m.mau = muc(); m.ve(1); }); goc.classList.add("bm-xong"); return; }
    if (man) lapMan(); else { vet = chiaDong(chao); vet.forEach((d) => hienKt(d, 1, muc())); }
    goi();
  };
  let hen = 0, wCu = 0, hCu = 0;
  const ro = new ResizeObserver(() => { const w = goc.clientWidth, h = goc.scrollHeight; if (w === wCu && Math.abs(h - hCu) < 2) return; wCu = w; hCu = h; clearTimeout(hen); hen = window.setTimeout(lapLai, 150); });

  const phim = (e: KeyboardEvent) => { if (man && ["Escape", "Enter", " ", "ArrowDown", "PageDown"].includes(e.key)) { xongMan(); goi(); } };
  const xemLai = $(".bm-xem-lai");
  const bamManh = () => { if (man) { xongMan(); goi(); } };
  const bamXemLai = () => { if (man || tinh) return; scrollTo({ top: 0, behavior: "instant" }); chuot = null; nhung = null; hien = (manh[0]?.bat ?? 0) - 1; datManh(hien); batMan(); goi(); };
  goc.classList.add(tinh ? "bm-tinh" : "bm-chay");
  document.fonts.ready.then(() => {
    if (tat) return;
    delete document.documentElement.dataset.mo; // màn tối đặt từ trước khi trang vẽ, từ đây phim tự lo
    wCu = goc.clientWidth; hCu = goc.scrollHeight; coChu(); coVe(); dung(); ro.observe(goc);
    if (tinh) { lapLai(); }
    else {
      hien = (manh[0]?.bat ?? 0) - 1;
      if (scrollY > 4 || (doc(KHOA_XEM, "s") && !thamSo.has("viet") && !quayTay)) xongMan();
      else batMan();
      if (quayTay) Object.assign(window, { __quay: khungPhim });
      goi();
    }
  });
  addEventListener("scroll", cuon, { passive: true }); addEventListener("keydown", phim);
  addEventListener("pointerup", nhaBut); goc.addEventListener("click", bamManh, true); xemLai.addEventListener("click", bamXemLai); trangDau.addEventListener("pointerdown", xuongBut); trangDau.addEventListener("pointermove", diChuot); trangDau.addEventListener("pointerleave", roi);
  lo.addEventListener("click", bamLo); xoa.addEventListener("click", xoaVe);

  return {
    dungLai: () => { clearTimeout(hen); hen = window.setTimeout(lapLai, 60); },
    huy: () => {
      tat = true; cancelAnimationFrame(raf); clearTimeout(hen); ro.disconnect();
      removeEventListener("scroll", cuon); removeEventListener("keydown", phim); removeEventListener("pointerup", nhaBut); goc.removeEventListener("click", bamManh, true); xemLai.removeEventListener("click", bamXemLai); delete document.documentElement.dataset.mo;
      trangDau.removeEventListener("pointerdown", xuongBut); trangDau.removeEventListener("pointermove", diChuot); trangDau.removeEventListener("pointerleave", roi);
      lo.removeEventListener("click", bamLo); xoa.removeEventListener("click", xoaVe);
    },
  };
}
