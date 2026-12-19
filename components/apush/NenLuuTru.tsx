"use client";

import { useEffect, useRef } from "react";

/**
 * Nền sống của phòng lưu trữ APUSH, vẽ trên một canvas:
 * – mạng kinh vĩ tuyến của một quả địa cầu, xoay chậm và nghiêng theo chuột;
 * – các đường hướng (rhumb lines) của hải đồ cổ tỏa từ hai hoa gió;
 * – mặt trống đồng Đông Sơn rất mờ ở góc, quay một vòng trong vài phút;
 * – bụi sáng trôi lơ lửng.
 * Giảm chuyển động: vẽ đúng một khung tĩnh. Tab ẩn: dừng vẽ.
 */
export function NenLuuTru() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const tinh = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MUC = "28, 25, 23";
    const CHAM = "30, 58, 95";
    const DONG = "180, 83, 9";

    let w = 0, h = 0, dpr = 1;
    let trong: HTMLCanvasElement | null = null;
    const chuot = { x: 0, y: 0, tx: 0, ty: 0 };

    // Mặt trống đồng: vẽ một lần ra canvas phụ rồi chỉ xoay ảnh
    const veTrong = (r: number) => {
      const c = document.createElement("canvas");
      const s = Math.ceil(r * 2 + 8);
      c.width = c.height = s;
      const g = c.getContext("2d")!;
      g.translate(s / 2, s / 2);
      g.strokeStyle = `rgba(${DONG}, 1)`;
      g.fillStyle = `rgba(${DONG}, 1)`;
      g.lineWidth = 1.2;
      // ngôi sao 14 cánh ở tâm
      g.beginPath();
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
        const rr = i % 2 === 0 ? r * 0.16 : r * 0.06;
        g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      g.closePath();
      g.fill();
      const vong = (rr: number, lw = 1.2) => { g.lineWidth = lw; g.beginPath(); g.arc(0, 0, rr, 0, Math.PI * 2); g.stroke(); };
      [0.2, 0.24, 0.36, 0.4, 0.56, 0.6, 0.78, 0.82, 0.97, 1].forEach((k) => vong(r * k));
      // vành vòng tròn tiếp tuyến có chấm giữa
      const vanhTron = (r0: number, r1: number, n: number) => {
        const m = (r0 + r1) / 2, rc = (r1 - r0) / 2 - 1;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          g.beginPath(); g.arc(Math.cos(a) * m, Math.sin(a) * m, rc, 0, Math.PI * 2); g.stroke();
          g.beginPath(); g.arc(Math.cos(a) * m, Math.sin(a) * m, rc * 0.28, 0, Math.PI * 2); g.fill();
        }
      };
      vanhTron(r * 0.24, r * 0.36, 34);
      vanhTron(r * 0.82, r * 0.97, 66);
      // vành răng cưa
      const rang = (r0: number, r1: number, n: number) => {
        g.beginPath();
        for (let i = 0; i <= n; i++) {
          const a = (i / n) * Math.PI * 2;
          const rr = i % 2 ? r1 : r0;
          g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        g.stroke();
      };
      rang(r * 0.4, r * 0.56, 120);
      // vành chim Lạc bay: hình chim cách điệu bằng đường gãy
      const chim = 10;
      for (let i = 0; i < chim; i++) {
        const a = (i / chim) * Math.PI * 2;
        g.save();
        g.rotate(a);
        g.translate(0, -r * 0.69);
        g.rotate(Math.PI / 2);
        g.lineWidth = 1.6;
        g.beginPath();
        g.moveTo(-r * 0.07, 0);
        g.quadraticCurveTo(-r * 0.02, -r * 0.02, r * 0.03, 0);
        g.lineTo(r * 0.09, -r * 0.012);
        g.moveTo(-r * 0.03, -r * 0.004);
        g.lineTo(-r * 0.055, -r * 0.05);
        g.lineTo(r * 0.01, -r * 0.006);
        g.moveTo(-r * 0.03, r * 0.004);
        g.lineTo(-r * 0.04, r * 0.045);
        g.lineTo(r * 0.015, r * 0.006);
        g.moveTo(-r * 0.07, 0);
        g.lineTo(-r * 0.1, -r * 0.02);
        g.moveTo(-r * 0.07, 0);
        g.lineTo(-r * 0.1, r * 0.02);
        g.stroke();
        g.restore();
      }
      return c;
    };

    // Bụi sáng
    const BUI = Array.from({ length: 46 }, () => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.004, vy: -0.002 - Math.random() * 0.006, p: Math.random() * 6.28,
    }));

    const doKich = () => {
      dpr = Math.min(devicePixelRatio || 1, 1.5);
      w = innerWidth; h = innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      trong = veTrong(Math.min(w, h) * 0.42);
    };
    doKich();

    const onMove = (e: PointerEvent) => { chuot.tx = e.clientX / w - 0.5; chuot.ty = e.clientY / h - 0.5; };
    addEventListener("pointermove", onMove, { passive: true });
    const onResize = () => { doKich(); if (tinh) ve(0); };
    addEventListener("resize", onResize);

    // Chiếu trực giao một điểm (vĩ độ, kinh độ) lên mặt phẳng
    const chieu = (lat: number, lon: number, lam: number, phi: number) => {
      const cl = Math.cos(lat);
      const x = cl * Math.sin(lon - lam);
      const y = Math.cos(phi) * Math.sin(lat) - Math.sin(phi) * cl * Math.cos(lon - lam);
      const z = Math.sin(phi) * Math.sin(lat) + Math.cos(phi) * cl * Math.cos(lon - lam);
      return [x, -y, z] as const;
    };

    const ve = (t: number) => {
      chuot.x += (chuot.tx - chuot.x) * 0.04;
      chuot.y += (chuot.ty - chuot.y) * 0.04;
      ctx.clearRect(0, 0, w, h);

      // Trống đồng ở góc dưới trái
      if (trong) {
        const r = trong.width / 2;
        ctx.save();
        ctx.globalAlpha = 0.07;
        ctx.translate(w * 0.06 - chuot.x * 18, h * 0.96 - chuot.y * 18);
        ctx.rotate(t * 0.00002);
        ctx.drawImage(trong, -r, -r);
        ctx.restore();
      }

      // Đường hướng hải đồ từ hai hoa gió
      const hoaGio = [
        { x: w * 0.82 + chuot.x * 26, y: h * 0.18 + chuot.y * 26 },
        { x: w * 0.3 + chuot.x * 14, y: h * 0.62 + chuot.y * 14 },
      ];
      ctx.lineWidth = 0.7;
      const L = Math.hypot(w, h);
      for (const [k, c] of hoaGio.entries()) {
        for (let i = 0; i < 32; i++) {
          const a = (i / 32) * Math.PI * 2;
          ctx.strokeStyle = i % 4 === 0 ? `rgba(${k ? DONG : CHAM}, 0.12)` : `rgba(${MUC}, 0.045)`;
          ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x + Math.cos(a) * L, c.y + Math.sin(a) * L); ctx.stroke();
        }
        ctx.strokeStyle = `rgba(${MUC}, 0.16)`;
        ctx.beginPath(); ctx.arc(c.x, c.y, 26, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, Math.PI * 2); ctx.stroke();
      }

      // Địa cầu kinh vĩ tuyến
      const R = Math.min(w, h) * 0.46;
      const cx = w * 0.8 - chuot.x * 40, cy = h * 0.58 - chuot.y * 40;
      const lam = t * 0.00005 + chuot.x * 0.9;
      const phi = 0.42 + chuot.y * 0.5;
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = `rgba(${CHAM}, 0.2)`;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      const duong = (diem: (s: number) => readonly [number, number], n: number, mau: string) => {
        ctx.strokeStyle = mau;
        ctx.beginPath();
        let dangVe = false;
        for (let i = 0; i <= n; i++) {
          const [lat, lon] = diem(i / n);
          const [x, y, z] = chieu(lat, lon, lam, phi);
          if (z < 0) { dangVe = false; continue; }
          if (!dangVe) { ctx.moveTo(cx + x * R, cy + y * R); dangVe = true; } else ctx.lineTo(cx + x * R, cy + y * R);
        }
        ctx.stroke();
      };
      for (let k = 0; k < 12; k++) {
        const lon = (k / 12) * Math.PI * 2;
        duong((s) => [-Math.PI / 2 + s * Math.PI, lon], 48, `rgba(${CHAM}, ${k % 3 === 0 ? 0.22 : 0.12})`);
      }
      for (let k = -4; k <= 4; k++) {
        const lat = (k / 5) * (Math.PI / 2);
        duong((s) => [lat, s * Math.PI * 2], 72, `rgba(${k === 0 ? DONG : CHAM}, ${k === 0 ? 0.3 : 0.12})`);
      }

      // Bụi sáng
      for (const b of BUI) {
        if (!tinh) {
          b.x += b.vx * 0.016 * b.z; b.y += b.vy * 0.016 * b.z;
          if (b.y < -0.05) { b.y = 1.05; b.x = Math.random(); }
          if (b.x < -0.05) b.x = 1.05; else if (b.x > 1.05) b.x = -0.05;
        }
        const x = b.x * w - chuot.x * 30 * b.z, y = b.y * h - chuot.y * 30 * b.z;
        ctx.globalAlpha = 0.18 + 0.22 * Math.abs(Math.sin(t * 0.0008 + b.p));
        ctx.fillStyle = `rgba(${DONG}, 1)`;
        ctx.beginPath(); ctx.arc(x, y, 0.8 + b.z * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    let raf = 0;
    let truoc = 0;
    const khung = (t: number) => {
      raf = requestAnimationFrame(khung);
      if (document.hidden || t - truoc < 33) return; // ~30 khung mỗi giây là đủ cho nền
      truoc = t;
      ve(t);
    };
    if (tinh) ve(0);
    else raf = requestAnimationFrame(khung);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div className="ap-nen" aria-hidden>
      <canvas ref={ref} />
    </div>
  );
}
