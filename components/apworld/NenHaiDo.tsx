"use client";

import { useEffect, useRef } from "react";

type Diem = [number, number];
/** Toạ độ chuẩn hoá (0–1) trên một hải đồ cách điệu từ Địa Trung Hải tới Trung Hoa. */
const TUYEN: { ten: string; diem: Diem[]; mau: "son" | "ngoc" | "dong" }[] = [
  { ten: "Silk Roads", mau: "son", diem: [[0.17, 0.3], [0.27, 0.34], [0.38, 0.29], [0.5, 0.33], [0.62, 0.27], [0.74, 0.31], [0.86, 0.29]] },
  { ten: "Indian Ocean", mau: "ngoc", diem: [[0.36, 0.55], [0.47, 0.63], [0.58, 0.6], [0.67, 0.72], [0.76, 0.64], [0.85, 0.5]] },
  { ten: "Swahili coast", mau: "ngoc", diem: [[0.36, 0.55], [0.33, 0.68], [0.3, 0.8]] },
  { ten: "Trans-Saharan", mau: "dong", diem: [[0.08, 0.36], [0.1, 0.5], [0.13, 0.63], [0.21, 0.58], [0.27, 0.42]] },
];
const CANG: { ten: string; p: Diem }[] = [
  { ten: "Constantinople", p: [0.17, 0.3] }, { ten: "Samarkand", p: [0.5, 0.33] }, { ten: "Kashgar", p: [0.62, 0.27] }, { ten: "Chang'an", p: [0.86, 0.29] },
  { ten: "Aden", p: [0.36, 0.55] }, { ten: "Calicut", p: [0.58, 0.6] }, { ten: "Malacca", p: [0.67, 0.72] }, { ten: "Quanzhou", p: [0.85, 0.5] },
  { ten: "Kilwa", p: [0.3, 0.8] }, { ten: "Timbuktu", p: [0.13, 0.63] }, { ten: "Cairo", p: [0.27, 0.42] },
];

/**
 * Nền sống của phòng AP World, một canvas: lưới kinh vĩ tuyến cong, các tuyến Tơ lụa, Ấn Độ Dương và
 * xuyên Sahara vẽ nét đứt, đoàn buôn chạy dọc tuyến, điểm giao thương nhấp nháy, la bàn cổ quay chậm.
 * Mọi lớp lệch theo chuột. Giảm chuyển động: một khung tĩnh. Tab ẩn: dừng.
 */
export function NenHaiDo() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const tinh = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const rgb = (bien: string, du: string) => {
      const hex = (css.getPropertyValue(bien).trim() || du).replace("#", "");
      return `${parseInt(hex.slice(0, 2), 16)}, ${parseInt(hex.slice(2, 4), 16)}, ${parseInt(hex.slice(4, 6), 16)}`;
    };
    const MAU = { son: rgb("--aw-dat-nung", "#9e2a2b"), ngoc: rgb("--aw-ngoc", "#0f5257"), dong: rgb("--aw-dong", "#b45309"), muc: rgb("--aw-muc", "#231b15") };

    let w = 0, h = 0;
    const chuot = { x: 0, y: 0, tx: 0, ty: 0 };
    const doKich = () => {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    doKich();
    const onMove = (e: PointerEvent) => { chuot.tx = e.clientX / w - 0.5; chuot.ty = e.clientY / h - 0.5; };

    const P = (p: Diem, sau: number): Diem => [p[0] * w - chuot.x * 40 * sau, p[1] * h - chuot.y * 30 * sau];
    // đường cong mượt đi qua các điểm (Catmull-Rom sang Bézier)
    const duong = (ds: Diem[]) => {
      ctx.beginPath();
      ctx.moveTo(ds[0][0], ds[0][1]);
      for (let i = 0; i < ds.length - 1; i++) {
        const p0 = ds[Math.max(0, i - 1)], p1 = ds[i], p2 = ds[i + 1], p3 = ds[Math.min(ds.length - 1, i + 2)];
        ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
      }
    };
    const diemTren = (ds: Diem[], t: number): Diem => {
      const n = ds.length - 1, k = Math.min(n - 1, Math.floor(t * n)), u = t * n - k;
      return [ds[k][0] + (ds[k + 1][0] - ds[k][0]) * u, ds[k][1] + (ds[k + 1][1] - ds[k][1]) * u];
    };

    const laBan = (cx: number, cy: number, r: number, goc: number) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(goc);
      ctx.strokeStyle = `rgba(${MAU.dong}, 0.28)`;
      ctx.lineWidth = 1.2;
      for (const rr of [r, r * 0.86, r * 0.42]) { ctx.beginPath(); ctx.arc(0, 0, rr, 0, Math.PI * 2); ctx.stroke(); }
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2, d = i % 8 === 0 ? 0.74 : i % 4 === 0 ? 0.8 : 0.9;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * d, Math.sin(a) * r * d); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
      }
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2, dai = i % 2 === 0 ? r * 0.78 : r * 0.48;
        ctx.fillStyle = i % 2 === 0 ? `rgba(${MAU.son}, 0.22)` : `rgba(${MAU.ngoc}, 0.18)`;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * dai, Math.sin(a) * dai);
        ctx.lineTo(Math.cos(a + 0.22) * r * 0.16, Math.sin(a + 0.22) * r * 0.16);
        ctx.lineTo(Math.cos(a - 0.22) * r * 0.16, Math.sin(a - 0.22) * r * 0.16);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = `rgba(${MAU.son}, 0.4)`;
      ctx.font = `600 ${Math.round(r * 0.2)}px "Cinzel", Georgia, serif`;
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("N", 0, -r * 0.94 - r * 0.12);
      ctx.restore();
    };

    const ve = (t: number) => {
      chuot.x += (chuot.tx - chuot.x) * 0.05;
      chuot.y += (chuot.ty - chuot.y) * 0.05;
      ctx.clearRect(0, 0, w, h);

      // lưới kinh vĩ: vĩ tuyến thẳng, kinh tuyến cong như phép chiếu bản đồ cũ
      ctx.strokeStyle = `rgba(${MAU.ngoc}, 0.08)`;
      ctx.lineWidth = 1;
      const lx = -chuot.x * 14, ly = -chuot.y * 10;
      for (let i = 1; i < 9; i++) { const y = (i / 9) * h + ly; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      for (let i = -1; i < 14; i++) {
        const x = (i / 12) * w + lx, cong = (x - w / 2) * 0.12;
        ctx.beginPath(); ctx.moveTo(x - cong, 0); ctx.quadraticCurveTo(x + cong, h / 2, x - cong, h); ctx.stroke();
      }

      laBan(w - Math.min(w, h) * 0.16 - chuot.x * 20, Math.min(w, h) * 0.2 - chuot.y * 16, Math.min(w, h) * 0.12, tinh ? 0 : t * 0.00005 + chuot.x * 0.6);

      for (const tu of TUYEN) {
        const ds = tu.diem.map((p) => P(p, 0.7));
        ctx.setLineDash([7, 6]);
        ctx.lineDashOffset = tinh ? 0 : -t * 0.012;
        ctx.strokeStyle = `rgba(${MAU[tu.mau]}, 0.22)`;
        ctx.lineWidth = 2;
        duong(ds); ctx.stroke();
        ctx.setLineDash([]);
        // đoàn buôn chạy dọc tuyến
        for (let k = 0; k < 2; k++) {
          const u = tinh ? 0.3 + k * 0.4 : ((t * 0.00004 + k * 0.5 + tu.diem[0][0]) % 1);
          const [x, y] = diemTrenDs(ds, u);
          ctx.fillStyle = `rgba(${MAU[tu.mau]}, 0.5)`;
          ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
        }
      }

      ctx.font = `500 11px "Courier Prime", monospace`;
      ctx.textAlign = "left"; ctx.textBaseline = "middle";
      CANG.forEach((c, i) => {
        const [x, y] = P(c.p, 0.7);
        const sang = tinh ? 0.5 : 0.35 + 0.35 * Math.abs(Math.sin(t * 0.0012 + i * 1.7));
        const g = ctx.createRadialGradient(x, y, 0, x, y, 14);
        g.addColorStop(0, `rgba(${MAU.dong}, ${sang * 0.55})`);
        g.addColorStop(1, `rgba(${MAU.dong}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, 14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${MAU.dong}, ${sang + 0.2})`;
        ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(${MAU.muc}, 0.22)`;
        ctx.fillText(c.ten, x + 8, y - 8);
      });
    };
    const diemTrenDs = (ds: Diem[], u: number) => diemTren(ds, u);

    const onResize = () => { doKich(); if (tinh) ve(0); };
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("resize", onResize);
    let raf = 0;
    const khung = (t: number) => { raf = requestAnimationFrame(khung); if (document.hidden) return; ve(t); };
    document.fonts?.ready.then(() => { if (tinh) ve(0); });
    if (tinh) ve(0); else raf = requestAnimationFrame(khung);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); removeEventListener("resize", onResize); };
  }, []);

  return (
    <div className="ap-nen" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
